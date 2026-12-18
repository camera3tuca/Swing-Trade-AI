import React, { useState, useEffect, useCallback } from 'react';
import {
  US_SWING_TRADE_STOCKS,
  USSwingStock,
} from '../data/usSwingTradeStocks';
import { MarketQuote } from '../types/stock';
import {
  Search,
  Bookmark,
  ExternalLink,
  Plus,
  ArrowRight,
  Sparkles,
  BarChart2,
  TrendingUp,
  TrendingDown,
  SlidersHorizontal,
  Flame,
  Check,
  RefreshCw,
  ArrowDownRight,
  ArrowUpRight,
  Globe,
  Upload,
  FileText,
  ListFilter,
  Layers,
  FolderTree,
  Table as TableIcon,
  ChevronDown,
  ChevronUp,
  PieChart,
  ShieldAlert,
  AlertTriangle,
  Lock,
  Crown,
} from 'lucide-react';
import {
  SubscriptionTierId,
  SUBSCRIPTION_PLANS,
  isSymbolUnlocked,
  getRequiredTierForSymbol,
  getUnlockedAssetCount,
} from '../config/subscriptions';
import { ScienceBitLogo } from './ScienceBitLogo';
import { AssetLogo } from './AssetLogo';
import {
  classifyStockSector,
  groupStocksBySector,
  SECTORS,
  SectorDefinition,
  SectorGroupStats,
} from '../utils/sectorClassifier';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchMarketScreenerSafe,
  fetchMarketQuotesSafe,
  buildDeterministicScreener,
  buildDeterministicQuotes,
} from '../utils/marketApiClient';

interface SwingTradeMonitorViewProps {
  currentSymbol: string;
  onSelectStock: (symbol: string) => void;
  onOpenRiskDisclaimer?: () => void;
  subscriptionTier?: SubscriptionTierId;
  onOpenPlans?: () => void;
}

const STORAGE_KEY = 'user_swing_trade_watchlist_us_v2';
const FAVORITES_KEY = 'user_swing_trade_favorites';

type UniverseMode = 'screener_losers' | 'curated_catalog' | 'screener_gainers' | 'favorites';
type SortOption = 'drop' | 'gain' | 'alpha' | 'sector';

export const SwingTradeMonitorView: React.FC<SwingTradeMonitorViewProps> = ({
  currentSymbol,
  onSelectStock,
  onOpenRiskDisclaimer,
  subscriptionTier = 'free',
  onOpenPlans,
}) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';

  // Mode selection: default to 'screener_losers' for ALL US market day losers!
  const [universeMode, setUniverseMode] = useState<UniverseMode>('screener_losers');
  const [screenerCount, setScreenerCount] = useState<number>(100);

  // View Mode: 'table' (flat ranked table) vs 'grouped_by_sector' (sector cards with metrics)
  const [viewMode, setViewMode] = useState<'table' | 'grouped_by_sector'>('table');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('ALL');
  const [collapsedSectors, setCollapsedSectors] = useState<Record<string, boolean>>({});

  const [curatedList, setCuratedList] = useState<USSwingStock[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: USSwingStock[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Preserve custom US user tickers while automatically loading the entire expanded US NYSE/NASDAQ universe
          const existingMap = new Map(parsed.map((item) => [item.symbol, item]));
          const merged = [...US_SWING_TRADE_STOCKS];
          const defaultSet = new Set(US_SWING_TRADE_STOCKS.map((s) => s.symbol));
          for (const [sym, item] of existingMap.entries()) {
            if (!defaultSet.has(sym) && !sym.endsWith('.SA') && !sym.endsWith('-USD')) {
              merged.unshift(item);
            }
          }
          return merged;
        }
      }
    } catch {}
    return US_SWING_TRADE_STOCKS;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['NVDA', 'TSLA', 'AAPL', 'AMD', 'PLTR', 'COIN', 'SPY', 'QQQ', 'PBR', 'NU'];
  });

  const [screenerStocks, setScreenerStocks] = useState<any[]>(() =>
    buildDeterministicScreener('day_losers', 100)
  );
  const [quotesMap, setQuotesMap] = useState<Record<string, MarketQuote>>(() => {
    const initialQuotes = buildDeterministicQuotes(US_SWING_TRADE_STOCKS.map((s) => s.symbol));
    const map: Record<string, MarketQuote> = {};
    initialQuotes.forEach((q) => {
      map[q.symbol] = q;
    });
    return map;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('drop');

  const [showBatchImportModal, setShowBatchImportModal] = useState(false);
  const [batchText, setBatchText] = useState('');

  const toggleSectorCollapse = (sectorId: string) => {
    setCollapsedSectors((prev) => ({
      ...prev,
      [sectorId]: !prev[sectorId],
    }));
  };

  const expandAllSectors = () => setCollapsedSectors({});
  const collapseAllSectors = () => {
    const all: Record<string, boolean> = {};
    SECTORS.forEach((s) => {
      all[s.id] = true;
    });
    setCollapsedSectors(all);
  };

  // Sync watchlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(curatedList));
    } catch {}
  }, [curatedList]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  // Fetch Screener Data (covers the ENTIRE US market, up to 100-250 stocks)
  const fetchScreener = useCallback(async (scrId: string, count: number) => {
    try {
      setIsLoading(true);
      const stocks = await fetchMarketScreenerSafe(scrId, count);
      setScreenerStocks(stocks || []);
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch {
      setScreenerStocks(buildDeterministicScreener(scrId, count));
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch quotes for Curated Catalog
  const fetchCuratedQuotes = useCallback(async () => {
    try {
      setIsLoading(true);
      const symbols = curatedList.map((s) => s.symbol);
      const quotes = await fetchMarketQuotesSafe(symbols);
      const map: Record<string, MarketQuote> = {};
      (quotes || []).forEach((q: MarketQuote) => {
        map[q.symbol] = q;
      });
      setQuotesMap(map);
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch {
      const fallback = buildDeterministicQuotes(curatedList.map((s) => s.symbol));
      const map: Record<string, MarketQuote> = {};
      fallback.forEach((q) => {
        map[q.symbol] = q;
      });
      setQuotesMap(map);
    } finally {
      setIsLoading(false);
    }
  }, [curatedList]);

  // Load data based on active mode
  useEffect(() => {
    if (universeMode === 'screener_losers') {
      fetchScreener('day_losers', screenerCount);
    } else if (universeMode === 'screener_gainers') {
      fetchScreener('day_gainers', screenerCount);
    } else {
      fetchCuratedQuotes();
    }
  }, [universeMode, screenerCount, fetchScreener, fetchCuratedQuotes]);

  const toggleFavorite = (symbol: string) => {
    setFavorites((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  // Handle batch import (e.g. paste list of tickers from GitHub repo)
  const handleBatchImport = () => {
    if (!batchText.trim()) return;
    const tokens = batchText
      .split(/[\s,;\n]+/)
      .map((t) => t.trim().toUpperCase())
      .filter((t) => t.length >= 1 && t.length <= 10 && !t.startsWith('#'));

    const uniqueTokens = Array.from(new Set(tokens));
    if (uniqueTokens.length === 0) return;

    const newEntries: USSwingStock[] = uniqueTokens.map((sym) => {
      const existing = curatedList.find((s) => s.symbol === sym);
      if (existing) return existing;
      return {
        symbol: sym,
        name: sym,
        sector: 'Importado',
        category: 'Tech & IA',
        volatilityRank: 'Média',
      };
    });

    const merged = [...newEntries, ...curatedList.filter((s) => !uniqueTokens.includes(s.symbol))];
    setCuratedList(merged);
    setUniverseMode('curated_catalog');
    setShowBatchImportModal(false);
    setBatchText('');
  };

  // Combine & Normalise Active Stock List with full Sector Classification
  const activeStockItems = React.useMemo(() => {
    if (universeMode === 'screener_losers' || universeMode === 'screener_gainers') {
      return screenerStocks.map((s) => {
        const resolvedSector = classifyStockSector(s.symbol, s.name, s.sector || s.category);
        return {
          symbol: s.symbol,
          name: s.name,
          sector: resolvedSector.shortName,
          category: resolvedSector.name,
          resolvedSector,
          price: s.price,
          previousClose: s.previousClose,
          change: s.change,
          changePercent: s.changePercent,
          volume: s.volume,
          volatilityRank: s.volatilityRank,
        };
      });
    } else {
      // Curated list or Favorites
      const list = universeMode === 'favorites' ? curatedList.filter((s) => favorites.includes(s.symbol)) : curatedList;
      return list.map((s) => {
        const q = quotesMap[s.symbol];
        const resolvedSector = classifyStockSector(s.symbol, s.name, s.category || s.sector);
        return {
          symbol: s.symbol,
          name: s.name,
          sector: resolvedSector.shortName,
          category: s.category,
          resolvedSector,
          price: q?.price || 0,
          previousClose: q?.previousClose || 0,
          change: q?.change || 0,
          changePercent: q?.changePercent || 0,
          volume: q?.volume || 0,
          volatilityRank: s.volatilityRank,
        };
      });
    }
  }, [universeMode, screenerStocks, curatedList, favorites, quotesMap]);

  // Sector Stats calculated across the current active universe (for Thermometer / Heatmap)
  const sectorGroupStats = React.useMemo(() => {
    return groupStocksBySector(activeStockItems);
  }, [activeStockItems]);

  // Filter and sort items
  const displayItems = React.useMemo(() => {
    return activeStockItems
      .filter((item) => {
        const matchesSearch =
          search === '' ||
          item.symbol.toLowerCase().includes(search.toLowerCase()) ||
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.sector.toLowerCase().includes(search.toLowerCase()) ||
          item.resolvedSector.name.toLowerCase().includes(search.toLowerCase());

        const matchesSector =
          selectedSectorId === 'ALL' || item.resolvedSector.id === selectedSectorId;

        return matchesSearch && matchesSector;
      })
      .sort((a, b) => {
        if (sortBy === 'drop') {
          // MAIOR QUEDA NO DIA: valores mais negativos primeiro (-15%, -10%, -5%, 0%, +4%)
          return a.changePercent - b.changePercent;
        }
        if (sortBy === 'gain') {
          return b.changePercent - a.changePercent;
        }
        if (sortBy === 'alpha') {
          return a.symbol.localeCompare(b.symbol);
        }
        if (sortBy === 'sector') {
          const comp = a.resolvedSector.name.localeCompare(b.resolvedSector.name);
          return comp !== 0 ? comp : a.changePercent - b.changePercent;
        }
        return 0;
      });
  }, [activeStockItems, search, selectedSectorId, sortBy]);

  // Grouped items by sector for the Grouped view (filtered)
  const groupedDisplayItems = React.useMemo(() => {
    return groupStocksBySector(displayItems);
  }, [displayItems]);

  // Top 3 biggest losers
  const top3Losers = [...displayItems]
    .filter((i) => i.changePercent < 0)
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/20 to-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold font-mono flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4" />
                {isPt ? 'Monitor EUA • Todas Ações Ordenadas por Queda' : 'US Market Radar • Equities Ranked by Daily Performance'}
              </span>
              <button
                type="button"
                onClick={onOpenRiskDisclaimer}
                className="px-3 py-1 rounded-full bg-blue-950/80 hover:bg-blue-900/90 active:scale-95 text-blue-200 text-xs font-sans border border-blue-800/80 flex items-center gap-2 transition-all shadow-sm cursor-pointer"
                title="ScienceBit • Swing Trade AI"
              >
                <ScienceBitLogo size={18} />
                <span className="font-semibold">ScienceBit • Quantitative AI</span>
              </button>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              {isPt
                ? 'Todas as Ações do Mercado Americano Ordenadas pela Queda no Dia'
                : 'All US Equities Ranked by Daily Market Performance'}
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {isPt
                ? 'Você pode alternar entre o Screener de Todo o Mercado Americano ao Vivo (100 a 250 ações com maiores perdas na NYSE/NASDAQ), o Catálogo Completo S&P 500 / Nasdaq ou colar sua própria lista em lote.'
                : 'Monitor real-time market data across American exchanges (NYSE / NASDAQ). Filter for oversold dips, volume anomalies, or browse the complete S&P 500 and Nasdaq universe.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => {
                if (universeMode.startsWith('screener')) {
                  fetchScreener(universeMode === 'screener_losers' ? 'day_losers' : 'day_gainers', screenerCount);
                } else {
                  fetchCuratedQuotes();
                }
              }}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-slate-700 transition-all disabled:opacity-50"
              title="Refresh quotes"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{lastUpdated ? `${lastUpdated}` : (isPt ? 'Atualizar' : 'Refresh')}</span>
            </button>

            <button
              onClick={() => setShowBatchImportModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md font-mono"
            >
              <Upload className="w-4 h-4" />
              <span>{isPt ? 'Importar Tickers' : 'Paste Custom Tickers'}</span>
            </button>
          </div>
        </div>

        {/* Top 3 Drops Highlight */}
        {top3Losers.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-800/80">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              <span>{isPt ? 'Destaques: As 3 Maiores Quedas no Pregão Atual:' : 'Spotlight: Top 3 Dips in Today\'s Trading Session:'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {top3Losers.map((item) => (
                <div
                  key={item.symbol}
                  onClick={() => onSelectStock(item.symbol)}
                  className="bg-slate-950/80 hover:bg-slate-800 border border-rose-900/40 hover:border-rose-500/50 p-3 rounded-xl cursor-pointer transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AssetLogo symbol={item.symbol} name={item.name} size={28} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black font-mono text-base text-white group-hover:text-rose-400 transition-colors">
                          {item.symbol}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[115px]">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-slate-300 mt-0.5">
                        {item.symbol.endsWith('.SA') ? 'R$' : '$'}
                        {item.price > 0 ? item.price.toFixed(2) : '---'}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 inline-flex items-center gap-0.5">
                      <ArrowDownRight className="w-3.5 h-3.5" />
                      {item.changePercent.toFixed(2)}%
                    </span>
                    <span className="block text-[10px] text-slate-500 mt-0.5 font-mono">
                      {isPt ? 'Inspecionar' : 'Inspect'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Universe Mode Switcher Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3.5 shadow-lg">
        {/* Subscription Asset Allowance Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-300">
            <Crown className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {isPt ? 'Plano atual:' : 'Current plan:'}{' '}
              <strong className="text-white">
                {isPt ? SUBSCRIPTION_PLANS[subscriptionTier].namePt : SUBSCRIPTION_PLANS[subscriptionTier].nameEn}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-emerald-300 font-semibold">
              {getUnlockedAssetCount(subscriptionTier, curatedList.length)} / {curatedList.length}{' '}
              {isPt ? 'ativos liberados para análise' : 'assets unlocked for analysis'}
            </span>
          </div>

          {onOpenPlans && (
            <button
              type="button"
              onClick={onOpenPlans}
              className="px-3 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {subscriptionTier === 'ouro'
                ? isPt
                  ? 'Gerenciar Plano Ouro'
                  : 'Manage Gold Plan'
                : isPt
                ? 'Ver Planos (Bronze · Prata · Ouro)'
                : 'View Plans (Bronze · Silver · Gold)'}
            </button>
          )}
        </div>

        {/* Top Universe Selector Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-mono text-slate-400 uppercase font-bold mr-1">
              {isPt ? 'Universo:' : 'Universe:'}
            </span>

            <button
              onClick={() => setUniverseMode('screener_losers')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                universeMode === 'screener_losers'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isPt ? 'Screener Geral EUA (Top Quedas)' : 'US Live Screener (Top Dips)'}</span>
              <span className="px-1.5 py-0.2 rounded bg-black/40 text-[10px]">
                {screenerCount} {isPt ? 'Ações' : 'Stocks'}
              </span>
            </button>

            <button
              onClick={() => setUniverseMode('curated_catalog')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                universeMode === 'curated_catalog'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isPt ? 'Catálogo Completo EUA (NYSE / NASDAQ)' : 'Full US Catalog (NYSE / NASDAQ)'}</span>
              <span className="px-1.5 py-0.2 rounded bg-black/40 text-[10px]">
                {curatedList.length} {isPt ? 'Ações' : 'Stocks'}
              </span>
            </button>

            <button
              onClick={() => setUniverseMode('favorites')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                universeMode === 'favorites'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{isPt ? 'Meus Favoritos' : 'My Watchlist'} ({favorites.length})</span>
            </button>

            <button
              onClick={() => setUniverseMode('screener_gainers')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                universeMode === 'screener_gainers'
                  ? 'bg-teal-500 text-slate-950 shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{isPt ? 'Maiores Altas EUA' : 'Top Gainers'}</span>
            </button>
          </div>

          {/* Screener count selector (100 or 250) */}
          {universeMode.startsWith('screener') && (
            <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
              <span>{t('screener_quantity', isPt ? 'Quantidade:' : 'Quantity:')}</span>
              <button
                onClick={() => setScreenerCount(100)}
                className={`px-2 py-0.5 rounded ${
                  screenerCount === 100
                    ? 'bg-slate-700 text-white font-bold'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                100
              </button>
              <button
                onClick={() => setScreenerCount(250)}
                className={`px-2 py-0.5 rounded ${
                  screenerCount === 250
                    ? 'bg-slate-700 text-white font-bold'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                250 {t('stocks_word', isPt ? 'Ações' : 'Stocks')}
              </button>
            </div>
          )}
        </div>

        {/* Search, View Mode Switcher, and Sort Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder={isPt ? 'Filtrar por ticker (NVDA, TSLA), empresa ou setor...' : 'Filter by ticker (NVDA, TSLA, AAPL), company or sector...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            </div>

            {/* View Mode Switcher: Tabela vs Agrupado por Setor */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'table'
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title={isPt ? 'Visualização em tabela ranqueada' : 'Ranked table view'}
              >
                <TableIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isPt ? 'Tabela' : 'Table'}</span>
              </button>

              <button
                onClick={() => setViewMode('grouped_by_sector')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'grouped_by_sector'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
                title={isPt ? 'Classificar e agrupar ativos por setor' : 'Group stocks by sector'}
              >
                <FolderTree className="w-3.5 h-3.5 text-blue-200" />
                <span>{isPt ? 'Agrupado por Setor' : 'By Sector'}</span>
              </button>
            </div>
          </div>

          {/* Sort options */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            <span className="text-[11px] font-mono text-slate-500 uppercase mr-1 flex items-center gap-1 shrink-0">
              <SlidersHorizontal className="w-3 h-3" />
              {isPt ? 'Ordenar por:' : 'Sort by:'}
            </span>

            <button
              onClick={() => setSortBy('drop')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1 shrink-0 ${
                sortBy === 'drop'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5" />
              <span>{isPt ? 'Maior Queda (Top Losers)' : 'Largest Drop (Top Losers)'}</span>
            </button>

            <button
              onClick={() => setSortBy('gain')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1 shrink-0 ${
                sortBy === 'gain'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{isPt ? 'Maior Alta' : 'Largest Gain'}</span>
            </button>

            <button
              onClick={() => setSortBy('sector')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1 shrink-0 ${
                sortBy === 'sector'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>{isPt ? 'Setor (A-Z)' : 'Sector (A-Z)'}</span>
            </button>

            <button
              onClick={() => setSortBy('alpha')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all shrink-0 ${
                sortBy === 'alpha'
                  ? 'bg-slate-700 text-white font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              A-Z
            </button>
          </div>
        </div>

        {/* Sector Thermometer & Filter Bar (Active across ALL universes) */}
        <div className="pt-2 border-t border-slate-800/70 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1.5">
                <PieChart className="w-3.5 h-3.5 text-blue-400" />
                {isPt ? 'Termômetro Setorial & Classificação por Setor:' : 'Sector Thermometer & Industry Heatmap:'}
              </span>
              {selectedSectorId !== 'ALL' && (
                <button
                  onClick={() => setSelectedSectorId('ALL')}
                  className="text-[10px] font-mono text-amber-400 hover:underline"
                >
                  {isPt ? `Limpar Filtro (${displayItems.length} ativos)` : `Clear Filter (${displayItems.length} stocks)`}
                </button>
              )}
            </div>

            {viewMode === 'grouped_by_sector' && (
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                <button
                  onClick={expandAllSectors}
                  className="hover:text-white transition-colors"
                >
                  {isPt ? 'Expandir Todos' : 'Expand All'}
                </button>
                <span>•</span>
                <button
                  onClick={collapseAllSectors}
                  className="hover:text-white transition-colors"
                >
                  {isPt ? 'Recolher Todos' : 'Collapse All'}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {/* Todos os Setores */}
            <button
              onClick={() => setSelectedSectorId('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                selectedSectorId === 'ALL'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <span>🌐</span>
              <span>{isPt ? 'Todos os Setores' : 'All Sectors'}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/40 font-mono">
                {activeStockItems.length}
              </span>
            </button>

            {/* Individual Sector Chips with Live Average Change */}
            {sectorGroupStats.map((group) => {
              const isSelected = selectedSectorId === group.sector.id;
              const isAvgDrop = group.avgChangePercent < 0;

              return (
                <button
                  key={group.sector.id}
                  onClick={() =>
                    setSelectedSectorId(isSelected ? 'ALL' : group.sector.id)
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 border ${
                    isSelected
                      ? 'bg-slate-800 border-blue-500 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
                  }`}
                  title={`${group.sector.name} - ${group.stocks.length} ações. Variação média: ${group.avgChangePercent}%`}
                >
                  <span>{group.sector.icon}</span>
                  <span>{group.sector.shortName}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 font-mono">
                    {group.stocks.length}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                      isAvgDrop
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {isAvgDrop ? '↓' : '↑'}
                    {group.avgChangePercent > 0 ? '+' : ''}
                    {group.avgChangePercent.toFixed(1)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content: Table View OR Grouped by Sector View */}
      {viewMode === 'grouped_by_sector' ? (
        /* Grouped by Sector View */
        <div className="space-y-4">
          {isLoading && displayItems.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-xs shadow-xl">
              <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-emerald-400" />
              <span>{isPt ? 'Carregando e classificando ativos por setor...' : 'Loading and classifying equities by sector...'}</span>
            </div>
          ) : groupedDisplayItems.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 text-sm shadow-xl">
              {t('no_stocks_found', 'No equities matched the selected filters.')}
            </div>
          ) : (
            groupedDisplayItems.map((group) => {
              const isCollapsed = !!collapsedSectors[group.sector.id];
              const isAvgDrop = group.avgChangePercent < 0;

              return (
                <div
                  key={group.sector.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-all"
                >
                  {/* Sector Header Accordion Bar */}
                  <div
                    onClick={() => toggleSectorCollapse(group.sector.id)}
                    className="p-4 bg-slate-950/90 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-850 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg bg-slate-900 border border-slate-750 shadow-inner">
                        {group.sector.icon}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-white tracking-tight">
                            {group.sector.name}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${group.sector.bgBadge} ${group.sector.borderBadge} ${group.sector.textBadge}`}
                          >
                            {group.sector.shortName}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {group.sector.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {/* Metric Badge: Average change in the sector */}
                      <div className="text-right">
                        <div className="text-[10px] text-slate-400 font-mono">
                          {t('sector_avg', isPt ? 'Média do Setor' : 'Sector Avg')}
                        </div>
                        <div
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded inline-flex items-center gap-1 ${
                            isAvgDrop
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          }`}
                        >
                          {isAvgDrop ? (
                            <ArrowDownRight className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          )}
                          {group.avgChangePercent > 0 ? '+' : ''}
                          {group.avgChangePercent.toFixed(2)}%
                        </div>
                      </div>

                      {/* Stock count Breakdown */}
                      <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300 text-center">
                        <span className="font-bold text-white">{group.stocks.length}</span> {isPt ? 'ativos' : 'stocks'}
                        <div className="text-[9px] text-slate-400">
                          {group.dropCount} 🔻 | {group.gainCount} 🔺
                        </div>
                      </div>

                      <button
                        className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
                        title={isCollapsed ? (isPt ? 'Expandir' : 'Expand') : (isPt ? 'Recolher' : 'Collapse')}
                      >
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Sector Stocks Table */}
                  {!isCollapsed && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-950/50 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                            <th className="py-2.5 px-3.5 w-10 text-center">{t('th_fav', 'Fav')}</th>
                            <th className="py-2.5 px-3.5">{isPt ? 'Ticker & Empresa' : 'Ticker & Company'}</th>
                            <th className="py-2.5 px-3.5 text-right">{t('th_price', 'Price (USD)')}</th>
                            <th className="py-2.5 px-3.5 text-right font-bold text-rose-400">
                              {t('th_change', 'Daily Change (%)')}
                            </th>
                            <th className="py-2.5 px-3.5 text-center hidden md:table-cell">{t('th_setup', 'Setup')}</th>
                            <th className="py-2.5 px-3.5 text-right">{isPt ? 'Análise IA' : 'AI Analysis'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-sans">
                          {group.stocks.map((stock, sIdx) => {
                            const isSelected = currentSymbol === stock.symbol;
                            const isFav = favorites.includes(stock.symbol);
                            const isDrop = stock.changePercent < 0;

                            return (
                              <tr
                                key={`${stock.symbol}-${sIdx}`}
                                className={`hover:bg-slate-800/60 transition-colors ${
                                  isSelected ? 'bg-emerald-500/10' : ''
                                }`}
                              >
                                <td className="py-2.5 px-3.5 text-center">
                                  <button
                                    onClick={() => toggleFavorite(stock.symbol)}
                                    className="text-slate-500 hover:text-amber-400 transition-colors p-1"
                                    title={isFav ? 'Remover dos favoritos' : 'Favoritar'}
                                  >
                                    <Bookmark
                                      className={`w-3.5 h-3.5 ${
                                        isFav ? 'fill-amber-400 text-amber-400' : ''
                                      }`}
                                    />
                                  </button>
                                </td>

                                <td className="py-2.5 px-3.5">
                                  <div className="flex items-center gap-2">
                                    <AssetLogo symbol={stock.symbol} name={stock.name} size={22} />
                                    <span
                                      className="font-mono font-bold text-sm text-white hover:text-emerald-400 transition-colors cursor-pointer"
                                      onClick={() => onSelectStock(stock.symbol)}
                                    >
                                      {stock.symbol}
                                    </span>
                                    <span className="text-slate-300 text-xs font-medium truncate max-w-[180px]">
                                      {stock.name}
                                    </span>
                                    {isSelected && (
                                      <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-bold text-[9px]">
                                        ATIVO
                                      </span>
                                    )}
                                  </div>
                                </td>

                                <td className="py-2.5 px-3.5 text-right font-mono font-bold text-xs text-white">
                                  {stock.price > 0
                                    ? `${stock.symbol.endsWith('.SA') ? 'R$' : '$'}${stock.price.toFixed(2)}`
                                    : '---'}
                                </td>

                                <td className="py-2.5 px-3.5 text-right font-mono">
                                  <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-black ${
                                      isDrop
                                        ? stock.changePercent <= -4
                                          ? 'bg-rose-500/25 text-rose-300 border border-rose-500/60'
                                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                                        : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    }`}
                                  >
                                    {isDrop ? (
                                      <ArrowDownRight className="w-3 h-3" />
                                    ) : (
                                      <ArrowUpRight className="w-3 h-3" />
                                    )}
                                    {stock.changePercent > 0 ? '+' : ''}
                                    {stock.changePercent.toFixed(2)}%
                                  </span>
                                </td>

                                <td className="py-2.5 px-3.5 text-center hidden md:table-cell font-mono">
                                  {isDrop && stock.changePercent <= -4 ? (
                                    <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px] font-bold">
                                      {t('badge_severe_drop', isPt ? 'Queda Forte' : 'Strong Drop')}
                                    </span>
                                  ) : isDrop ? (
                                    <span className="px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-800/80 text-[10px]">
                                      {t('badge_pullback', isPt ? 'Correção' : 'Pullback')}
                                    </span>
                                  ) : (
                                    <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/80 text-[10px]">
                                      {t('badge_advancing', isPt ? 'Em Alta' : 'Advancing')}
                                    </span>
                                  )}
                                </td>

                                <td className="py-2.5 px-3.5 text-right">
                                  {isSymbolUnlocked(stock.symbol, subscriptionTier) ? (
                                    <button
                                      onClick={() => onSelectStock(stock.symbol)}
                                      className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all inline-flex items-center gap-1.5 ${
                                        isSelected
                                          ? 'bg-emerald-500 text-slate-950 font-bold'
                                          : 'bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 border border-slate-700'
                                      }`}
                                    >
                                      <BarChart2 className="w-3.5 h-3.5" />
                                      <span>{isSelected ? (isPt ? 'Em Análise' : 'Inspecting') : (isPt ? 'Analisar' : 'Inspect')}</span>
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => onSelectStock(stock.symbol)}
                                      className="px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-colors inline-flex items-center gap-1.5 bg-slate-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                                    >
                                      <Lock className="w-3 h-3" />
                                      <span>
                                        {isPt
                                          ? SUBSCRIPTION_PLANS[getRequiredTierForSymbol(stock.symbol)].namePt
                                          : SUBSCRIPTION_PLANS[getRequiredTierForSymbol(stock.symbol)].nameEn}
                                      </span>
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Traditional Full Table View with Sector Badge Column */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950/90 border-b border-slate-800 text-slate-400 font-mono uppercase text-[11px]">
                  <th className="py-3 px-3.5 w-10 text-center">{t('th_fav', 'Fav')}</th>
                  <th className="py-3 px-3.5">{t('th_rank_symbol', 'Rank & Symbol')}</th>
                  <th className="py-3 px-3.5">{t('th_company', 'Company')}</th>
                  <th className="py-3 px-3.5">{t('th_sector', 'Sector')}</th>
                  <th className="py-3 px-3.5 text-right">{t('th_price', 'Price (USD)')}</th>
                  <th className="py-3 px-3.5 text-right font-bold text-rose-400">
                    {t('th_change', 'Daily Change (%)')}
                  </th>
                  <th className="py-3 px-3.5 text-center hidden md:table-cell">{t('th_setup', 'Setup')}</th>
                  <th className="py-3 px-3.5 text-right">{isPt ? 'Análise IA' : 'AI Analysis'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-sans">
                {isLoading && displayItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                      <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-emerald-400" />
                      <span>{t('loading_market_data', 'Loading live US market data...')}</span>
                    </td>
                  </tr>
                ) : displayItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-500 text-sm">
                      {t('no_stocks_found', 'No equities matched the selected filters.')}
                    </td>
                  </tr>
                ) : (
                  displayItems.map((stock, index) => {
                    const isSelected = currentSymbol === stock.symbol;
                    const isFav = favorites.includes(stock.symbol);
                    const isDrop = stock.changePercent < 0;

                    return (
                      <tr
                        key={`${stock.symbol}-${index}`}
                        className={`hover:bg-slate-800/60 transition-colors ${
                          isSelected ? 'bg-emerald-500/10' : ''
                        }`}
                      >
                        {/* Favorite Bookmark */}
                        <td className="py-3 px-3.5 text-center">
                          <button
                            onClick={() => toggleFavorite(stock.symbol)}
                            className="text-slate-500 hover:text-amber-400 transition-colors p-1"
                            title={isFav ? 'Remover dos favoritos' : 'Favoritar'}
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${
                                isFav ? 'fill-amber-400 text-amber-400' : ''
                              }`}
                            />
                          </button>
                        </td>

                        {/* Rank & Symbol */}
                        <td className="py-3 px-3.5 font-mono font-bold text-sm text-white">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-slate-500 w-6 text-right font-mono">
                              #{index + 1}
                            </span>
                            <AssetLogo symbol={stock.symbol} name={stock.name} size={22} />
                            <span
                              className="hover:text-emerald-400 transition-colors cursor-pointer text-base"
                              onClick={() => onSelectStock(stock.symbol)}
                            >
                              {stock.symbol}
                            </span>
                            {isSelected && (
                              <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-bold text-[9px]">
                                {isPt ? 'ATIVO' : 'ACTIVE'}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Name */}
                        <td className="py-3 px-3.5 text-slate-200 font-medium max-w-[200px] truncate">
                          {stock.name}
                        </td>

                        {/* Sector Badge with interactive filter */}
                        <td className="py-3 px-3.5">
                          <button
                            onClick={() =>
                              setSelectedSectorId(
                                selectedSectorId === stock.resolvedSector.id
                                  ? 'ALL'
                                  : stock.resolvedSector.id
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-sans font-medium transition-all border ${stock.resolvedSector.bgBadge} ${stock.resolvedSector.borderBadge} ${stock.resolvedSector.textBadge} hover:opacity-80`}
                            title={isPt ? `Filtrar apenas ${stock.resolvedSector.name}` : `Filter only ${stock.resolvedSector.name}`}
                          >
                            <span>{stock.resolvedSector.icon}</span>
                            <span className="truncate max-w-[130px]">
                              {stock.resolvedSector.shortName}
                            </span>
                          </button>
                        </td>

                        {/* Current Price */}
                        <td className="py-3 px-3.5 text-right font-mono font-bold text-sm text-white">
                          {stock.price > 0
                            ? `${stock.symbol.endsWith('.SA') ? 'R$' : '$'}${stock.price.toFixed(2)}`
                            : '---'}
                        </td>

                        {/* Change in the day */}
                        <td className="py-3 px-3.5 text-right font-mono">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-black ${
                              isDrop
                                ? stock.changePercent <= -4
                                  ? 'bg-rose-500/25 text-rose-300 border border-rose-500/60'
                                  : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            }`}
                          >
                            {isDrop ? (
                              <ArrowDownRight className="w-3.5 h-3.5" />
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            )}
                            {stock.changePercent > 0 ? '+' : ''}
                            {stock.changePercent.toFixed(2)}%
                          </span>
                        </td>

                        {/* Setup badge */}
                        <td className="py-3 px-3.5 text-center hidden md:table-cell font-mono">
                          {isDrop && stock.changePercent <= -4 ? (
                            <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px] font-bold">
                              {t('badge_severe_drop', isPt ? 'Queda Forte' : 'Strong Drop')}
                            </span>
                          ) : isDrop ? (
                            <span className="px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-800/80 text-[10px]">
                              {t('badge_pullback', isPt ? 'Correção' : 'Pullback')}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/80 text-[10px]">
                              {t('badge_advancing', isPt ? 'Em Alta' : 'Advancing')}
                            </span>
                          )}
                        </td>

                        {/* Select action */}
                        <td className="py-3 px-3.5 text-right">
                          {isSymbolUnlocked(stock.symbol, subscriptionTier) ? (
                            <button
                              onClick={() => onSelectStock(stock.symbol)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all inline-flex items-center gap-1.5 ${
                                isSelected
                                  ? 'bg-emerald-500 text-slate-950 font-bold'
                                  : 'bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 border border-slate-700'
                              }`}
                            >
                              <BarChart2 className="w-3.5 h-3.5" />
                              <span>{isSelected ? (isPt ? 'Em Análise' : 'Inspecting') : (isPt ? 'Analisar' : 'Inspect')}</span>
                              {!isSelected && <ArrowRight className="w-3 h-3" />}
                            </button>
                          ) : (
                            <button
                              onClick={() => onSelectStock(stock.symbol)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors inline-flex items-center gap-1.5 bg-slate-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              <span>
                                {isPt
                                  ? SUBSCRIPTION_PLANS[getRequiredTierForSymbol(stock.symbol)].namePt
                                  : SUBSCRIPTION_PLANS[getRequiredTierForSymbol(stock.symbol)].nameEn}
                              </span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Batch Import Modal */}
      {showBatchImportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-750 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                <Upload className="w-4 h-4 text-indigo-400" />
                {t('batch_title', 'Import Custom Tickers in Batch')}
              </h3>
              <button
                onClick={() => setShowBatchImportModal(false)}
                className="text-slate-400 hover:text-white font-bold p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {t('batch_desc', 'Paste your stock tickers below (separated by comma, space or newlines). The monitor will load and rank them immediately:')}
            </p>

            <textarea
              rows={6}
              value={batchText}
              onChange={(e) => setBatchText(e.target.value)}
              placeholder="Exemplo: NVDA, TSLA, AAPL, MSFT, AMD, PLTR, SMCI, COIN, MSTR, GOOGL, META, AMZN, BABA, UBER, PBR, VALE, NU, LLY, NVO, XOM, CVX..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-white focus:outline-none focus:border-indigo-500"
            />

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setBatchText(
                    'NVDA, AAPL, MSFT, AMZN, GOOGL, META, TSLA, PLTR, AMD, AVGO, TSM, INTC, QCOM, MU, ASML, ARM, SMCI, MRVL, CRM, NOW, PANW, CRWD, SNOW, DDOG, NET, ADBE, ORCL, COIN, MSTR, SQ, PYPL, SOFI, HOOD, MARA, RIOT, NFLX, DIS, UBER, ABNB, NKE, SBUX, COST, WMT, JPM, BAC, GS, MS, V, MA, LLY, NVO, UNH, JNJ, XOM, CVX, OXY, CCJ, CAT, BA, GE, SPY, QQQ, IWM, SMH, SOXL, TQQQ, PBR, VALE, NU, MELI, BABA, PDD, RIVN, RKLB, APP, DELL, VST, CEG, OKLO'
                  );
                }}
                className="text-xs font-mono text-indigo-400 hover:underline"
              >
                {t('batch_sample_btn', 'Paste Sample (70+ Popular Stocks)')}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowBatchImportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  {t('batch_cancel', 'Cancel')}
                </button>
                <button
                  onClick={handleBatchImport}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md font-mono"
                >
                  {t('batch_submit', 'Import & Monitor All')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
