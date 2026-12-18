import React from 'react';
import {
  X,
  Check,
  Crown,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  SubscriptionTierId,
  SUBSCRIPTION_PLANS,
  TIER_ORDER,
  getTierRank,
} from '../config/subscriptions';
import { US_SWING_TRADE_STOCKS } from '../data/usSwingTradeStocks';
import { useLanguage } from '../i18n/LanguageContext';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTier: SubscriptionTierId;
  lockedSymbol?: string | null;
  requiredTierForSymbol?: SubscriptionTierId | null;
  localizedPrices: Record<string, string>;
  isBusy: boolean;
  isPreviewMode: boolean;
  statusMessage: string | null;
  onSelectTier: (tier: SubscriptionTierId) => void;
  onRestorePurchases: () => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  currentTier,
  lockedSymbol,
  requiredTierForSymbol,
  localizedPrices,
  isBusy,
  isPreviewMode,
  statusMessage,
  onSelectTier,
  onRestorePurchases,
}) => {
  const { language } = useLanguage();
  const isPt = language === 'pt';

  if (!isOpen) return null;

  const totalAssets = US_SWING_TRADE_STOCKS.length;
  const currentRank = getTierRank(currentTier);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscription-modal-title"
    >
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <span>Swing Trade AI</span>
              <span aria-hidden="true">·</span>
              <span>{isPt ? 'Planos por Quantidade de Ativos' : 'Asset Access Plans'}</span>
              {isPreviewMode && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400">
                    {isPt ? 'Modo Simulador (Preview)' : 'Preview Simulator'}
                  </span>
                </>
              )}
            </div>
            <h2
              id="subscription-modal-title"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight text-balance"
            >
              {isPt
                ? 'Escolha quantos ativos americanos deseja analisar'
                : 'Choose how many US stocks you want to analyze'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              {isPt
                ? `Libere de 10 até todos os ${totalAssets}+ ativos da NYSE e NASDAQ com análise técnica e parecer de IA.`
                : `Unlock from 10 up to all ${totalAssets}+ NYSE and NASDAQ equities with technical indicators and AI analysis.`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isPt ? 'Fechar planos' : 'Close plans'}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Context Banner when triggered from a locked asset */}
        {lockedSymbol && requiredTierForSymbol && (
          <div className="px-5 sm:px-7 py-3 bg-amber-950/30 border-b border-amber-800/40 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-amber-200">
              <Lock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {isPt ? (
                  <>
                    O ativo <strong className="font-mono text-white">{lockedSymbol}</strong> exige o plano{' '}
                    <strong className="text-amber-300">
                      {SUBSCRIPTION_PLANS[requiredTierForSymbol].namePt}
                    </strong>{' '}
                    ou superior para análise completa.
                  </>
                ) : (
                  <>
                    Asset <strong className="font-mono text-white">{lockedSymbol}</strong> requires the{' '}
                    <strong className="text-amber-300">
                      {SUBSCRIPTION_PLANS[requiredTierForSymbol].nameEn}
                    </strong>{' '}
                    plan or higher for full analysis.
                  </>
                )}
              </span>
            </div>
          </div>
        )}

        {/* Plans Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {TIER_ORDER.map((tierId) => {
              const plan = SUBSCRIPTION_PLANS[tierId];
              const isCurrent = currentTier === tierId;
              const isRecommended =
                requiredTierForSymbol === tierId || (!requiredTierForSymbol && tierId === 'ouro');
              const planRank = getTierRank(tierId);
              const isDowngrade = planRank < currentRank;

              const displayPrice =
                (plan.productId && localizedPrices[plan.productId]) ||
                (isPt ? plan.suggestedPriceBrl : plan.suggestedPriceUsd);

              const assetLimitLabel = Number.isFinite(plan.assetLimit)
                ? `${plan.assetLimit} ${isPt ? 'ativos' : 'assets'}`
                : `${totalAssets}+ ${isPt ? 'ativos (Todos)' : 'assets (All)'}`;

              const highlights = isPt ? plan.highlightsPt : plan.highlightsEn;

              const borderClass = isCurrent
                ? 'border-emerald-500/80 bg-slate-900'
                : isRecommended
                ? 'border-amber-500/70 bg-slate-900'
                : 'border-slate-800 bg-slate-900/70 hover:border-slate-700';

              return (
                <div
                  key={tierId}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${borderClass}`}
                >
                  <div className="space-y-4">
                    {/* Plan Header */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                        <span>{isPt ? plan.audiencePt : plan.audienceEn}</span>
                        {isCurrent && (
                          <span className="font-mono font-semibold text-emerald-400 whitespace-nowrap">
                            {isPt ? 'Atual' : 'Current'}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {tierId === 'ouro' && (
                          <Crown className="w-5 h-5 text-amber-400 shrink-0" />
                        )}
                        <h3
                          className="text-lg font-bold tracking-tight"
                          style={{ color: tierId === 'free' ? '#F8FAFC' : plan.accentHex }}
                        >
                          {isPt ? plan.namePt : plan.nameEn}
                        </h3>
                      </div>

                      <div className="pt-2 flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold font-mono tabular-nums text-white">
                          {displayPrice}
                        </span>
                      </div>
                    </div>

                    {/* Concrete Limit Callout */}
                    <div className="py-2.5 border-y border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-slate-400">
                        {isPt ? 'Limite de análise' : 'Analysis limit'}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-white">
                        {assetLimitLabel}
                      </span>
                    </div>

                    {/* Feature List */}
                    <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                      {highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Google Play Product ID shown only in Preview for creator reference */}
                    {isPreviewMode && plan.productId && (
                      <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
                        ID Play Store: <span className="text-slate-200">{plan.productId}</span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-5">
                    <button
                      type="button"
                      disabled={isBusy || (isCurrent && !isPreviewMode)}
                      onClick={() => onSelectTier(tierId)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                        isCurrent
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                          : tierId === 'ouro'
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
                          : tierId === 'prata'
                          ? 'bg-slate-200 hover:bg-white text-slate-950 font-bold'
                          : tierId === 'bronze'
                          ? 'bg-amber-700 hover:bg-amber-600 text-white font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {isBusy ? (
                        isPt ? 'Processando...' : 'Processing...'
                      ) : isCurrent ? (
                        isPt ? 'Plano Ativo' : 'Active Plan'
                      ) : isPreviewMode ? (
                        isPt ? `Simular ${plan.namePt}` : `Test ${plan.nameEn}`
                      ) : isDowngrade ? (
                        isPt ? 'Gerenciar na Play Store' : 'Manage on Play Store'
                      ) : (
                        isPt ? `Assinar ${plan.namePt}` : `Subscribe ${plan.nameEn}`
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feedback Message */}
          {statusMessage && (
            <div className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Footer Legal + Restore Purchases (Google Play Policy Compliant) */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-slate-400">
            <div className="flex items-start gap-2 max-w-2xl">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                {isPt
                  ? 'Pagamento processado com segurança pela Google Play. Renovação automática mensal — cancele quando quiser em Google Play > Pagamentos e assinaturas.'
                  : 'Payments are securely processed via Google Play. Auto-renews monthly — cancel anytime in Google Play > Payments & subscriptions.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onRestorePurchases}
              disabled={isBusy}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`} />
              <span>{isPt ? 'Restaurar Assinatura' : 'Restore Purchases'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
