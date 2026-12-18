import React, { useState, useRef } from 'react';
import {
  Candle,
  CalculatedIndicators,
} from '../types/stock';
import {
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  Activity,
  Layers,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Shield,
  Zap,
  Info,
} from 'lucide-react';
import { classifyStockSector } from '../utils/sectorClassifier';
import { useLanguage } from '../i18n/LanguageContext';
import { AssetLogo } from './AssetLogo';

interface StockChartProps {
  candles: Candle[];
  currency: string;
  symbol: string;
  indicators: CalculatedIndicators;
  timeframe: string;
  onTimeframeChange: (range: string, interval: string) => void;
  isLoading: boolean;
}

export const StockChart: React.FC<StockChartProps> = ({
  candles,
  currency,
  symbol,
  indicators,
  timeframe,
  onTimeframeChange,
  isLoading,
}) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [showSMA, setShowSMA] = useState(true);
  const [showEMA, setShowEMA] = useState(true);
  const [showBB, setShowBB] = useState(true);
  const [showVolumeOverlay, setShowVolumeOverlay] = useState(false);
  const [showVolumePanel, setShowVolumePanel] = useState(true);
  const [showVolumeSMA, setShowVolumeSMA] = useState(true);
  const [isVolExpanded, setIsVolExpanded] = useState(false);
  const [showSR, setShowSR] = useState(true);
  const [subChartType, setSubChartType] = useState<'rsi' | 'macd'>('rsi');
  const [isExpanded, setIsExpanded] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  if (!candles || candles.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex items-center justify-center text-slate-400 min-h-[380px]">
        {isLoading
          ? t('loading_market_data', 'Loading live US market data...')
          : (isPt ? 'Nenhum dado disponível para este ativo.' : 'No market data available for this equity.')}
      </div>
    );
  }

  // Chart dimensions
  const width = 850;
  const mainHeight = isExpanded ? 480 : 360;
  const subHeight = 120;
  const padding = { top: 25, right: 65, bottom: 25, left: 15 };

  // Price Extents
  const minPriceVal = Math.min(...candles.map((c) => c.low));
  const maxPriceVal = Math.max(...candles.map((c) => c.high));
  const priceMargin = (maxPriceVal - minPriceVal) * 0.08 || 1;
  const minPrice = Math.max(0, minPriceVal - priceMargin);
  const maxPrice = maxPriceVal + priceMargin;

  // Max volume for volume bars
  const maxVolume = Math.max(...candles.map((c) => c.volume), 1);

  // 20-period Simple Moving Average of Volume
  const volumeSMA20: (number | null)[] = [];
  for (let i = 0; i < candles.length; i++) {
    const lookback = Math.min(20, i + 1);
    let sum = 0;
    for (let j = 0; j < lookback; j++) {
      sum += candles[i - j].volume;
    }
    volumeSMA20.push(Math.round(sum / lookback));
  }

  // Volume panel dimensions
  const volHeight = isVolExpanded ? 145 : 105;
  const volPadding = { top: 12, right: 65, bottom: 20, left: 15 };
  const volChartHeight = volHeight - volPadding.top - volPadding.bottom;
  const volMaxScale = maxVolume * 1.15 || 1;

  const getVolY = (vol: number) => {
    return volPadding.top + volChartHeight - (vol / volMaxScale) * volChartHeight;
  };

  // Coordinate mappers
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = mainHeight - padding.top - padding.bottom;
  const candleStep = chartWidth / candles.length;
  const candleWidth = Math.max(2, Math.min(14, candleStep * 0.7));

  const getX = (index: number) => padding.left + index * candleStep + candleStep / 2;
  const getY = (price: number) =>
    padding.top + chartHeight - ((price - minPrice) / (maxPrice - minPrice)) * chartHeight;

  // Build Volume SMA 20 SVG line path
  let volSMAPath = '';
  if (showVolumeSMA) {
    for (let i = 0; i < volumeSMA20.length; i++) {
      const val = volumeSMA20[i];
      if (val !== null && val !== undefined) {
        const x = getX(i);
        const y = getVolY(val);
        if (!volSMAPath) volSMAPath += `M ${x} ${y}`;
        else volSMAPath += ` L ${x} ${y}`;
      }
    }
  }

  // Helper to format volume values
  const formatVolumeCompact = (vol: number): string => {
    if (vol >= 1_000_000_000) {
      return `${(vol / 1_000_000_000).toFixed(2)}B`;
    }
    if (vol >= 1_000_000) {
      return `${(vol / 1_000_000).toFixed(2)}M`;
    }
    if (vol >= 1_000) {
      return `${(vol / 1_000).toFixed(1)}K`;
    }
    return vol.toLocaleString('pt-BR');
  };

  // Hover item details
  const activeIndex = hoverIndex !== null ? hoverIndex : candles.length - 1;
  const activeCandle = candles[activeIndex] || candles[candles.length - 1];
  const activePrice = activeCandle ? activeCandle.close : 0;
  const activeDate = activeCandle ? activeCandle.time : '';

  // Active volume and comparison to 20-period average
  const activeVol = activeCandle ? activeCandle.volume : 0;
  const activeVolSMA = volumeSMA20[activeIndex] || 1;
  const activeVolRatio = activeVolSMA > 0 ? activeVol / activeVolSMA : 1;
  const volDiffPct = activeVolSMA > 0 ? ((activeVol - activeVolSMA) / activeVolSMA) * 100 : 0;
  const isVolAboveAverage = activeVol >= activeVolSMA;

  // Support & Resistance Volume Analysis
  const supportVal = indicators.support;
  const resistanceVal = indicators.resistance;
  const isNearSupport = supportVal ? Math.abs(activePrice - supportVal) / supportVal <= 0.025 : false;
  const isNearResistance = resistanceVal ? Math.abs(resistanceVal - activePrice) / resistanceVal <= 0.025 : false;
  const isAboveResistance = resistanceVal ? activePrice > resistanceVal : false;
  const isBelowSupport = supportVal ? activePrice < supportVal : false;

  let srVolumeAnalysis = {
    badge: isPt ? 'Consolidação de Volume' : 'Volume Consolidation',
    badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
    description: isPt
      ? `Volume dentro da normalidade entre suporte (${supportVal} ${currency}) e resistência (${resistanceVal} ${currency}).`
      : `Trading volume within baseline bounds between key support (${supportVal} ${currency}) and resistance (${resistanceVal} ${currency}).`,
  };

  if (isNearSupport && activeVolRatio >= 1.25) {
    srVolumeAnalysis = {
      badge: isPt ? '🛡️ Defesa de Suporte com Alto Volume' : '🛡️ High Volume Support Defense',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      description: isPt
        ? `Forte absorção compradora no suporte de ${supportVal} ${currency} (+${volDiffPct.toFixed(0)}% de volume). Presença institucional defendendo o piso.`
        : `Strong buy absorption at support ${supportVal} ${currency} (+${volDiffPct.toFixed(0)}% volume). Institutional bid absorbing selling supply.`,
    };
  } else if (isNearSupport && activeVolRatio < 0.8) {
    srVolumeAnalysis = {
      badge: isPt ? '📉 Teste de Suporte com Baixo Volume' : '📉 Low Volume Support Test',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      description: isPt
        ? `Suporte em ${supportVal} ${currency} testado com volume reduzido (-${Math.abs(volDiffPct).toFixed(0)}%). Ausência de pressão vendedora favorece repique técnico de swing trade.`
        : `Support at ${supportVal} ${currency} tested on lighter volume (-${Math.abs(volDiffPct).toFixed(0)}%). Lack of aggressive selling favors technical bounce.`,
    };
  } else if (isAboveResistance && activeVolRatio >= 1.25) {
    srVolumeAnalysis = {
      badge: isPt ? '🚀 Rompimento com Confirmação de Volume' : '🚀 Volume Confirmed Breakout',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      description: isPt
        ? `Rompimento da resistência (${resistanceVal} ${currency}) confirmado por fluxo institucional (${activeVolRatio.toFixed(1)}x a média). Confirmação de continuidade.`
        : `Resistance breakout (${resistanceVal} ${currency}) validated by institutional flow surge (${activeVolRatio.toFixed(1)}x avg). Continuation thesis confirmed.`,
    };
  } else if (isNearResistance && activeVolRatio >= 1.25) {
    srVolumeAnalysis = {
      badge: isPt ? '⚡ Teste de Resistência com Alto Volume' : '⚡ High Volume Resistance Test',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      description: isPt
        ? `Disputa intensa na resistência de ${resistanceVal} ${currency} (+${volDiffPct.toFixed(0)}% vs média). Monitorar rompimento ou exaustão.`
        : `Elevated liquidity contest at resistance ${resistanceVal} ${currency} (+${volDiffPct.toFixed(0)}% vs avg). Watch for breakout or rejection.`,
    };
  } else if (isNearResistance && activeVolRatio < 0.8) {
    srVolumeAnalysis = {
      badge: isPt ? '⚠️ Teste de Resistência com Baixo Volume' : '⚠️ Low Volume Resistance Approach',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      description: isPt
        ? `Aproximação de ${resistanceVal} ${currency} sem fluxo comprador relevante. Risco de rejeição ou falso rompimento por falta de liquidez.`
        : `Testing ${resistanceVal} ${currency} without conviction buyers. Pullback risk on low follow-through.`,
    };
  } else if (isBelowSupport && activeVolRatio >= 1.25) {
    srVolumeAnalysis = {
      badge: isPt ? '🚨 Rompimento de Suporte com Volume' : '🚨 High Volume Support Breakdown',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      description: isPt
        ? `Preço perdeu o suporte de ${supportVal} ${currency} com aceleração de fluxo vendedor. Alerta de stop loss.`
        : `Price dropped below support floor ${supportVal} ${currency} on expanding selling volume. Defensive stop-loss alert.`,
    };
  } else if (activeVolRatio >= 1.6) {
    srVolumeAnalysis = {
      badge: isPt ? '🔥 Clímax de Volume Institucional' : '🔥 Institutional Volume Surge',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      description: isPt
        ? `Pico anômalo de negociação (${activeVolRatio.toFixed(1)}x a média de 20 períodos). Ponto de alto interesse técnico e possível exaustão.`
        : `Unusual trading spike (${activeVolRatio.toFixed(1)}x 20-period average). Institutional capitulation or accumulation cluster.`,
    };
  }

  // Moving average path generators
  const buildLinePath = (values: (number | null)[]) => {
    let path = '';
    for (let i = 0; i < values.length; i++) {
      const val = values[i];
      if (val !== null && val >= minPrice && val <= maxPrice) {
        const x = getX(i);
        const y = getY(val);
        if (!path) path += `M ${x} ${y}`;
        else path += ` L ${x} ${y}`;
      }
    }
    return path;
  };

  const sma20Path = showSMA ? buildLinePath(indicators.sma20) : '';
  const sma50Path = showSMA ? buildLinePath(indicators.sma50) : '';
  const ema9Path = showEMA ? buildLinePath(indicators.ema9) : '';
  const bbUpperPath = showBB ? buildLinePath(indicators.bb.upper) : '';
  const bbLowerPath = showBB ? buildLinePath(indicators.bb.lower) : '';

  // RSI calculations
  const rsiValues = indicators.rsi;
  const rsiGetY = (rsiVal: number) => {
    const subChartH = subHeight - 20;
    return 10 + subChartH - (rsiVal / 100) * subChartH;
  };

  let rsiPath = '';
  if (subChartType === 'rsi') {
    for (let i = 0; i < rsiValues.length; i++) {
      const val = rsiValues[i];
      if (val !== null) {
        const x = getX(i);
        const y = rsiGetY(val);
        if (!rsiPath) rsiPath += `M ${x} ${y}`;
        else rsiPath += ` L ${x} ${y}`;
      }
    }
  }

  // MACD calculations
  const macdData = indicators.macd;
  const validMacdValues = [
    ...macdData.macdLine.filter((v): v is number => v !== null),
    ...macdData.signalLine.filter((v): v is number => v !== null),
    ...macdData.histogram.filter((v): v is number => v !== null),
  ];
  const maxMacdVal = Math.max(1, ...validMacdValues.map((v) => Math.abs(v)));
  const macdGetY = (val: number) => {
    const halfH = (subHeight - 20) / 2;
    return 10 + halfH - (val / (maxMacdVal * 1.2)) * halfH;
  };

  let macdLinePath = '';
  let macdSignalPath = '';
  if (subChartType === 'macd') {
    macdLinePath = buildLinePathCustom(macdData.macdLine, macdGetY);
    macdSignalPath = buildLinePathCustom(macdData.signalLine, macdGetY);
  }

  function buildLinePathCustom(values: (number | null)[], yMapper: (v: number) => number) {
    let p = '';
    for (let i = 0; i < values.length; i++) {
      const val = values[i];
      if (val !== null) {
        const x = getX(i);
        const y = yMapper(val);
        if (!p) p += `M ${x} ${y}`;
        else p += ` L ${x} ${y}`;
      }
    }
    return p;
  }

  // Handle mouse move for crosshair
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const chartMouseX = (mouseX / rect.width) * width;
    const relativeX = chartMouseX - padding.left;
    const rawIndex = Math.floor(relativeX / candleStep);
    const clampedIndex = Math.max(0, Math.min(candles.length - 1, rawIndex));
    setHoverIndex(clampedIndex);
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
  };

  const timeframes = [
    { label: t('tf_1d', '1D'), range: '1d', interval: '15m' },
    { label: t('tf_5d', '5D'), range: '5d', interval: '1h' },
    { label: t('tf_1m', '1M'), range: '1mo', interval: '1d' },
    { label: t('tf_3m', '3M'), range: '3mo', interval: '1d' },
    { label: t('tf_6m', '6M'), range: '6mo', interval: '1d' },
    { label: t('tf_1y', isPt ? '1A' : '1Y'), range: '1y', interval: '1d' },
  ];

  return (
    <div
      ref={containerRef}
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Chart Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between p-3.5 bg-slate-950/70 border-b border-slate-800 gap-3">
        {/* Active Candle Inspection Info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-100">
            <AssetLogo symbol={symbol} size={22} />
            <span className="text-sm">{symbol}</span>
            <span className="text-slate-400">({currency})</span>
            {(() => {
              const sec = classifyStockSector(symbol);
              return (
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-sans font-medium flex items-center gap-1 border ${sec.bgBadge} ${sec.borderBadge} ${sec.textBadge}`}
                  title={sec.name}
                >
                  <span>{sec.icon}</span>
                  <span>{sec.shortName}</span>
                </span>
              );
            })()}
          </div>
          <div className="text-slate-400">
            {t('chart_date', isPt ? 'Data' : 'Date')}: <span className="text-slate-200">{activeDate}</span>
          </div>
          <div>
            {isPt ? 'A' : 'O'}: <span className="text-slate-300">{activeCandle?.open?.toFixed(2)}</span>
          </div>
          <div>
            {isPt ? 'M' : 'H'}: <span className="text-emerald-400 font-semibold">{activeCandle?.high?.toFixed(2)}</span>
          </div>
          <div>
            {isPt ? 'm' : 'L'}: <span className="text-rose-400 font-semibold">{activeCandle?.low?.toFixed(2)}</span>
          </div>
          <div>
            {isPt ? 'F' : 'C'}:{' '}
            <span
              className={`font-bold ${
                activeCandle?.close >= activeCandle?.open ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {activeCandle?.close?.toFixed(2)}
            </span>
          </div>
          <div className="text-slate-400 hidden sm:block">
            {t('chart_vol', 'Vol')}: <span className="text-slate-300">{formatVolumeCompact(activeCandle?.volume || 0)}</span>
          </div>
        </div>

        {/* Timeframe selector buttons */}
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          {timeframes.map((tf) => (
            <button
              key={tf.label}
              onClick={() => onTimeframeChange(tf.range, tf.interval)}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-all ${
                timeframe === tf.range
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tf.label}
            </button>
          ))}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? (isPt ? 'Reduzir altura' : 'Reduce height') : (isPt ? 'Expandir altura' : 'Expand height')}
            className="p-1 text-slate-400 hover:text-white ml-1"
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Indicator Visibility Toggles */}
      <div className="flex flex-wrap items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-slate-800/80 text-[11px] gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
            {isPt ? 'Indicadores:' : 'Overlays:'}
          </span>
          <button
            onClick={() => setShowSMA(!showSMA)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showSMA
                ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            SMA 20/50
          </button>

          <button
            onClick={() => setShowEMA(!showEMA)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showEMA
                ? 'bg-purple-500/10 text-purple-400 border-purple-500/40'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            EMA 9
          </button>

          <button
            onClick={() => setShowBB(!showBB)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showBB
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/40'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            Bollinger (20,2)
          </button>

          <button
            onClick={() => setShowSR(!showSR)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showSR
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/40'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            {isPt ? 'Suporte / Resistência' : 'Support / Resistance'}
          </button>

          <button
            onClick={() => setShowVolumePanel(!showVolumePanel)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showVolumePanel
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
            title={isPt ? 'Exibir ou ocultar painel dedicado de volume' : 'Toggle dedicated volume panel'}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            {isPt ? 'Painel de Volume' : 'Volume Panel'}
          </button>

          <button
            onClick={() => setShowVolumeOverlay(!showVolumeOverlay)}
            className={`px-2 py-0.5 rounded font-mono border transition-all flex items-center gap-1 ${
              showVolumeOverlay
                ? 'bg-slate-800 text-slate-300 border-slate-700'
                : 'text-slate-500 border-slate-800 hover:bg-slate-800'
            }`}
            title={isPt ? 'Barras de volume translúcidas no fundo' : 'Volume bars in background'}
          >
            {isPt ? 'Volume no Fundo' : 'Background Vol'}
          </button>
        </div>

        {/* Sub-chart toggle */}
        <div className="flex items-center gap-1 font-mono text-xs">
          <span className="text-slate-500 text-[10px] uppercase">
            {isPt ? 'Oscilador:' : 'Oscillator:'}
          </span>
          <button
            onClick={() => setSubChartType('rsi')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
              subChartType === 'rsi'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                : 'text-slate-400 border-slate-800 hover:bg-slate-800'
            }`}
          >
            RSI (14)
          </button>
          <button
            onClick={() => setSubChartType('macd')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
              subChartType === 'macd'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                : 'text-slate-400 border-slate-800 hover:bg-slate-800'
            }`}
          >
            MACD (12, 26, 9)
          </button>
        </div>
      </div>

      {/* Main SVG Candlestick Chart */}
      <div className="relative select-none bg-slate-950">
        <svg
          viewBox={`0 0 ${width} ${mainHeight}`}
          className="w-full h-auto block cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            {/* Grid Line Pattern */}
            <linearGradient id="bbAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Background Grid Lines (Horizontal Prices) */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const priceVal = minPrice + (maxPrice - minPrice) * (1 - pct);
            const y = padding.top + chartHeight * pct;
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={width - padding.right + 6}
                  y={y + 3}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="start"
                >
                  {priceVal.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Support and Resistance Horizontal Marker Lines */}
          {showSR && indicators.support && (
            <g>
              <line
                x1={padding.left}
                y1={getY(indicators.support)}
                x2={width - padding.right}
                y2={getY(indicators.support)}
                stroke="#10b981"
                strokeDasharray="4 4"
                strokeWidth="1.2"
                opacity="0.8"
              />
              <text
                x={padding.left + 5}
                y={getY(indicators.support) - 4}
                fill="#10b981"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
              >
                Suporte: {indicators.support}
              </text>
            </g>
          )}

          {showSR && indicators.resistance && (
            <g>
              <line
                x1={padding.left}
                y1={getY(indicators.resistance)}
                x2={width - padding.right}
                y2={getY(indicators.resistance)}
                stroke="#f43f5e"
                strokeDasharray="4 4"
                strokeWidth="1.2"
                opacity="0.8"
              />
              <text
                x={padding.left + 5}
                y={getY(indicators.resistance) - 4}
                fill="#f43f5e"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
              >
                Resistência: {indicators.resistance}
              </text>
            </g>
          )}

          {/* Bollinger Bands Paths */}
          {showBB && bbUpperPath && (
            <path d={bbUpperPath} fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.6" />
          )}
          {showBB && bbLowerPath && (
            <path d={bbLowerPath} fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.6" />
          )}

          {/* Volume bars behind candles (Optional Background Overlay) */}
          {showVolumeOverlay &&
            candles.map((c, i) => {
              const x = getX(i) - candleWidth / 2;
              const volH = Math.min(chartHeight * 0.35, (c.volume / maxVolume) * (chartHeight * 0.35));
              const y = padding.top + chartHeight - volH;
              const isBull = c.close >= c.open;
              return (
                <rect
                  key={`vol-${i}`}
                  x={x}
                  y={y}
                  width={candleWidth}
                  height={Math.max(1, volH)}
                  fill={isBull ? '#10b981' : '#f43f5e'}
                  opacity={i === hoverIndex ? '0.45' : '0.18'}
                />
              );
            })}

          {/* Candlesticks */}
          {candles.map((c, i) => {
            const x = getX(i);
            const isBull = c.close >= c.open;
            const openY = getY(c.open);
            const closeY = getY(c.close);
            const highY = getY(c.high);
            const lowY = getY(c.low);
            const candleTop = Math.min(openY, closeY);
            const candleH = Math.max(1.5, Math.abs(closeY - openY));
            const isHovered = i === hoverIndex;

            const candleColor = isBull ? '#10b981' : '#f43f5e';

            return (
              <g key={`candle-${i}`}>
                {/* Wick */}
                <line
                  x1={x}
                  y1={highY}
                  x2={x}
                  y2={lowY}
                  stroke={candleColor}
                  strokeWidth={isHovered ? 2 : 1}
                />
                {/* Body */}
                <rect
                  x={x - candleWidth / 2}
                  y={candleTop}
                  width={candleWidth}
                  height={candleH}
                  fill={isBull ? (isHovered ? '#34d399' : '#10b981') : (isHovered ? '#fb7185' : '#f43f5e')}
                  stroke={candleColor}
                  strokeWidth="0.5"
                  rx="0.5"
                />
              </g>
            );
          })}

          {/* Moving Averages Lines */}
          {showSMA && sma20Path && (
            <path d={sma20Path} fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.9" />
          )}
          {showSMA && sma50Path && (
            <path d={sma50Path} fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.9" />
          )}
          {showEMA && ema9Path && (
            <path d={ema9Path} fill="none" stroke="#a855f7" strokeWidth="1.5" opacity="0.9" />
          )}

          {/* Crosshair when hovering */}
          {hoverIndex !== null && (
            <g>
              {/* Vertical line */}
              <line
                x1={getX(hoverIndex)}
                y1={padding.top}
                x2={getX(hoverIndex)}
                y2={padding.top + chartHeight}
                stroke="#94a3b8"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              {/* Horizontal line */}
              <line
                x1={padding.left}
                y1={getY(activeCandle.close)}
                x2={width - padding.right}
                y2={getY(activeCandle.close)}
                stroke="#94a3b8"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              {/* Price badge right */}
              <rect
                x={width - padding.right}
                y={getY(activeCandle.close) - 9}
                width={55}
                height={18}
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1"
                rx="3"
              />
              <text
                x={width - padding.right + 27}
                y={getY(activeCandle.close) + 3}
                fill="#38bdf8"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
              >
                {activeCandle.close.toFixed(2)}
              </text>
            </g>
          )}

          {/* Legend in corner */}
          <g transform={`translate(${padding.left + 10}, ${padding.top + 15})`}>
            {showSMA && (
              <g>
                <circle cx="0" cy="0" r="3" fill="#06b6d4" />
                <text x="7" y="3" fill="#06b6d4" fontSize="9" fontFamily="monospace">
                  SMA 20
                </text>
                <circle cx="55" cy="0" r="3" fill="#f59e0b" />
                <text x="62" y="3" fill="#f59e0b" fontSize="9" fontFamily="monospace">
                  SMA 50
                </text>
              </g>
            )}
            {showEMA && (
              <g transform="translate(120, 0)">
                <circle cx="0" cy="0" r="3" fill="#a855f7" />
                <text x="7" y="3" fill="#a855f7" fontSize="9" fontFamily="monospace">
                  EMA 9
                </text>
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Dedicated Volume Analysis Panel (Directly Below Main Candlestick Chart) */}
      {showVolumePanel && (
        <div className="border-t border-slate-800 bg-slate-950/95 p-3 select-none space-y-2">
          {/* Volume Panel Header & Quick Metrics */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="font-bold flex items-center gap-1.5 text-slate-100">
                <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('vol_panel_title', isPt ? 'Painel de Volume de Negociação' : 'Trading Volume Panel')}</span>
              </span>

              <span className="text-slate-600 text-[10px]">|</span>

              <div className="flex items-center gap-1 text-[11px]">
                <span className="text-slate-400">{t('chart_vol', 'Volume')}:</span>
                <span
                  className={`font-bold ${
                    activeCandle.close >= activeCandle.open ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatVolumeCompact(activeVol)}
                </span>
              </div>

              {showVolumeSMA && (
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <span>{t('vol_avg_20', isPt ? 'Média (20):' : 'Vol SMA (20):')}</span>
                  <span className="text-amber-400 font-semibold">
                    {formatVolumeCompact(activeVolSMA)}
                  </span>
                </div>
              )}

              <span
                className={`px-1.5 py-0.2 rounded text-[10px] font-bold border ${
                  isVolAboveAverage
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {volDiffPct >= 0 ? `+${volDiffPct.toFixed(0)}%` : `${volDiffPct.toFixed(0)}%`} {t('vol_vs_avg', isPt ? 'vs Média' : 'vs Avg')}
              </span>
            </div>

            {/* Volume Panel Controls */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <button
                onClick={() => setShowVolumeSMA(!showVolumeSMA)}
                className={`px-2 py-0.5 rounded border transition-all flex items-center gap-1 ${
                  showVolumeSMA
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    : 'text-slate-500 border-slate-800 hover:bg-slate-800'
                }`}
                title={isPt ? 'Média Móvel de Volume de 20 períodos' : '20-period Volume Moving Average'}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>{t('vol_sma_toggle', 'SMA 20 Vol')}</span>
              </button>

              <button
                onClick={() => setIsVolExpanded(!isVolExpanded)}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                title={isVolExpanded ? (isPt ? 'Reduzir altura do painel' : 'Reduce panel height') : (isPt ? 'Expandir altura do painel' : 'Expand panel height')}
              >
                {isVolExpanded ? (
                  <Minimize2 className="w-3 h-3" />
                ) : (
                  <Maximize2 className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>

          {/* Technical Support & Resistance Volume Insight Callout */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 px-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold font-mono border whitespace-nowrap shadow-sm ${srVolumeAnalysis.badgeColor}`}
              >
                {srVolumeAnalysis.badge}
              </span>
              <p className="text-[11px] text-slate-300 leading-snug">
                {srVolumeAnalysis.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 text-[10px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                {t('support_label', isPt ? 'Suporte:' : 'Support:')} <strong className="text-emerald-400 font-bold">{supportVal}</strong>
              </span>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                {t('resistance_label', isPt ? 'Resistência:' : 'Resistance:')} <strong className="text-rose-400 font-bold">{resistanceVal}</strong>
              </span>
            </div>
          </div>

          {/* Dedicated Volume Histogram SVG Chart */}
          <div className="relative select-none bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
            <svg
              viewBox={`0 0 ${width} ${volHeight}`}
              className="w-full h-auto block cursor-crosshair"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Background Reference Lines & Ticks */}
              {[0.9, 0.45].map((pct, idx) => {
                const volTick = volMaxScale * pct;
                const y = getVolY(volTick);
                return (
                  <g key={`vol-grid-${idx}`}>
                    <line
                      x1={volPadding.left}
                      y1={y}
                      x2={width - volPadding.right}
                      y2={y}
                      stroke="#1e293b"
                      strokeDasharray="2 3"
                      strokeWidth="1"
                    />
                    <text
                      x={width - volPadding.right + 6}
                      y={y + 3}
                      fill="#64748b"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {formatVolumeCompact(volTick)}
                    </text>
                  </g>
                );
              })}

              {/* Baseline 0 */}
              <line
                x1={volPadding.left}
                y1={volPadding.top + volChartHeight}
                x2={width - volPadding.right}
                y2={volPadding.top + volChartHeight}
                stroke="#334155"
                strokeWidth="1"
              />
              <text
                x={width - volPadding.right + 6}
                y={volPadding.top + volChartHeight + 3}
                fill="#64748b"
                fontSize="9"
                fontFamily="monospace"
              >
                0
              </text>

              {/* Volume Bars */}
              {candles.map((c, i) => {
                const x = getX(i) - candleWidth / 2;
                const volH = Math.max(1.5, (c.volume / volMaxScale) * volChartHeight);
                const y = volPadding.top + volChartHeight - volH;
                const isBull = c.close >= c.open;
                const isHovered = i === hoverIndex;
                const isSpike = volumeSMA20[i] && c.volume >= volumeSMA20[i]! * 1.4;

                const fillColor = isBull
                  ? isHovered
                    ? '#34d399'
                    : '#10b981'
                  : isHovered
                  ? '#fb7185'
                  : '#f43f5e';

                return (
                  <g key={`vol-bar-${i}`}>
                    <rect
                      x={x}
                      y={y}
                      width={candleWidth}
                      height={volH}
                      fill={fillColor}
                      opacity={isHovered ? 1 : 0.85}
                      rx="0.5"
                    />
                    {/* Institutional Volume Spike Marker */}
                    {isSpike && (
                      <circle
                        cx={getX(i)}
                        cy={Math.max(volPadding.top + 2, y - 3)}
                        r="1.5"
                        fill="#f59e0b"
                      />
                    )}
                  </g>
                );
              })}

              {/* Volume 20-period Moving Average Curve */}
              {showVolumeSMA && volSMAPath && (
                <path
                  d={volSMAPath}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
              )}

              {/* Hover Tracker / Crosshair */}
              {hoverIndex !== null && (
                <g>
                  <line
                    x1={getX(hoverIndex)}
                    y1={volPadding.top}
                    x2={getX(hoverIndex)}
                    y2={volPadding.top + volChartHeight}
                    stroke="#94a3b8"
                    strokeDasharray="2 2"
                    strokeWidth="1"
                  />
                  {/* Right side hover volume badge */}
                  <rect
                    x={width - volPadding.right}
                    y={Math.max(
                      volPadding.top,
                      Math.min(
                        volPadding.top + volChartHeight - 16,
                        getVolY(activeVol) - 8
                      )
                    )}
                    width={58}
                    height={16}
                    fill="#0f172a"
                    stroke="#10b981"
                    strokeWidth="1"
                    rx="2"
                  />
                  <text
                    x={width - volPadding.right + 29}
                    y={
                      Math.max(
                        volPadding.top,
                        Math.min(
                          volPadding.top + volChartHeight - 16,
                          getVolY(activeVol) - 8
                        )
                      ) + 11
                    }
                    fill="#34d399"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {formatVolumeCompact(activeVol)}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      )}

      {/* Sub-Chart (RSI or MACD) */}
      <div className="border-t border-slate-800 bg-slate-950/80 p-2 select-none">
        <div className="flex items-center justify-between px-2 text-[10px] font-mono text-slate-400 mb-1">
          <span className="font-bold flex items-center gap-1">
            <Activity className="w-3 h-3 text-emerald-400" />
            {subChartType === 'rsi' ? (isPt ? 'RSI (14 Períodos)' : 'RSI (14 Periods)') : 'MACD (12, 26, 9)'}
          </span>
          {subChartType === 'rsi' && (
            <span>
              {isPt ? 'Valor atual:' : 'Current value:'}{' '}
              <span
                className={`font-bold ${
                  (indicators.latest.rsi || 50) > 70
                    ? 'text-rose-400'
                    : (indicators.latest.rsi || 50) < 30
                    ? 'text-emerald-400'
                    : 'text-purple-400'
                }`}
              >
                {indicators.latest.rsi ?? 'N/A'}
              </span>
              {' '}[70: {isPt ? 'Sobrecompra' : 'Overbought'} | 30: {isPt ? 'Sobrevenda' : 'Oversold'}]
            </span>
          )}
          {subChartType === 'macd' && (
            <span>
              {isPt ? 'Linha:' : 'Line:'} <span className="text-cyan-400">{macdData.latest.line}</span> | {isPt ? 'Sinal:' : 'Signal:'}{' '}
              <span className="text-amber-400">{macdData.latest.signal}</span> | Hist:{' '}
              <span
                className={macdData.latest.hist >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}
              >
                {macdData.latest.hist}
              </span>
            </span>
          )}
        </div>

        <svg viewBox={`0 0 ${width} ${subHeight}`} className="w-full h-24 block">
          {subChartType === 'rsi' ? (
            <g>
              {/* 70 overbought line */}
              <line
                x1={padding.left}
                y1={rsiGetY(70)}
                x2={width - padding.right}
                y2={rsiGetY(70)}
                stroke="#f43f5e"
                strokeDasharray="3 3"
                strokeWidth="1"
                opacity="0.6"
              />
              <text x={width - padding.right + 6} y={rsiGetY(70) + 3} fill="#f43f5e" fontSize="9">
                70
              </text>

              {/* 50 neutral line */}
              <line
                x1={padding.left}
                y1={rsiGetY(50)}
                x2={width - padding.right}
                y2={rsiGetY(50)}
                stroke="#334155"
                strokeDasharray="2 2"
                strokeWidth="1"
              />

              {/* 30 oversold line */}
              <line
                x1={padding.left}
                y1={rsiGetY(30)}
                x2={width - padding.right}
                y2={rsiGetY(30)}
                stroke="#10b981"
                strokeDasharray="3 3"
                strokeWidth="1"
                opacity="0.6"
              />
              <text x={width - padding.right + 6} y={rsiGetY(30) + 3} fill="#10b981" fontSize="9">
                30
              </text>

              {/* RSI Curve */}
              {rsiPath && (
                <path d={rsiPath} fill="none" stroke="#a855f7" strokeWidth="1.8" />
              )}
            </g>
          ) : (
            <g>
              {/* Zero line */}
              <line
                x1={padding.left}
                y1={macdGetY(0)}
                x2={width - padding.right}
                y2={macdGetY(0)}
                stroke="#475569"
                strokeWidth="1"
              />

              {/* MACD Histogram bars */}
              {macdData.histogram.map((h, i) => {
                if (h === null) return null;
                const x = getX(i) - candleWidth / 2;
                const zeroY = macdGetY(0);
                const barY = macdGetY(h);
                const height = Math.abs(barY - zeroY);
                const isPos = h >= 0;
                return (
                  <rect
                    key={`hist-${i}`}
                    x={x}
                    y={isPos ? barY : zeroY}
                    width={candleWidth}
                    height={Math.max(1, height)}
                    fill={isPos ? '#10b981' : '#f43f5e'}
                    opacity="0.8"
                  />
                );
              })}

              {/* MACD Line */}
              {macdLinePath && (
                <path d={macdLinePath} fill="none" stroke="#06b6d4" strokeWidth="1.5" />
              )}
              {/* Signal Line */}
              {macdSignalPath && (
                <path d={macdSignalPath} fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              )}
            </g>
          )}

          {/* Hover tracker in sub chart */}
          {hoverIndex !== null && (
            <line
              x1={getX(hoverIndex)}
              y1={0}
              x2={getX(hoverIndex)}
              y2={subHeight}
              stroke="#94a3b8"
              strokeDasharray="2 2"
              strokeWidth="1"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
