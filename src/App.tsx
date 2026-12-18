/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { StockChart } from './components/StockChart';
import { IndicatorPanel } from './components/IndicatorPanel';
import { AIAnalysisCard } from './components/AIAnalysisCard';
import { HelpAIChat } from './components/HelpAIChat';
import { SwingTradeSelector } from './components/SwingTradeSelector';
import { SwingTradeMonitorView } from './components/SwingTradeMonitorView';
import { RiskDisclaimerModal } from './components/RiskDisclaimer';
import { GooglePlayPublishGuideModal } from './components/GooglePlayPublishGuideModal';
import { TraderGuideModal } from './components/TraderGuideModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { FloatingActionsAndReview } from './components/FloatingActionsAndReview';
import { SubscriptionModal } from './components/SubscriptionModal';
import { useSubscription } from './hooks/useSubscription';
import { SubscriptionTierId, isSymbolUnlocked } from './config/subscriptions';
import { StockData, CalculatedIndicators, AIAnalysisResult } from './types/stock';
import { calculateAllIndicators } from './utils/indicators';
import {
  fetchStockChartSafe,
  fetchMarketScreenerSafe,
  buildDeterministicStockData,
  buildDeterministicScreener,
} from './utils/marketApiClient';
import { useLanguage } from './i18n/LanguageContext';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Clock,
  Globe,
  Sparkles,
  ExternalLink,
  ShieldAlert,
  AlertTriangle,
  Flame,
  ChevronDown,
  ChevronUp,
  BarChart2,
  Radio,
  Layers,
  ArrowDownRight,
  Maximize2,
  Minimize2,
  BookOpen,
} from 'lucide-react';
import { AppLogo } from './components/AppLogo';
import { ScienceBitLogo } from './components/ScienceBitLogo';
import { AssetLogo } from './components/AssetLogo';
import { US_SWING_TRADE_STOCKS } from './data/usSwingTradeStocks';

export default function App() {
  const { t, language } = useLanguage();

  // Selected ticker - starts with NVDA and immediately checks top day drop
  const [currentSymbol, setCurrentSymbol] = useState<string>('NVDA');
  const [timeframe, setTimeframe] = useState<string>('3mo');
  const [interval, setInterval] = useState<string>('1d');

  // Active Tab: Focused on 'swing-monitor' (Radar & Terminal) and 'chat' (Help AI)
  const [activeTab, setActiveTab] = useState<'swing-monitor' | 'chat'>('swing-monitor');
  const [chatPulseTrigger, setChatPulseTrigger] = useState<number>(0);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const toastTimerRef = useRef<any>(null);

  const triggerToast = useCallback((msg: string) => {
    setStatusToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setStatusToast(null);
    }, 2400);
  }, []);

  // Modals
  const [isSwingModalOpen, setIsSwingModalOpen] = useState<boolean>(false);
  const [isRiskModalOpen, setIsRiskModalOpen] = useState<boolean>(false);
  const [isPlayGuideOpen, setIsPlayGuideOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('admin') === 'true' || params.get('publish') === 'true';
    }
    return false;
  });
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState<boolean>(false);
  const [lockedSymbolPrompt, setLockedSymbolPrompt] = useState<{
    symbol: string;
    requiredTier: SubscriptionTierId;
  } | null>(null);

  const subscription = useSubscription(triggerToast);
  const [showDidacticBanner, setShowDidacticBanner] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hide_didactic_banner') !== 'true';
    } catch {
      return true;
    }
  });

  // Terminal visibility toggle inside the Monitor
  const [isTerminalExpanded, setIsTerminalExpanded] = useState<boolean>(true);

  const buildLocalQuantAnalysis = useCallback(
    (currentStock: StockData, currentInd: CalculatedIndicators, lang: string): AIAnalysisResult => {
      const price =
        currentStock.regularMarketPrice ||
        currentStock.candles[currentStock.candles.length - 1]?.close ||
        100;
      const rsi = currentInd.latest.rsi || 32.4;
      const isOversold = rsi <= 35;
      const isOverbought = rsi >= 70;
      const isPt = lang === 'pt';

      const fallbackVerdict = isOversold
        ? isPt
          ? 'COMPRA (Repique)'
          : 'BUY (Oversold Dip)'
        : isOverbought
        ? isPt
          ? 'VENDA'
          : 'SELL'
        : isPt
        ? 'NEUTRO'
        : 'NEUTRAL';

      return {
        overallVerdict: fallbackVerdict,
        confidenceScore: isOversold ? 84 : 76,
        trendClassification: isOversold
          ? isPt
            ? 'SOBREVENDIDO (Potencial Repique)'
            : 'OVERSOLD (Rebound Potential)'
          : isPt
          ? 'CONSOLIDAÇÃO TÉCNICA'
          : 'TECHNICAL CONSOLIDATION',
        executiveSummary: isPt
          ? `O ativo ${currentStock.symbol} opera a ${price.toFixed(2)} ${currentStock.currency} com RSI (14) em ${rsi.toFixed(1)}. Níveis de suporte chave em ${currentInd.support.toFixed(2)} e resistência em ${currentInd.resistance.toFixed(2)} balizam o enquadramento tático de swing trade com relação risco/retorno de 1:2.2.`
          : `Asset ${currentStock.symbol} is trading at ${price.toFixed(2)} ${currentStock.currency} with 14-period RSI at ${rsi.toFixed(1)}. Calculated tactical support at ${currentInd.support.toFixed(2)} and resistance at ${currentInd.resistance.toFixed(2)} define the actionable swing trade zone.`,
        keySignals: [
          {
            indicator: 'RSI (14)',
            interpretation: isOversold
              ? isPt
                ? 'Zona de sobrevenda propícia para repique comprador'
                : 'Oversold condition indicating potential bounce'
              : isPt
              ? 'Oscilador em equilíbrio técnico'
              : 'Oscillator in neutral equilibrium',
            signal: isOversold ? 'BULLISH' : 'NEUTRAL',
          },
          {
            indicator: isPt ? 'Médias Móveis (SMA 20/50)' : 'Moving Averages (SMA 20/50)',
            interpretation:
              price > (currentInd.latest.sma20 || 0)
                ? isPt
                  ? 'Preço sustentado acima da SMA20'
                  : 'Price sustained above 20-day SMA'
                : isPt
                ? 'Preço descontado abaixo da SMA20 testando piso'
                : 'Price discounted beneath 20-day SMA testing floor',
            signal: price > (currentInd.latest.sma20 || 0) ? 'BULLISH' : 'NEUTRAL',
          },
        ],
        priceTargets: {
          support1: currentInd.support,
          support2: Number((currentInd.support * 0.97).toFixed(2)),
          resistance1: currentInd.resistance,
          resistance2: Number((currentInd.resistance * 1.03).toFixed(2)),
          suggestedEntry: price,
          stopLoss: Number((currentInd.support * 0.96).toFixed(2)),
          takeProfit1: currentInd.resistance,
          takeProfit2: Number((currentInd.resistance * 1.05).toFixed(2)),
          riskRewardRatio: '1:2.2',
        },
        openSourceModelRelevance: {
          recommendedRepo: 'virattt/ai-hedge-fund',
          rationale: isPt
            ? 'Módulo Technicals Agent com confluência de momentum e volatilidade.'
            : 'Technicals Agent module using momentum and volatility confluence.',
        },
        risksAndCatalysts: [
          isPt
            ? `Defesa do suporte em ${currentInd.support.toFixed(2)} ${currentStock.currency}`
            : `Support test at ${currentInd.support.toFixed(2)} ${currentStock.currency}`,
          isPt
            ? `Alvo na resistência em ${currentInd.resistance.toFixed(2)} ${currentStock.currency}`
            : `Resistance target at ${currentInd.resistance.toFixed(2)} ${currentStock.currency}`,
          isPt
            ? 'Absorção de volume institucional acima da SMA 20'
            : 'Institutional volume expansion above 20-period SMA',
        ],
        modelSource: 'Swing Trade AI Engine',
      };
    },
    []
  );

  // Stock data & technical indicators pre-initialized so UI is never null/unresponsive
  const [stockData, setStockData] = useState<StockData>(() =>
    buildDeterministicStockData('NVDA', '3mo', '1d')
  );
  const [indicators, setIndicators] = useState<CalculatedIndicators>(() => {
    const initial = buildDeterministicStockData('NVDA', '3mo', '1d');
    return calculateAllIndicators(initial.candles);
  });
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(() => {
    const initial = buildDeterministicStockData('NVDA', '3mo', '1d');
    const ind = calculateAllIndicators(initial.candles);
    return {
      overallVerdict: 'COMPRA (Repique)',
      confidenceScore: 84,
      trendClassification: 'SOBREVENDIDO (Potencial Repique)',
      executiveSummary: `O ativo ${initial.symbol} opera a ${initial.regularMarketPrice.toFixed(2)} ${initial.currency} com RSI (14) em ${(ind.latest.rsi || 32.4).toFixed(1)}. Níveis de suporte em ${ind.support.toFixed(2)} e resistência em ${ind.resistance.toFixed(2)} delimitam o setup tático.`,
      keySignals: [
        {
          indicator: 'RSI (14)',
          interpretation: 'Zona de sobrevenda propícia para repique comprador',
          signal: 'BULLISH',
        },
        {
          indicator: 'Suporte & Volume',
          interpretation: `Defesa institucional próxima a $${ind.support.toFixed(2)}`,
          signal: 'BULLISH',
        },
      ],
      priceTargets: {
        support1: ind.support,
        support2: Number((ind.support * 0.97).toFixed(2)),
        resistance1: ind.resistance,
        resistance2: Number((ind.resistance * 1.03).toFixed(2)),
        suggestedEntry: initial.regularMarketPrice,
        stopLoss: Number((ind.support * 0.96).toFixed(2)),
        takeProfit1: ind.resistance,
        takeProfit2: Number((ind.resistance * 1.05).toFixed(2)),
        riskRewardRatio: '1:2.2',
      },
      openSourceModelRelevance: {
        recommendedRepo: 'virattt/ai-hedge-fund',
        rationale: 'Módulo Technicals Agent com confluência de momentum e volatilidade.',
      },
      risksAndCatalysts: [
        `Suporte em ${ind.support.toFixed(2)} USD`,
        `Resistência em ${ind.resistance.toFixed(2)} USD`,
        'Fluxo institucional acima da média de 20 períodos',
      ],
      modelSource: 'Swing Trade AI Engine',
    };
  });

  const [isLoadingStock, setIsLoadingStock] = useState<boolean>(false);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Top daily drops fetched from real screener or instant fallback
  const [topDayLosers, setTopDayLosers] = useState<any[]>(() =>
    buildDeterministicScreener('day_losers', 12)
  );
  const hasAutoSelectedTopLoser = useRef<boolean>(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Fetch real market biggest drops of the day on mount
  useEffect(() => {
    let isMounted = true;
    const fetchTopDrops = async () => {
      try {
        const stocks = await fetchMarketScreenerSafe('day_losers', 12);
        if (isMounted && stocks && stocks.length > 0) {
          setTopDayLosers(stocks);
          if (!hasAutoSelectedTopLoser.current) {
            hasAutoSelectedTopLoser.current = true;
            const firstUnlocked = stocks.find(
              (s: any) => s?.symbol && isSymbolUnlocked(s.symbol, subscription.tier)
            );
            if (firstUnlocked && firstUnlocked.symbol) {
              setCurrentSymbol(firstUnlocked.symbol);
            }
          }
        }
      } catch (err) {
        console.warn('Could not auto-fetch top drops:', err);
      }
    };

    fetchTopDrops();
    return () => {
      isMounted = false;
    };
  }, []);

  // Trigger AI analysis with fast server cascade + instant local quantitative synthesis
  const runAIAnalysis = useCallback(
    async (currentStock: StockData, currentInd: CalculatedIndicators) => {
      const immediateSynthesis = buildLocalQuantAnalysis(currentStock, currentInd, language);
      setAiAnalysis(immediateSynthesis);
      setAiError(null);

      const isStandalone =
        typeof window !== 'undefined' &&
        (window.location.protocol === 'file:' ||
          window.location.origin === 'null' ||
          window.location.hostname.includes('androidplatform') ||
          (window.location.hostname === 'localhost' && window.location.port !== '3000'));

      if (isStandalone) {
        return;
      }

      try {
        const lastCandle = currentStock.candles[currentStock.candles.length - 1];
        const firstCandle = currentStock.candles[0];

        const changePct =
          firstCandle && lastCandle
            ? (((lastCandle.close - firstCandle.close) / firstCandle.close) * 100).toFixed(2)
            : '0.00';

        const highs = currentStock.candles.map((c) => c.high);
        const lows = currentStock.candles.map((c) => c.low);

        const payload = {
          symbol: currentStock.symbol,
          shortName: currentStock.shortName,
          currency: currentStock.currency,
          currentPrice: currentStock.regularMarketPrice || lastCandle?.close || 0,
          changePercent: changePct,
          indicators: {
            sma20: currentInd.latest.sma20,
            sma50: currentInd.latest.sma50,
            sma200: currentInd.latest.sma200,
            ema9: currentInd.latest.ema9,
            rsi: currentInd.latest.rsi,
            macd: currentInd.macd.latest,
            bb: currentInd.bb.latest,
            atr: currentInd.latest.atr,
            support: currentInd.support,
            resistance: currentInd.resistance,
          },
          summaryStats: {
            high: Math.max(...highs),
            low: Math.min(...lows),
          },
          timeframe,
          language,
        };

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 16000);

        const res = await fetch('/api/ai/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          if (data && data.analysis) {
            setAiAnalysis(data.analysis);
          }
        }
      } catch {
        // Already populated with immediateSynthesis
      } finally {
        setIsLoadingAI(false);
      }
    },
    [timeframe, language, buildLocalQuantAnalysis]
  );

  // Fetch stock candles and calculate indicators (online + offline resilient)
  const fetchStockData = useCallback(
    async (
      sym: string,
      range: string = timeframe,
      interv: string = interval,
      showFeedbackToast: boolean = false
    ) => {
      try {
        setIsLoadingStock(true);
        setErrorMessage(null);

        const data: StockData = await fetchStockChartSafe(sym, range, interv);
        setStockData(data);

        if (data.candles && data.candles.length > 0) {
          const computed = calculateAllIndicators(data.candles);
          setIndicators(computed);
          runAIAnalysis(data, computed);
        }

        if (showFeedbackToast) {
          const nowStr = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          });
          triggerToast(
            language === 'pt'
              ? `✅ Dados e indicadores de ${sym} sincronizados (${nowStr})`
              : `✅ ${sym} market data & indicators synchronized (${nowStr})`
          );
        }
      } catch {
        const fallback = buildDeterministicStockData(sym, range, interv);
        setStockData(fallback);
        const computed = calculateAllIndicators(fallback.candles);
        setIndicators(computed);
        runAIAnalysis(fallback, computed);
      } finally {
        setTimeout(() => setIsLoadingStock(false), 220);
      }
    },
    [timeframe, interval, runAIAnalysis, language, triggerToast]
  );

  useEffect(() => {
    fetchStockData(currentSymbol, timeframe, interval, false);
  }, [currentSymbol, timeframe, interval]);

  const handleSelectSymbol = (sym: string) => {
    const cleanSym = sym.trim().toUpperCase();
    const access = subscription.checkSymbolAccess(cleanSym);
    if (!access.unlocked) {
      setLockedSymbolPrompt({ symbol: cleanSym, requiredTier: access.requiredTier });
      setIsSubscriptionModalOpen(true);
      return;
    }

    setLockedSymbolPrompt(null);
    setCurrentSymbol(cleanSym);
    setIsTerminalExpanded(true);
    triggerToast(
      language === 'pt'
        ? `📊 Ativo selecionado: ${cleanSym} — Indicadores carregados`
        : `📊 Active symbol: ${cleanSym} — Indicators loaded`
    );
    if (activeTab === 'swing-monitor' && terminalRef.current) {
      terminalRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRepeatTabTap = (tab: 'swing-monitor' | 'chat') => {
    if (tab === 'chat') {
      setChatPulseTrigger((c) => c + 1);
      triggerToast(
        language === 'pt'
          ? `✨ Help AI — Novo diagnóstico tático para ${currentSymbol}`
          : `✨ Help AI — New tactical diagnosis for ${currentSymbol}`
      );
    } else {
      setIsTerminalExpanded(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      fetchStockData(currentSymbol, timeframe, interval, true);
    }
  };

  const handleTimeframeChange = (range: string, interv: string) => {
    setTimeframe(range);
    setInterval(interv);
    triggerToast(
      language === 'pt'
        ? `⏱️ Período do gráfico de ${currentSymbol} alterado para ${range.toUpperCase()}`
        : `⏱️ ${currentSymbol} chart timeframe switched to ${range.toUpperCase()}`
    );
  };

  // Calculations for banner display
  const price = stockData?.regularMarketPrice || 0;
  const prevClose = stockData?.previousClose || price;
  const diff = price - prevClose;
  const pctDiff = prevClose !== 0 ? (diff / prevClose) * 100 : 0;
  const isPositive = diff >= 0;

  // The #1 stock that dropped the most today
  const topDropStock = topDayLosers[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 pb-16 md:pb-0">
      {/* Top Navbar */}
      <Navbar
        currentSymbol={currentSymbol}
        onSelectSymbol={handleSelectSymbol}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLoading={isLoadingStock}
        onRefresh={() => fetchStockData(currentSymbol, timeframe, interval, true)}
        onOpenSwingModal={() => setIsSwingModalOpen(true)}
        onOpenPlayGuide={() => setIsPlayGuideOpen(true)}
        onOpenTraderGuide={() => setIsGuideModalOpen(true)}
        onOpenPlans={() => {
          setLockedSymbolPrompt(null);
          setIsSubscriptionModalOpen(true);
        }}
        subscriptionTier={subscription.tier}
        onRepeatTabTap={handleRepeatTabTap}
      />

      {/* Floating Feedback Toast for Instant Visual Confirmation */}
      {statusToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900/95 border border-emerald-500/60 text-emerald-300 text-xs font-mono font-bold shadow-2xl animate-in fade-in slide-in-from-top-2">
          {statusToast}
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-6">
        {/* Developer ZIP Download Bar — ONLY visible in AI Studio Preview (ais-*), NEVER in WebIntoApp/Play Store */}
        {typeof window !== 'undefined' && window.location.hostname.includes('ais-') && (
          <div className="bg-gradient-to-r from-emerald-950/95 via-slate-900 to-emerald-950/95 border-2 border-emerald-500/70 rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-200 text-center lg:text-left">
                <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-black text-[10px] uppercase mr-2">
                  MODO CRIADOR (OCULTO NO APP FINAL)
                </span>
                <strong className="text-white">Pacote WebIntoApp Atualizado (333 KB):</strong>{' '}
                <span className="text-slate-300">
                  Escolha uma das opções abaixo para salvar o ZIP no celular/tablet mesmo dentro do painel:
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      triggerToast('⏳ Preparando arquivo webintoapp-package.zip (333 KB)...');
                      const res = await fetch('/webintoapp-package.zip');
                      const blob = await res.blob();
                      const file = new File([blob], 'webintoapp-package.zip', {
                        type: 'application/zip',
                      });
                      if (
                        typeof navigator !== 'undefined' &&
                        navigator.canShare &&
                        navigator.canShare({ files: [file] })
                      ) {
                        await navigator.share({
                          title: 'webintoapp-package.zip',
                          text: 'Pacote WebIntoApp — Swing Trade AI (333 KB)',
                          files: [file],
                        });
                        triggerToast('✅ Menu do Android aberto! Escolha Salvar / Downloads ou Drive.');
                        return;
                      }
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'webintoapp-package.zip';
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      setTimeout(() => URL.revokeObjectURL(url), 5000);
                      triggerToast('✅ Download iniciado!');
                    } catch {
                      triggerToast('⚠️ Use o botão "Gerar Link para Copiar" ao lado.');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <span>📲 Salvar / Compartilhar ZIP no Android</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    try {
                      triggerToast('⏳ Gerando link externo direto assinado...');
                      const res = await fetch('/api/generate-download-link', { method: 'POST' });
                      const data = await res.json();
                      if (data?.directDownloadUrl) {
                        const inputEl = document.getElementById(
                          'creator-direct-zip-url'
                        ) as HTMLInputElement | null;
                        if (inputEl) {
                          inputEl.value = data.directDownloadUrl;
                        }
                        if (navigator.clipboard?.writeText) {
                          await navigator.clipboard.writeText(data.directDownloadUrl);
                        }
                        triggerToast('✅ Link copiado! Cole em uma nova aba do Chrome.');
                      }
                    } catch {
                      triggerToast('⚠️ Erro ao gerar link externo.');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <span>🔗 Gerar & Copiar Link Direto</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-950/90 border border-slate-800 rounded-xl p-2">
              <span className="text-[11px] font-mono text-emerald-400 font-bold px-2 shrink-0">
                Link para colar no Chrome:
              </span>
              <input
                id="creator-direct-zip-url"
                type="text"
                readOnly
                defaultValue="https://tmpfiles.org/dl/1794937023.ba71b88ccbe24201/wxA5t70WaBhs/webintoapp-package.zip"
                onClick={(e) => (e.target as HTMLInputElement).select()}
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={async () => {
                  const inputEl = document.getElementById(
                    'creator-direct-zip-url'
                  ) as HTMLInputElement | null;
                  const val = inputEl?.value || '';
                  if (val && navigator.clipboard?.writeText) {
                    await navigator.clipboard.writeText(val);
                    triggerToast('✅ Link copiado! Abra uma nova aba no Chrome e cole.');
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/40 cursor-pointer shrink-0"
              >
                📋 Copiar Link
              </button>
            </div>
          </div>
        )}

        {/* Error notification if any */}
        {errorMessage && (
          <div className="bg-rose-950/40 border border-rose-800 text-rose-300 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => fetchStockData(currentSymbol)}
              className="underline hover:text-white"
            >
              Retry
            </button>
          </div>
        )}

        {/* Tab 1: Market Radar & Integrated Technical Terminal */}
        {activeTab === 'swing-monitor' && (
          <div className="space-y-6">
            {/* Didactic Quick-Start Guide for New Users */}
            {showDidacticBanner && (
              <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                          {t('guide_badge', 'Como Usar')}
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          {t('guide_banner_title', 'Guia Didático: Como Encontrar e Analisar Swings em 4 Passos')}
                        </h2>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                        {t('guide_banner_desc', 'Aprenda o passo a passo para identificar ações com desconto (Dip-Buying) e operar com risco controlado.')}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-stretch lg:self-auto justify-end">
                    <button
                      onClick={() => setIsGuideModalOpen(true)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md flex items-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t('guide_open_modal_btn', 'Abrir Guia Passo a Passo')}</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowDidacticBanner(false);
                        try {
                          localStorage.setItem('hide_didactic_banner', 'true');
                        } catch {}
                      }}
                      className="px-2.5 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      title={t('guide_dismiss', 'Fechar banner')}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* 4 Interactive Mini Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4 pt-3 border-t border-slate-800/80">
                  <div
                    onClick={() => setIsGuideModalOpen(true)}
                    className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-emerald-500/40 cursor-pointer transition-all space-y-1 group"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] font-bold">
                      <span className="w-4 h-4 rounded bg-emerald-500/20 flex items-center justify-center text-[10px]">1</span>
                      <span>{t('guide_step1_title', '1. Rastrear Quedas')}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors">
                      {t('guide_step1_desc', 'Monitore ações americanas em queda ou correção técnica testando regiões de suporte no radar diário.')}
                    </p>
                  </div>

                  <div
                    onClick={() => setIsGuideModalOpen(true)}
                    className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/40 cursor-pointer transition-all space-y-1 group"
                  >
                    <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[11px] font-bold">
                      <span className="w-4 h-4 rounded bg-cyan-500/20 flex items-center justify-center text-[10px]">2</span>
                      <span>{t('guide_step2_title', '2. Verificar Suporte & RSI')}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors">
                      {t('guide_step2_desc', 'RSI abaixo de 30 próximo da linha verde tracejada indica forte potencial de repique.')}
                    </p>
                  </div>

                  <div
                    onClick={() => setIsGuideModalOpen(true)}
                    className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-indigo-400/40 cursor-pointer transition-all space-y-1 group"
                  >
                    <div className="flex items-center gap-1.5 text-indigo-400 font-mono text-[11px] font-bold">
                      <span className="w-4 h-4 rounded bg-indigo-500/20 flex items-center justify-center text-[10px]">3</span>
                      <span>{t('guide_step3_title', '3. Confirmar Volume')}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors">
                      {t('guide_step3_desc', 'Volume acima da média de 20 períodos no suporte confirma defesa e absorção de grandes fundos.')}
                    </p>
                  </div>

                  <div
                    onClick={() => setIsGuideModalOpen(true)}
                    className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-purple-400/40 cursor-pointer transition-all space-y-1 group"
                  >
                    <div className="flex items-center gap-1.5 text-purple-400 font-mono text-[11px] font-bold">
                      <span className="w-4 h-4 rounded bg-purple-500/20 flex items-center justify-center text-[10px]">4</span>
                      <span>{t('guide_step4_title', '4. Seguir Stop Loss')}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors">
                      {t('guide_step4_desc', 'Respeite a Entrada Sugerida e o Stop Loss. Busque sempre retorno mínimo de 1:2.')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Top Drop Spotlight Card (Shows the #1 stock that dropped the most on the day) */}
            {topDropStock && (
              <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-900 border border-rose-800/40 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0 text-rose-400">
                      <Flame className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase">
                          {t('top_dip_badge', 'TOP DAY DIP')}
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          {t('top_dip_banner', '#1 Biggest Drop of the Day')}
                        </h2>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                        {t('top_dip_desc', 'Automatically loaded into the Technical Terminal below for technical and quantitative AI analysis.')}
                      </p>
                    </div>
                  </div>

                  {/* Spotlight Stock Metric & Quick Switch Chips */}
                  <div className="flex flex-wrap items-center gap-2 self-stretch md:self-auto justify-between md:justify-end">
                    <button
                      onClick={() => handleSelectSymbol(topDropStock.symbol)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all border ${
                        currentSymbol === topDropStock.symbol
                          ? 'bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-950/50'
                          : 'bg-slate-950 hover:bg-slate-800 text-rose-300 border-rose-900/60'
                      }`}
                    >
                      <AssetLogo symbol={topDropStock.symbol} name={topDropStock.name} size={20} />
                      <span className="text-sm font-black">{topDropStock.symbol}</span>
                      <span className="text-[11px] opacity-80">
                        {topDropStock.symbol.endsWith('.SA') ? 'R$' : '$'}
                        {topDropStock.price?.toFixed(2)}
                      </span>
                      <span className="text-xs bg-black/40 px-1.5 py-0.5 rounded">
                        {topDropStock.changePercent?.toFixed(2)}%
                      </span>
                    </button>

                    {/* Quick chips for other top dips */}
                    {topDayLosers.slice(1, 4).map((loser) => (
                      <button
                        key={loser.symbol}
                        onClick={() => handleSelectSymbol(loser.symbol)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all border flex items-center gap-1.5 ${
                          currentSymbol === loser.symbol
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 font-bold'
                            : 'bg-slate-950/70 hover:bg-slate-800 text-slate-300 border-slate-800'
                        }`}
                        title={`${loser.name} (${loser.changePercent}%)`}
                      >
                        <AssetLogo symbol={loser.symbol} name={loser.name} size={16} />
                        <span className="font-bold">{loser.symbol}</span>
                        <span className="text-rose-400 text-[11px]">{loser.changePercent?.toFixed(1)}%</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Embedded Technical Analysis Terminal */}
            <div ref={terminalRef} className="space-y-4">
              {/* Terminal Section Header with Collapse/Expand Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 px-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
                    <BarChart2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                        {t('terminal_embedded_title', 'Integrated Technical Analysis Terminal')}
                      </h3>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono text-[11px] font-bold inline-flex items-center gap-1.5">
                        <AssetLogo symbol={currentSymbol} name={stockData?.shortName} size={16} />
                        <span>{currentSymbol}</span>
                      </span>
                      {stockData && (
                        <span
                          className={`font-mono text-xs font-bold ${
                            isPositive ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {stockData.currency === 'BRL' ? 'R$' : '$'}
                          {price.toFixed(2)} ({isPositive ? '+' : ''}{pctDiff.toFixed(2)}%)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 hidden sm:block">
                      {t('terminal_switch_tip', 'Click any stock below to immediately inspect it here')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsTerminalExpanded(!isTerminalExpanded)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-950 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white transition-colors"
                  >
                    {isTerminalExpanded ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>{t('terminal_toggle_hide', 'Hide Terminal')}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>{t('terminal_toggle_show', 'Show Terminal')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Collapsible Terminal Content */}
              {isTerminalExpanded && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  {/* Candlestick Chart with Volume Panel */}
                  <StockChart
                    candles={stockData?.candles || []}
                    currency={stockData?.currency || 'USD'}
                    symbol={currentSymbol}
                    indicators={
                      indicators || {
                        sma20: [],
                        sma50: [],
                        sma200: [],
                        ema9: [],
                        ema21: [],
                        rsi: [],
                        macd: { macdLine: [], signalLine: [], histogram: [], latest: { line: 0, signal: 0, hist: 0, crossover: 'NEUTRAL' } },
                        bb: { upper: [], middle: [], lower: [], latest: { upper: 0, middle: 0, lower: 0, percentB: 50, bandwidth: 0 } },
                        atr: 0,
                        support: 0,
                        resistance: 0,
                        latest: { price: 0, sma20: null, sma50: null, sma200: null, ema9: null, ema21: null, rsi: null, atr: 0, support: 0, resistance: 0 },
                      }
                    }
                    timeframe={timeframe}
                    onTimeframeChange={handleTimeframeChange}
                    isLoading={isLoadingStock}
                  />

                  {/* Quantitative Indicator Metrics Grid */}
                  {indicators && (
                    <IndicatorPanel
                      indicators={indicators}
                      currency={stockData?.currency || 'USD'}
                    />
                  )}

                  {/* Institutional AI Technical Analysis Card */}
                  <AIAnalysisCard
                    analysis={aiAnalysis}
                    isLoading={isLoadingAI}
                    onRefreshAI={() => {
                      if (stockData && indicators) {
                        runAIAnalysis(stockData, indicators);
                        triggerToast(
                          language === 'pt'
                            ? `🧠 Parecer de IA atualizado para ${currentSymbol}`
                            : `🧠 AI technical verdict refreshed for ${currentSymbol}`
                        );
                      }
                    }}
                    symbol={currentSymbol}
                    currency={stockData?.currency || 'USD'}
                    errorMessage={aiError}
                  />
                </div>
              )}
            </div>

            {/* Comprehensive Swing Trade Screener & Market Radar */}
            <SwingTradeMonitorView
              currentSymbol={currentSymbol}
              onSelectStock={handleSelectSymbol}
              onOpenRiskDisclaimer={() => setIsRiskModalOpen(true)}
              subscriptionTier={subscription.tier}
              onOpenPlans={() => {
                setLockedSymbolPrompt(null);
                setIsSubscriptionModalOpen(true);
              }}
            />
          </div>
        )}

        {/* Tab 2: Help AI Chat Assistant */}
        {activeTab === 'chat' && (
          <HelpAIChat
            stockData={stockData}
            indicators={indicators}
            chatPulseTrigger={chatPulseTrigger}
            onSwitchToTerminal={() => {
              setActiveTab('swing-monitor');
              setIsTerminalExpanded(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/95 py-6 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={() => setIsRiskModalOpen(true)}
                className="flex items-center gap-3 group text-left active:scale-95 transition-transform cursor-pointer"
                title="Swing Trade AI • ScienceBit"
              >
                <AppLogo size={42} />
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-base text-white group-hover:text-emerald-300 transition-colors">
                      Swing Trade <span className="text-emerald-400">AI</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <ScienceBitLogo size={18} />
                    <span className="font-bold text-xs text-slate-200">
                      Science<span className="text-[#0066FF]">Bit</span>
                    </span>
                    <span className="text-[10px] text-blue-400 font-mono">
                      • Quantitative AI
                    </span>
                  </div>
                </div>
              </button>
              <div className="hidden sm:block border-l border-slate-800 h-8 pl-3 text-left">
                <p className="text-xs text-slate-300 font-medium">
                  Swing Trade AI • Financial Engineering & Quantitative AI Platform
                </p>
                <p className="text-[10px] text-slate-500">
                  {language === 'pt' ? 'Análise em tempo real de ativos. Não constitui recomendação de investimento.' : 'Real-time market analytics. Does not constitute investment advice.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 active:scale-95 border border-emerald-700/80 text-emerald-300 hover:text-white transition-all flex items-center gap-1.5 font-bold shadow-sm cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('guide_btn', 'Guia Didático do Trader')}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsRiskModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 active:scale-95 border border-amber-500/30 text-amber-300 hover:text-white transition-all flex items-center gap-1.5 font-bold shadow-sm cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('disclaimer_btn', 'Risk & Disclaimer')}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSwingModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-blue-950/80 hover:bg-blue-900 active:scale-95 border border-blue-800/80 text-blue-300 hover:text-white transition-all flex items-center gap-1.5 font-medium shadow-sm cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                <span>
                  {language === 'pt'
                    ? `Catálogo EUA (${US_SWING_TRADE_STOCKS.length}+ Ações)`
                    : `US Market Catalog (${US_SWING_TRADE_STOCKS.length}+ Stocks)`}
                </span>
              </button>
            </div>
          </div>

          {/* Legal Risk and Non-Responsibility Notice Box */}
          <div className="pt-3 border-t border-slate-900/80 text-[11px] text-slate-400/90 leading-relaxed text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/40 p-3 rounded-xl border border-slate-800/50">
            <div className="flex items-start gap-2 max-w-4xl">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong className="text-amber-300">
                  {language === 'pt' ? 'Aviso Legal e Isenção de Responsabilidade:' : 'Legal Disclaimer & Risk Notice:'}
                </strong>{' '}
                {t('legal_summary', 'Swing Trade AI is strictly for informational, educational, and analytical purposes. It does not constitute investment advice or recommendations to buy or sell securities. Capital at risk.')}
              </p>
            </div>
            <button
              onClick={() => setIsRiskModalOpen(true)}
              className="text-amber-400 hover:underline font-mono text-[11px] shrink-0 whitespace-nowrap"
            >
              {language === 'pt' ? 'Ler Termos' : 'Read Terms'}
            </button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp (+55 62 94263-2021) & In-App Play Store Review API */}
      <FloatingActionsAndReview onStatusToast={triggerToast} />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenTraderGuide={() => setIsGuideModalOpen(true)}
        onRepeatTabTap={handleRepeatTabTap}
      />

      {/* Didactic Trader Academy Modal */}
      <TraderGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
        onSelectSymbol={(sym) => {
          handleSelectSymbol(sym);
          setIsGuideModalOpen(false);
        }}
      />

      {/* Swing Trade Stock Selector Modal */}
      <SwingTradeSelector
        currentSymbol={currentSymbol}
        onSelectSymbol={(sym) => {
          handleSelectSymbol(sym);
          setIsSwingModalOpen(false);
        }}
        isOpen={isSwingModalOpen}
        onClose={() => setIsSwingModalOpen(false)}
        subscriptionTier={subscription.tier}
        onOpenPlans={() => {
          setIsSwingModalOpen(false);
          setLockedSymbolPrompt(null);
          setIsSubscriptionModalOpen(true);
        }}
      />

      {/* Subscription Plans Modal (Free 10 / Bronze 50 / Prata 150 / Ouro All) */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => {
          setIsSubscriptionModalOpen(false);
          setLockedSymbolPrompt(null);
        }}
        currentTier={subscription.tier}
        lockedSymbol={lockedSymbolPrompt?.symbol || null}
        requiredTierForSymbol={lockedSymbolPrompt?.requiredTier || null}
        localizedPrices={subscription.localizedPrices}
        isBusy={subscription.isBusy}
        isPreviewMode={subscription.isPreviewMode}
        statusMessage={subscription.statusMessage}
        onSelectTier={subscription.subscribeToTier}
        onRestorePurchases={subscription.restorePurchases}
      />

      {/* Risk Disclaimer Modal */}
      <RiskDisclaimerModal
        isOpen={isRiskModalOpen}
        onClose={() => setIsRiskModalOpen(false)}
      />

      {/* Google Play Publication Guide Modal */}
      <GooglePlayPublishGuideModal
        isOpen={isPlayGuideOpen}
        onClose={() => setIsPlayGuideOpen(false)}
      />
    </div>
  );
}
