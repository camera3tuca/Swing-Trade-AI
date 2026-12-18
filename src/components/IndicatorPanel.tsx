import React from 'react';
import { CalculatedIndicators } from '../types/stock';
import {
  Gauge,
  Compass,
  Zap,
  BarChart,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface IndicatorPanelProps {
  indicators: CalculatedIndicators;
  currency: string;
}

export const IndicatorPanel: React.FC<IndicatorPanelProps> = ({ indicators, currency }) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';
  const latest = indicators.latest;
  const currentPrice = latest.price;

  // RSI status
  const rsiVal = latest.rsi ?? 50;
  let rsiStatus = t('rsi_neutral', 'Neutral Equilibrium');
  let rsiColor = 'text-purple-400';
  let rsiBg = 'bg-purple-500/10 border-purple-500/30';

  if (rsiVal >= 70) {
    rsiStatus = t('rsi_overbought', 'Overbought (Pullback Risk)');
    rsiColor = 'text-rose-400';
    rsiBg = 'bg-rose-500/10 border-rose-500/30';
  } else if (rsiVal <= 30) {
    rsiStatus = t('rsi_oversold', 'Oversold (Dip-Buy Opportunity)');
    rsiColor = 'text-emerald-400';
    rsiBg = 'bg-emerald-500/10 border-emerald-500/30';
  } else if (rsiVal > 50) {
    rsiStatus = t('rsi_bullish', 'Moderate Bullish Momentum');
    rsiColor = 'text-emerald-300';
    rsiBg = 'bg-emerald-500/10 border-emerald-500/20';
  } else {
    rsiStatus = t('rsi_bearish', 'Moderate Bearish Momentum');
    rsiColor = 'text-amber-300';
    rsiBg = 'bg-amber-500/10 border-amber-500/20';
  }

  // MACD status
  const macdData = indicators.macd.latest;
  const isMacdBullish = macdData.crossover === 'BULLISH';

  // Moving averages alignment
  const aboveSma20 = latest.sma20 ? currentPrice > latest.sma20 : false;
  const aboveSma50 = latest.sma50 ? currentPrice > latest.sma50 : false;
  const aboveEma9 = latest.ema9 ? currentPrice > latest.ema9 : false;

  const maScore = [aboveSma20, aboveSma50, aboveEma9].filter(Boolean).length;
  let maTrendText = t('ma_mixed', 'Consolidation / Mixed Trend');
  let maTrendColor = 'text-amber-400';
  if (maScore === 3) {
    maTrendText = t('ma_strong_bull', 'Strong Uptrend (Price > MAs)');
    maTrendColor = 'text-emerald-400';
  } else if (maScore === 0) {
    maTrendText = t('ma_strong_bear', 'Strong Downtrend (Price < MAs)');
    maTrendColor = 'text-rose-400';
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {/* 1. RSI Gauge Card */}
      <div className={`p-4 rounded-xl border bg-slate-900/90 ${rsiBg} flex flex-col justify-between`}>
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-300">
            <Gauge className="w-3.5 h-3.5 text-purple-400" />
            {t('ind_rsi_title', 'RSI (14)')}
          </span>
          <span className="text-[11px] text-slate-500">{t('ind_rsi_osc', 'Oscillator')}</span>
        </div>

        <div className="my-2 flex items-baseline justify-between">
          <div className="text-2xl font-black font-mono text-slate-100">
            {latest.rsi !== null ? latest.rsi : 'N/A'}
          </div>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${rsiColor}`}>
            {rsiStatus}
          </span>
        </div>

        {/* Mini progress bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1 relative">
          <div
            className={`h-full rounded-full ${
              rsiVal >= 70 ? 'bg-rose-500' : rsiVal <= 30 ? 'bg-emerald-500' : 'bg-purple-500'
            }`}
            style={{ width: `${Math.min(100, Math.max(0, rsiVal))}%` }}
          />
        </div>

        <div className="text-[10px] text-purple-300/80 pt-1.5 mt-1 border-t border-purple-500/20 font-sans leading-tight">
          💡 {isPt ? 'RSI < 30 = Sobrevenda (ponto ideal para repique).' : 'RSI < 30 = Oversold (prime dip-buying rebound).'}
        </div>
      </div>

      {/* 2. MACD Card */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-300">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            {t('ind_macd_title', 'MACD (12, 26, 9)')}
          </span>
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
              isMacdBullish ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
            }`}
          >
            {isMacdBullish ? 'BULLISH' : 'BEARISH'}
          </span>
        </div>

        <div className="my-2 flex items-baseline justify-between">
          <div className="text-xl font-bold font-mono text-slate-100">
            Hist: {macdData.hist}
          </div>
          <div className="text-right text-xs font-mono text-slate-400">
            Line: <span className="text-cyan-400">{macdData.line}</span>
            <br />
            Signal: <span className="text-amber-400">{macdData.signal}</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 truncate">
          {macdData.hist >= 0
            ? t('macd_pos_desc', 'Positive histogram sustaining upward momentum')
            : t('macd_neg_desc', 'Negative histogram indicating selling pressure')}
        </p>

        <div className="text-[10px] text-cyan-300/80 pt-1.5 mt-1 border-t border-slate-800 font-sans leading-tight">
          💡 {isPt ? 'Histograma virando verde = Momentum comprador.' : 'Histogram turning green = Bullish momentum.'}
        </div>
      </div>

      {/* 3. Moving Averages Trend Card */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-300">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            {t('ind_ma_title', 'Moving Averages')}
          </span>
          <span className="text-[11px] font-mono text-slate-400">SMA/EMA</span>
        </div>

        <div className="my-1.5">
          <div className={`text-xs font-bold ${maTrendColor} mb-1 truncate`}>
            {maTrendText}
          </div>
          <div className="grid grid-cols-3 gap-1 text-[11px] font-mono text-slate-300">
            <div className="bg-slate-950 p-1 rounded border border-slate-800">
              <span className="text-slate-500 block text-[9px]">SMA 20</span>
              {latest.sma20 || 'N/A'}
            </div>
            <div className="bg-slate-950 p-1 rounded border border-slate-800">
              <span className="text-slate-500 block text-[9px]">SMA 50</span>
              {latest.sma50 || 'N/A'}
            </div>
            <div className="bg-slate-950 p-1 rounded border border-slate-800">
              <span className="text-slate-500 block text-[9px]">EMA 9</span>
              {latest.ema9 || 'N/A'}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>{t('above_sma20', 'Above SMA 20:')} {aboveSma20 ? t('yes_word', 'Yes') : t('no_word', 'No')}</span>
          <span>{t('above_sma50', 'Above SMA 50:')} {aboveSma50 ? t('yes_word', 'Yes') : t('no_word', 'No')}</span>
        </div>

        <div className="text-[10px] text-amber-300/80 pt-1.5 mt-1 border-t border-slate-800 font-sans leading-tight">
          💡 {isPt ? 'Preço > SMA 20 confirma força imediata para o trade.' : 'Price > SMA 20 confirms immediate trade strength.'}
        </div>
      </div>

      {/* 4. Support, Resistance & Pattern Card */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-300">
            <BarChart className="w-3.5 h-3.5 text-emerald-400" />
            {t('ind_levels_title', 'Key Levels & Pattern')}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">ATR: {latest.atr}</span>
        </div>

        <div className="my-1.5 space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-rose-400 flex items-center gap-1 font-semibold">
              <ArrowUpRight className="w-3.5 h-3.5" /> {t('resistance_label', 'Resistance:')}
            </span>
            <span className="text-slate-100 font-bold">
              {indicators.resistance} {currency}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <ArrowDownRight className="w-3.5 h-3.5" /> {t('support_label', 'Support:')}
            </span>
            <span className="text-slate-100 font-bold">
              {indicators.support} {currency}
            </span>
          </div>
        </div>

        <div className="bg-slate-950 px-2 py-1 rounded text-[11px] text-slate-300 font-mono truncate border border-slate-800/80">
          <span className="text-slate-500 mr-1 text-[9px]">CANDLE:</span>
          {latest.candlePattern || 'Neutral pattern'}
        </div>

        <div className="text-[10px] text-emerald-300/80 pt-1.5 mt-1 border-t border-slate-800 font-sans leading-tight">
          💡 {isPt ? 'Compre no suporte (piso) e defina stop loss logo abaixo.' : 'Buy at support floor and position stop loss just below.'}
        </div>
      </div>
    </div>
  );
};
