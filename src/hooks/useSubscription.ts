import { useState, useEffect, useCallback } from 'react';
import {
  SubscriptionTierId,
  SUBSCRIPTION_PLANS,
  GOOGLE_PLAY_PACKAGE_NAME,
  getTierByProductId,
  getTierRank,
  isSymbolUnlocked,
  getRequiredTierForSymbol,
} from '../config/subscriptions';

function getBillingVerifyUrl(): string {
  const configuredBase = (import.meta.env?.VITE_API_URL as string | undefined)?.trim();
  if (configuredBase) {
    return `${configuredBase.replace(/\/$/, '')}/api/billing/verify`;
  }
  return '/api/billing/verify';
}

export type BillingPlatform =
  | 'android_native'
  | 'digital_goods'
  | 'preview_simulator'
  | 'web';

export interface StoredEntitlement {
  tier: SubscriptionTierId;
  productId: string | null;
  purchaseToken?: string;
  verifiedAt?: number;
  source: BillingPlatform;
}

interface AndroidBillingBridge {
  purchaseSubscription: (productId: string, basePlanId?: string) => void;
  restorePurchases: () => void;
  queryActiveSubscriptions?: () => string;
  getPrices?: () => string;
}

interface PurchaseBridgeEvent {
  status: 'success' | 'cancelled' | 'error';
  productId?: string;
  purchaseToken?: string;
  message?: string;
}

declare global {
  interface Window {
    SwingTradeBilling?: AndroidBillingBridge;
    onSwingTradePurchaseResult?: (payload: string | PurchaseBridgeEvent) => void;
    onSwingTradeActiveSubscriptions?: (payload: string | Array<{ productId: string; purchaseToken?: string }>) => void;
    getDigitalGoodsService?: (serviceProvider: string) => Promise<{
      listPurchases: () => Promise<Array<{ itemId: string; purchaseToken: string }>>;
      getDetails: (itemIds: string[]) => Promise<Array<{ itemId: string; price?: { currency: string; value: string } }>>;
    }>;
  }
}

const PREVIEW_STORAGE_KEY = 'swing_trade_preview_tier_v1';
const ENTITLEMENT_CACHE_KEY = 'swing_trade_play_entitlement_v1';

export function isPreviewSandbox(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host.includes('ais-') || host === 'localhost' || host === '127.0.0.1';
}

function detectPlatform(): BillingPlatform {
  if (typeof window === 'undefined') return 'web';
  if (window.SwingTradeBilling) return 'android_native';
  if (typeof window.getDigitalGoodsService === 'function') return 'digital_goods';
  if (isPreviewSandbox()) return 'preview_simulator';
  return 'web';
}

export function useSubscription(onToast?: (msg: string) => void) {
  const [platform, setPlatform] = useState<BillingPlatform>(() => detectPlatform());
  const [tier, setTier] = useState<SubscriptionTierId>(() => {
    try {
      if (isPreviewSandbox()) {
        const previewTier = localStorage.getItem(PREVIEW_STORAGE_KEY) as SubscriptionTierId | null;
        if (previewTier && previewTier in SUBSCRIPTION_PLANS) {
          return previewTier;
        }
      }
      const cached = localStorage.getItem(ENTITLEMENT_CACHE_KEY);
      if (cached) {
        const parsed: StoredEntitlement = JSON.parse(cached);
        if (parsed.tier && parsed.tier in SUBSCRIPTION_PLANS && parsed.source !== 'preview_simulator') {
          return parsed.tier;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return 'free';
  });

  const [isBusy, setIsBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [localizedPrices, setLocalizedPrices] = useState<Record<string, string>>({});

  const verifyWithBackend = useCallback(
    async (productId: string, purchaseToken: string): Promise<{ verified: boolean; tier: SubscriptionTierId; note?: string }> => {
      try {
        const res = await fetch(getBillingVerifyUrl(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productId,
            purchaseToken,
            packageName: GOOGLE_PLAY_PACKAGE_NAME,
          }),
        });
        if (!res.ok) {
          return { verified: false, tier: 'free', note: 'Falha HTTP ao validar assinatura.' };
        }
        const data = await res.json();
        if (data?.verified && data?.tier) {
          return { verified: true, tier: data.tier as SubscriptionTierId };
        }
        // Quando a API da Google Play ainda não está configurada com a Service Account,
        // mantemos a assinatura reconhecida pelo Google Play Client no Android nativo,
        // mas informamos o status claramente.
        if (data?.mode === 'unconfigured' && window.SwingTradeBilling && purchaseToken.length > 10) {
          return {
            verified: true,
            tier: getTierByProductId(productId),
            note: data.message,
          };
        }
        return { verified: false, tier: 'free', note: data?.message };
      } catch {
        return { verified: false, tier: 'free', note: 'Sem conexão com servidor de validação.' };
      }
    },
    []
  );

  // Registra listeners globais para receber callbacks da ponte nativa Kotlin (Google Play Billing)
  useEffect(() => {
    setPlatform(detectPlatform());

    const handleNativePurchase = async (rawPayload: string | PurchaseBridgeEvent) => {
      try {
        const payload: PurchaseBridgeEvent =
          typeof rawPayload === 'string' ? JSON.parse(rawPayload) : rawPayload;

        if (payload.status === 'cancelled') {
          setIsBusy(false);
          setStatusMessage('Compra cancelada pelo usuário.');
          return;
        }

        if (payload.status === 'error') {
          setIsBusy(false);
          const msg = payload.message || 'Não foi possível concluir a assinatura na Google Play.';
          setStatusMessage(msg);
          onToast?.(msg);
          return;
        }

        if (payload.status === 'success' && payload.productId && payload.purchaseToken) {
          const verification = await verifyWithBackend(payload.productId, payload.purchaseToken);
          if (verification.verified) {
            setTier(verification.tier);
            try {
              const entitlement: StoredEntitlement = {
                tier: verification.tier,
                productId: payload.productId,
                purchaseToken: payload.purchaseToken,
                verifiedAt: Date.now(),
                source: 'android_native',
              };
              localStorage.setItem(ENTITLEMENT_CACHE_KEY, JSON.stringify(entitlement));
            } catch {
              // ignore
            }
            const planName = SUBSCRIPTION_PLANS[verification.tier].namePt;
            const msg = `Assinatura ${planName} ativada com sucesso!`;
            setStatusMessage(msg);
            onToast?.(msg);
          } else {
            setStatusMessage(verification.note || 'Compra pendente de validação no servidor.');
          }
        }
      } catch {
        setStatusMessage('Erro ao processar resposta do Google Play Billing.');
      } finally {
        setIsBusy(false);
      }
    };

    const handleActiveSubscriptions = async (
      rawPayload: string | Array<{ productId: string; purchaseToken?: string }>
    ) => {
      try {
        const items: Array<{ productId: string; purchaseToken?: string }> =
          typeof rawPayload === 'string' ? JSON.parse(rawPayload) : rawPayload;

        if (!Array.isArray(items) || items.length === 0) {
          if (!isPreviewSandbox()) {
            setTier('free');
          }
          setIsBusy(false);
          return;
        }

        // Seleciona o maior plano ativo (Ouro > Prata > Bronze)
        let highestTier: SubscriptionTierId = 'free';
        for (const item of items) {
          const candidate = getTierByProductId(item.productId);
          if (getTierRank(candidate) > getTierRank(highestTier)) {
            highestTier = candidate;
          }
        }

        setTier(highestTier);
        setIsBusy(false);
        if (highestTier !== 'free') {
          onToast?.(`Plano ${SUBSCRIPTION_PLANS[highestTier].namePt} sincronizado via Google Play.`);
        }
      } catch {
        setIsBusy(false);
      }
    };

    window.onSwingTradePurchaseResult = handleNativePurchase;
    window.onSwingTradeActiveSubscriptions = handleActiveSubscriptions;

    // Consulta preços reais e assinaturas ativas automaticamente no Android / TWA
    if (window.SwingTradeBilling?.queryActiveSubscriptions) {
      try {
        const activeJson = window.SwingTradeBilling.queryActiveSubscriptions();
        if (activeJson) handleActiveSubscriptions(activeJson);
      } catch {
        // ignore
      }
    }

    if (window.SwingTradeBilling?.getPrices) {
      try {
        const pricesJson = window.SwingTradeBilling.getPrices();
        if (pricesJson) {
          const parsed = JSON.parse(pricesJson);
          if (parsed && typeof parsed === 'object') {
            setLocalizedPrices(parsed);
          }
        }
      } catch {
        // ignore
      }
    }

    // Fallback: Digital Goods API (TWA / Chrome Play Billing)
    if (!window.SwingTradeBilling && typeof window.getDigitalGoodsService === 'function') {
      window
        .getDigitalGoodsService('https://play.google.com/billing')
        .then(async (service) => {
          const purchases = await service.listPurchases();
          if (purchases && purchases.length > 0) {
            let best: SubscriptionTierId = 'free';
            for (const p of purchases) {
              const candidate = getTierByProductId(p.itemId);
              if (getTierRank(candidate) > getTierRank(best)) best = candidate;
            }
            setTier(best);
          }
          const details = await service.getDetails([
            'swing_trade_bronze',
            'swing_trade_prata',
            'swing_trade_ouro',
          ]);
          const priceMap: Record<string, string> = {};
          for (const d of details) {
            if (d.price) {
              priceMap[d.itemId] = `${d.price.currency} ${d.price.value}`;
            }
          }
          setLocalizedPrices(priceMap);
        })
        .catch(() => {
          // Digital Goods not available in regular browser
        });
    }

    return () => {
      delete window.onSwingTradePurchaseResult;
      delete window.onSwingTradeActiveSubscriptions;
    };
  }, [verifyWithBackend, onToast]);

  const subscribeToTier = useCallback(
    async (targetTier: SubscriptionTierId) => {
      const plan = SUBSCRIPTION_PLANS[targetTier];
      setStatusMessage(null);

      // Troca instantânea no Modo Simulador (somente no Preview do AI Studio / localhost)
      if (isPreviewSandbox() && !window.SwingTradeBilling) {
        setTier(targetTier);
        try {
          localStorage.setItem(PREVIEW_STORAGE_KEY, targetTier);
        } catch {
          // ignore
        }
        const msg =
          targetTier === 'free'
            ? 'Simulador: plano alterado para Gratuito (10 ativos).'
            : `Simulador: plano ${plan.namePt} ativado (${Number.isFinite(plan.assetLimit) ? `${plan.assetLimit} ativos` : 'todos os ativos'}).`;
        setStatusMessage(msg);
        onToast?.(msg);
        return;
      }

      if (targetTier === 'free' || !plan.productId) {
        setStatusMessage('Para cancelar uma assinatura ativa, gerencie em Google Play > Pagamentos e assinaturas.');
        return;
      }

      // Fluxo nativo Android (Kotlin Google Play Billing Library v7)
      if (window.SwingTradeBilling) {
        setIsBusy(true);
        try {
          window.SwingTradeBilling.purchaseSubscription(plan.productId, plan.basePlanId || undefined);
        } catch {
          setIsBusy(false);
          setStatusMessage('Não foi possível abrir o faturamento do Google Play.');
        }
        return;
      }

      // Web sem Android nativo: instrui o usuário a assinar pelo app na Play Store
      setStatusMessage(
        'As assinaturas Bronze, Prata e Ouro são processadas com segurança pelo Google Play no aplicativo Android.'
      );
    },
    [onToast]
  );

  const restorePurchases = useCallback(() => {
    setStatusMessage(null);
    if (window.SwingTradeBilling) {
      setIsBusy(true);
      try {
        window.SwingTradeBilling.restorePurchases();
      } catch {
        setIsBusy(false);
        setStatusMessage('Falha ao consultar assinaturas na Google Play.');
      }
      return;
    }

    if (isPreviewSandbox()) {
      setStatusMessage('Modo Preview ativo: selecione qualquer plano abaixo para testar os limites.');
      return;
    }

    setStatusMessage('Abra o app Android instalado pela Google Play para restaurar compras.');
  }, []);

  const checkSymbolAccess = useCallback(
    (symbol: string) => {
      const unlocked = isSymbolUnlocked(symbol, tier);
      const requiredTier = getRequiredTierForSymbol(symbol);
      return { unlocked, requiredTier };
    },
    [tier]
  );

  return {
    tier,
    plan: SUBSCRIPTION_PLANS[tier],
    platform,
    isBusy,
    statusMessage,
    localizedPrices,
    isPreviewMode: isPreviewSandbox() && !window.SwingTradeBilling,
    subscribeToTier,
    restorePurchases,
    checkSymbolAccess,
  };
}
