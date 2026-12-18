import React from 'react';
import { AIAnalysisResult } from '../types/stock';
import {
  Brain,
  ShieldAlert,
  Target,
  TrendingUp,
  TrendingDown,
  Sparkles,
  GitBranch,
  RefreshCw,
  AlertTriangle,
  Cpu,
} from 'lucide-react';
import { classifyStockSector } from '../utils/sectorClassifier';
import { useLanguage } from '../i18n/LanguageContext';
import { AssetLogo } from './AssetLogo';

interface AIAnalysisCardProps {
  analysis: AIAnalysisResult | null;
  isLoading: boolean;
  onRefreshAI: () => void;
  symbol: string;
  currency: string;
  errorMessage?: string | null;
}

export const AIAnalysisCard: React.FC<AIAnalysisCardProps> = ({
  analysis,
  isLoading,
  onRefreshAI,
  symbol,
  currency,
  errorMessage,
}) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';

  if (isLoading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-300 shadow-xl animate-in fade-in">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center animate-pulse">
            <Sparkles className="w-6 h-6 animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            {t('ai_processing_title', 'Processing AI Technical Analysis...')} ({symbol})
          </h3>
          <p className="text-xs text-slate-400 max-w-md">
            {t(
              'ai_processing_desc',
              'Calculating confluence across moving averages, RSI/MACD oscillators, key supports/resistances, and generating swing trade setups.'
            )}
          </p>
        </div>
      </div>
    );
  }

  if (errorMessage && !analysis) {
    return (
      <div className="bg-slate-900 border border-rose-900/40 rounded-2xl p-6 text-center text-slate-400 shadow-xl">
        <div className="flex flex-col items-center justify-center gap-2 mb-3">
          <AlertTriangle className="w-8 h-8 text-rose-400" />
          <h4 className="text-sm font-bold text-rose-300">
            {isPt ? 'Não foi possível gerar a análise no momento' : 'Unable to generate analysis at this moment'}
          </h4>
          <p className="text-xs text-slate-400 max-w-md">{errorMessage}</p>
        </div>
        <button
          onClick={onRefreshAI}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md inline-flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t('ai_retry_btn', 'Try Again')}</span>
        </button>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center text-slate-400 shadow-xl">
        <div className="flex flex-col items-center justify-center gap-2 mb-3">
          <Brain className="w-8 h-8 text-slate-500" />
          <p className="text-sm text-slate-300">
            {isPt
              ? `Nenhuma análise técnica gerada ainda para ${symbol}.`
              : `No technical analysis generated yet for ${symbol}.`}
          </p>
        </div>
        <button
          onClick={onRefreshAI}
          className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md inline-flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('ai_run_btn', 'Execute AI Technical Analysis')}</span>
        </button>
      </div>
    );
  }

  // Verdict style mapping
  const verdictRaw = String(analysis.overallVerdict || 'NEUTRAL').toUpperCase();
  let verdictBg = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300';
  let verdictIcon = <TrendingUp className="w-5 h-5 text-emerald-400" />;
  if (verdictRaw.includes('VENDA') || verdictRaw.includes('SELL') || verdictRaw.includes('BEAR')) {
    verdictBg = 'bg-rose-500/20 border-rose-500/50 text-rose-300';
    verdictIcon = <TrendingDown className="w-5 h-5 text-rose-400" />;
  } else if (verdictRaw.includes('NEUTRO') || verdictRaw.includes('NEUTRAL') || verdictRaw.includes('HOLD')) {
    verdictBg = 'bg-amber-500/20 border-amber-500/50 text-amber-300';
    verdictIcon = <AlertTriangle className="w-5 h-5 text-amber-400" />;
  }

  const confidenceNum = Number(analysis.confidenceScore) || 75;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-5 animate-in fade-in">
      {/* Header bar with verdict */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-100">
                {t('ai_verdict_title', 'Swing Trade AI • Technical Verdict')}
              </h2>
              {analysis.modelSource && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-emerald-400 border border-slate-800 flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-emerald-400" />
                  {analysis.modelSource.replace(/Quant\s*AI/gi, 'Swing Trade AI')}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2 flex-wrap mt-0.5">
              <span className="inline-flex items-center gap-1.5">
                {t('ai_asset_label', 'Asset:')}
                <AssetLogo symbol={symbol} size={16} />
                <span className="font-mono font-bold text-slate-200">{symbol}</span>
              </span>
              <span>•</span>
              {(() => {
                const sec = classifyStockSector(symbol);
                return (
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-sans font-medium flex items-center gap-1 border ${sec.bgBadge} ${sec.borderBadge} ${sec.textBadge}`}
                    title={sec.name}
                  >
                    <span>{sec.icon}</span>
                    <span>{sec.name}</span>
                  </span>
                );
              })()}
              <span>•</span>
              <span>
                {t('ai_trend_label', 'Trend:')}{' '}
                <span className="font-semibold text-slate-300">
                  {analysis.trendClassification || (isPt ? 'Em avaliação' : 'Evaluating')}
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Verdict pill */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-extrabold font-mono tracking-wide ${verdictBg}`}
          >
            {verdictIcon}
            <span>{verdictRaw}</span>
          </div>

          {/* Confidence Score */}
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              {t('ai_confidence_label', 'Confidence')}
            </span>
            <span className="text-sm font-bold font-mono text-emerald-400">
              {confidenceNum}%
            </span>
          </div>

          {/* Refresh button */}
          <button
            onClick={onRefreshAI}
            title={isPt ? 'Atualizar análise de IA' : 'Refresh AI Analysis'}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/80">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          {t('ai_exec_title', 'Executive Summary of Setup (Swing Trade)')}
        </h4>
        <p className="text-sm text-slate-300 leading-relaxed font-sans">
          {analysis.executiveSummary ||
            (isPt
              ? 'Análise consolidada baseada nos indicadores matemáticos do período.'
              : 'Consolidated technical setup based on mathematical indicator parameters.')}
        </p>
      </div>

      {/* Trading Strategy Targets */}
      {analysis.priceTargets && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-cyan-400" />
            {t('ai_params_title', 'Trading Parameters & Risk Management')}
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 font-mono text-xs">
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block">
                {t('ai_entry_label', 'Suggested Entry')}
              </span>
              <span className="font-bold text-slate-200 text-sm">
                {analysis.priceTargets.suggestedEntry} {currency}
              </span>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-rose-950/60">
              <span className="text-[10px] text-rose-400 uppercase block font-semibold">
                {t('ai_stop_label', 'Stop Loss (Protection)')}
              </span>
              <span className="font-bold text-rose-300 text-sm">
                {analysis.priceTargets.stopLoss} {currency}
              </span>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-emerald-950/60">
              <span className="text-[10px] text-emerald-400 uppercase block font-semibold">
                {t('ai_target1_label', 'Target 1 (Take Profit)')}
              </span>
              <span className="font-bold text-emerald-300 text-sm">
                {analysis.priceTargets.takeProfit1} {currency}
              </span>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-emerald-950/60">
              <span className="text-[10px] text-emerald-400 uppercase block font-semibold">
                {t('ai_target2_label', 'Target 2 (Expansion)')}
              </span>
              <span className="font-bold text-emerald-300 text-sm">
                {analysis.priceTargets.takeProfit2} {currency}
              </span>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-cyan-400 uppercase block">
                {t('ai_rr_label', 'Risk : Reward')}
              </span>
              <span className="font-bold text-cyan-300 text-sm">
                {analysis.priceTargets.riskRewardRatio || '1:2.0'}
              </span>
            </div>
          </div>

          {/* Didactic Instruction on Executing the Strategy */}
          <div className="mt-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2">
            <span className="text-amber-400 font-bold text-xs mt-0.5">💡</span>
            <div>
              <strong className="text-amber-300 block mb-0.5">
                {isPt ? 'Dica Didática • Como Executar Este Trade:' : 'Didactic Pro Tip • How to Execute This Trade:'}
              </strong>
              <p className="text-slate-400 leading-relaxed">
                {isPt
                  ? 'Entre próximo da Entrada Sugerida. Programe imediatamente o Stop Loss na sua corretora para limitar perdas. No Alvo 1, venda 50% da posição para colocar lucro no bolso e puxe o Stop para o preço de entrada (0 a 0). Deixe o restante buscar o Alvo 2!'
                  : 'Enter near Suggested Entry. Immediately program your protective Stop Loss with your broker. At Target 1, close 50% to bank profit and move stop to breakeven. Let the rest run to Target 2!'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Key Signals Table */}
      {analysis.keySignals && analysis.keySignals.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
            {t('ai_confluence_title', 'Indicator Confluence & Signals')}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {analysis.keySignals.map((item, idx) => {
              const isBull = item.signal === 'BULLISH';
              const isBear = item.signal === 'BEARISH';
              return (
                <div
                  key={idx}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-bold text-slate-200 block font-mono">
                      {item.indicator}
                    </span>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                      {item.interpretation}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded shrink-0 ${
                      isBull
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : isBear
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}
                  >
                    {item.signal}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Risks & Catalysts */}
      {analysis.risksAndCatalysts && analysis.risksAndCatalysts.length > 0 && (
        <div className="pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            {t('ai_risks_title', 'Risks & Catalysts on Radar')}
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300 font-sans">
            {analysis.risksAndCatalysts.map((r, i) => (
              <li
                key={i}
                className="bg-slate-950 px-3 py-2 rounded-lg border border-slate-800/80 flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
