import { US_SWING_TRADE_STOCKS } from '../data/usSwingTradeStocks';

export type SubscriptionTierId = 'free' | 'bronze' | 'prata' | 'ouro';

export interface SubscriptionPlan {
  id: SubscriptionTierId;
  productId: string | null; // ID exato cadastrado no Google Play Console
  basePlanId: string | null; // ID do plano base mensal no Google Play Console
  namePt: string;
  nameEn: string;
  audiencePt: string;
  audienceEn: string;
  assetLimit: number; // Infinity para acesso ilimitado
  suggestedPriceBrl: string;
  suggestedPriceUsd: string;
  accentHex: string;
  badgeTextPt: string;
  badgeTextEn: string;
  highlightsPt: string[];
  highlightsEn: string[];
}

export const GOOGLE_PLAY_PACKAGE_NAME = 'com.sciencebit.swingtradeai';

export const SUBSCRIPTION_PLANS: Record<SubscriptionTierId, SubscriptionPlan> = {
  free: {
    id: 'free',
    productId: null,
    basePlanId: null,
    namePt: 'Gratuito',
    nameEn: 'Free',
    audiencePt: 'Para conhecer o terminal',
    audienceEn: 'To explore the terminal',
    assetLimit: 10,
    suggestedPriceBrl: 'R$ 0',
    suggestedPriceUsd: '$0',
    accentHex: '#64748B',
    badgeTextPt: 'Sem assinatura',
    badgeTextEn: 'No subscription',
    highlightsPt: [
      '10 principais ações americanas liberadas',
      'Gráfico interativo com RSI, MACD e Bollinger',
      'Parecer quantitativo de IA nos 10 ativos',
    ],
    highlightsEn: [
      'Top 10 US stocks unlocked for full analysis',
      'Interactive chart with RSI, MACD & Bollinger',
      'AI quantitative diagnosis on 10 assets',
    ],
  },
  bronze: {
    id: 'bronze',
    productId: 'swing_trade_bronze',
    basePlanId: 'mensal-bronze',
    namePt: 'Bronze',
    nameEn: 'Bronze',
    audiencePt: 'Para traders iniciantes nos EUA',
    audienceEn: 'For emerging US swing traders',
    assetLimit: 50,
    suggestedPriceBrl: 'R$ 19,90/mês',
    suggestedPriceUsd: '$4.99/mo',
    accentHex: '#CD7F32',
    badgeTextPt: '50 ativos',
    badgeTextEn: '50 assets',
    highlightsPt: [
      '50 ativos americanos liberados para análise',
      'Cobertura das Big Techs e líderes de setor',
      'Indicadores completos + IA em todos os 50 ativos',
    ],
    highlightsEn: [
      '50 US assets unlocked for full analysis',
      'Big Tech & sector leaders coverage',
      'Full indicators + AI on all 50 assets',
    ],
  },
  prata: {
    id: 'prata',
    productId: 'swing_trade_prata',
    basePlanId: 'mensal-prata',
    namePt: 'Prata',
    nameEn: 'Silver',
    audiencePt: 'Para operações ativas diárias',
    audienceEn: 'For active daily swing setups',
    assetLimit: 150,
    suggestedPriceBrl: 'R$ 39,90/mês',
    suggestedPriceUsd: '$9.99/mo',
    accentHex: '#94A3B8',
    badgeTextPt: '150 ativos',
    badgeTextEn: '150 assets',
    highlightsPt: [
      '150 ativos americanos liberados para análise',
      'Cobertura ampliada de Semicondutores, IA e ETFs',
      'Radar de quedas e agrupamento setorial completo',
    ],
    highlightsEn: [
      '150 US assets unlocked for full analysis',
      'Expanded Semiconductors, AI & ETFs coverage',
      'Full daily dip radar & sector grouping',
    ],
  },
  ouro: {
    id: 'ouro',
    productId: 'swing_trade_ouro',
    basePlanId: 'mensal-ouro',
    namePt: 'Ouro',
    nameEn: 'Gold',
    audiencePt: 'Acesso institucional ilimitado',
    audienceEn: 'Unlimited institutional access',
    assetLimit: Number.POSITIVE_INFINITY,
    suggestedPriceBrl: 'R$ 69,90/mês',
    suggestedPriceUsd: '$16.99/mo',
    accentHex: '#F59E0B',
    badgeTextPt: 'Todos os ativos',
    badgeTextEn: 'All assets',
    highlightsPt: [
      `Acesso ilimitado a todos os ${US_SWING_TRADE_STOCKS.length}+ ativos EUA`,
      'Busca livre de qualquer ticker da NYSE e NASDAQ',
      'Análise de IA sem restrições em todo o mercado',
    ],
    highlightsEn: [
      `Unlimited access to all ${US_SWING_TRADE_STOCKS.length}+ US assets`,
      'Unrestricted lookup for any NYSE & NASDAQ ticker',
      'Full AI technical analysis across the entire market',
    ],
  },
};

export const TIER_ORDER: SubscriptionTierId[] = ['free', 'bronze', 'prata', 'ouro'];

// Map O(1) do índice de cada ativo no catálogo oficial EUA
const SYMBOL_INDEX_MAP: Map<string, number> = new Map(
  US_SWING_TRADE_STOCKS.map((stock, idx) => [stock.symbol.toUpperCase(), idx])
);

export function getTierByProductId(productId: string | null | undefined): SubscriptionTierId {
  if (!productId) return 'free';
  const normalized = productId.trim().toLowerCase();
  if (normalized === 'swing_trade_ouro') return 'ouro';
  if (normalized === 'swing_trade_prata') return 'prata';
  if (normalized === 'swing_trade_bronze') return 'bronze';
  return 'free';
}

export function getTierRank(tier: SubscriptionTierId): number {
  return TIER_ORDER.indexOf(tier);
}

/**
 * Determina se um símbolo está liberado para análise no plano atual.
 * - Sem assinatura (free): primeiros 10 ativos do catálogo (índices 0..9)
 * - Bronze: primeiros 50 ativos (índices 0..49)
 * - Prata: primeiros 150 ativos (índices 0..149)
 * - Ouro: todos os ativos do catálogo + qualquer ticker pesquisado
 */
export function isSymbolUnlocked(symbol: string, tier: SubscriptionTierId): boolean {
  if (tier === 'ouro') return true;
  const limit = SUBSCRIPTION_PLANS[tier].assetLimit;
  const idx = SYMBOL_INDEX_MAP.get(symbol.trim().toUpperCase());
  if (idx === undefined) {
    // Ativos fora do top 150 ou tickers avulsos buscados exigem plano Ouro
    return false;
  }
  return idx < limit;
}

/**
 * Retorna o plano mínimo necessário para desbloquear um determinado símbolo.
 */
export function getRequiredTierForSymbol(symbol: string): SubscriptionTierId {
  const idx = SYMBOL_INDEX_MAP.get(symbol.trim().toUpperCase());
  if (idx === undefined) return 'ouro';
  if (idx < 10) return 'free';
  if (idx < 50) return 'bronze';
  if (idx < 150) return 'prata';
  return 'ouro';
}

export function getUnlockedAssetCount(tier: SubscriptionTierId, totalCatalogCount: number): number {
  const limit = SUBSCRIPTION_PLANS[tier].assetLimit;
  if (!Number.isFinite(limit)) return totalCatalogCount;
  return Math.min(limit, totalCatalogCount);
}
