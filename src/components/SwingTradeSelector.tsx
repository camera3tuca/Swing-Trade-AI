import React, { useState, useEffect, useCallback } from 'react';
import {
  US_SWING_TRADE_STOCKS,
  USSwingStock,
} from '../data/usSwingTradeStocks';
import { MarketQuote } from '../types/stock';
import {
  Search,
  Check,
  ChevronDown,
  Filter,
  Plus,
  Trash2,
  Bookmark,
  ExternalLink,
  Flame,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  X,
  TrendingDown,
  TrendingUp,
  RefreshCw,
  ArrowDownRight,
  ArrowUpRight,
  Globe,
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
  SECTORS,
  SectorDefinition,
} from '../utils/sectorClassifier';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchMarketQuotesSafe,
  buildDeterministicQuotes,
} from '../utils/marketApiClient';

interface SwingTradeSelectorProps {
  currentSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  isOpen: boolean;
  onClose: () => void;
  subscriptionTier?: SubscriptionTierId;
  onOpenPlans?: () => void;
}

const STORAGE_KEY = 'user_swing_trade_watchlist_us_v2';
const FAVORITES_KEY = 'user_swing_trade_favorites';

export const SwingTradeSelector: React.FC<SwingTradeSelectorProps> = ({
  currentSymbol,
  onSelectSymbol,
  isOpen,
  onClose,
  subscriptionTier = 'free',
  onOpenPlans,
}) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';
  const activePlan = SUBSCRIPTION_PLANS[subscriptionTier];
  const [stocksList, setStocksList] = useState<USSwingStock[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: USSwingStock[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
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

  const [quotesMap, setQuotesMap] = useState<Record<string, MarketQuote>>(() => {
    const initial = buildDeterministicQuotes(US_SWING_TRADE_STOCKS.map((s) => s.symbol));
    const map: Record<string, MarketQuote> = {};
    initial.forEach((q) => {
      map[q.symbol] = q;
    });
    return map;
  });
  const [isLoadingQuotes, setIsLoadingQuotes] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODOS');
  // Default: ordered by drop (maiores quedas no dia)
  const [sortBy, setSortBy] = useState<'drop' | 'gain' | 'alpha' | 'sector'>('drop');

  const [newTickerInput, setNewTickerInput] = useState('');
  const [newTickerName, setNewTickerName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stocksList));
    } catch {}
  }, [stocksList]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  // Fetch quotes when opened
  const fetchQuotes = useCallback(async () => {
    if (!isOpen) return;
    try {
      setIsLoadingQuotes(true);
      const symbols = stocksList.map((s) => s.symbol);
      const quotes = await fetchMarketQuotesSafe(symbols);
      const map: Record<string, MarketQuote> = {};
      (quotes || []).forEach((q: MarketQuote) => {
        map[q.symbol] = q;
      });
      setQuotesMap(map);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingQuotes(false);
    }
  }, [isOpen, stocksList]);

  useEffect(() => {
    if (isOpen) {
      fetchQuotes();
    }
  }, [isOpen, fetchQuotes]);

  const categories = [
    'TODOS',
    'Favoritos',
    'Tech & IA',
    'Semicondutores',
    'Software & Cloud',
    'Fintech & Cripto',
    'Consumo & Varejo',
    'Financeiro',
    'Saúde & Farma',
    'Energia & Nuclear',
    'Indústria & Defesa',
    'Materiais & Imobiliário',
    'ETFs & Índices',
    'ADRs EUA (NYSE/NASDAQ)',
  ];

  const toggleFavorite = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const handleAddNewStock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSym = newTickerInput.trim().toUpperCase();
    if (!cleanSym) return;

    if (stocksList.some((s) => s.symbol === cleanSym)) {
      onSelectSymbol(cleanSym);
      setNewTickerInput('');
      setNewTickerName('');
      setShowAddForm(false);
      return;
    }

    const newStock: USSwingStock = {
      symbol: cleanSym,
      name: newTickerName.trim() || cleanSym,
      sector: 'Personalizado',
      category: 'Tech & IA',
      volatilityRank: 'Média',
    };

    setStocksList((prev) => [newStock, ...prev]);
    setNewTickerInput('');
    setNewTickerName('');
    setShowAddForm(false);
  };

  const handleResetDefaults = () => {
    setStocksList(US_SWING_TRADE_STOCKS);
  };

  const filteredStocks = stocksList
    .map((s) => ({
      ...s,
      resolvedSector: classifyStockSector(s.symbol, s.name, s.category || s.sector),
    }))
    .filter((item) => {
      const matchesSearch =
        search === '' ||
        item.symbol.toLowerCase().includes(search.toLowerCase()) ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sector.toLowerCase().includes(search.toLowerCase()) ||
        item.resolvedSector.name.toLowerCase().includes(search.toLowerCase());

      if (selectedCategory === 'Favoritos') {
        return matchesSearch && favorites.includes(item.symbol);
      }

      const matchesCat =
        selectedCategory === 'TODOS' ||
        item.category === selectedCategory ||
        item.resolvedSector.shortName === selectedCategory;

      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      const qA = quotesMap[a.symbol];
      const qB = quotesMap[b.symbol];
      const changeA = qA ? qA.changePercent : 0;
      const changeB = qB ? qB.changePercent : 0;

      if (sortBy === 'drop') {
        // Maiores quedas primeiro (-8%, -5%, -2%, 0%, +4%)
        return changeA - changeB;
      }
      if (sortBy === 'gain') {
        return changeB - changeA;
      }
      if (sortBy === 'sector') {
        const comp = a.resolvedSector.name.localeCompare(b.resolvedSector.name);
        return comp !== 0 ? comp : changeA - changeB;
      }
      return a.symbol.localeCompare(b.symbol);
    });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              <h3 className="text-lg font-black font-mono tracking-tight text-white flex items-center gap-2">
                {isPt ? 'Catálogo Mercado Americano • Ordenado por Queda' : 'US Market Catalog (NYSE/NASDAQ) • Ranked by Day Drop'}
              </h3>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-300 border border-blue-800/80 flex items-center gap-1.5 font-sans shadow-sm">
                <ScienceBitLogo size={18} />
                <span className="font-semibold">ScienceBit</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1">
              <span>
                {isPt
                  ? `Liberados no plano ${activePlan.namePt}: `
                  : `Unlocked on ${activePlan.nameEn} plan: `}
                <strong className="font-mono tabular-nums text-emerald-300">
                  {getUnlockedAssetCount(subscriptionTier, stocksList.length)} / {stocksList.length}
                </strong>
              </span>
              {subscriptionTier !== 'ouro' && onOpenPlans && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onOpenPlans}
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold underline cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5" />
                    <span>{isPt ? 'Aumentar limite' : 'Upgrade limit'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchQuotes}
              disabled={isLoadingQuotes}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all text-xs flex items-center gap-1 font-mono"
              title={isPt ? 'Atualizar cotações' : 'Refresh Quotes'}
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isLoadingQuotes ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isPt ? 'Adicionar Ativo' : 'Add Equity'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all text-sm font-bold w-8 h-8 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Add Ticker Collapsible Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddNewStock}
            className="p-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center gap-2 animate-in fade-in text-xs"
          >
            <span className="text-slate-400 font-mono font-semibold">Novo Ativo:</span>
            <input
              type="text"
              placeholder="Símbolo (ex: SMCI, ARM, BABA)..."
              value={newTickerInput}
              onChange={(e) => setNewTickerInput(e.target.value)}
              className="bg-slate-900 border border-slate-750 rounded-lg px-2.5 py-1.5 font-mono text-white text-xs w-36 uppercase focus:outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              placeholder="Nome da Empresa (opcional)..."
              value={newTickerName}
              onChange={(e) => setNewTickerName(e.target.value)}
              className="bg-slate-900 border border-slate-750 rounded-lg px-2.5 py-1.5 text-white text-xs flex-1 min-w-[160px] focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs"
            >
              Salvar na Lista
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-2.5 py-1.5 text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
          </form>
        )}

        {/* Search & Sort Controls */}
        <div className="p-3 bg-slate-950/70 border-b border-slate-800/80 space-y-2.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={isPt ? 'Filtrar por ticker (NVDA, TSLA, PBR) ou nome...' : 'Filter by ticker (NVDA, TSLA, AAPL) or name...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            </div>

            {/* Sort Order Selector */}
            <div className="flex items-center gap-1 font-mono text-xs shrink-0">
              <span className="text-[11px] text-slate-500 mr-1">{isPt ? 'Ordem:' : 'Sort:'}</span>
              <button
                onClick={() => setSortBy('drop')}
                className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 ${
                  sortBy === 'drop'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                <span>{isPt ? 'Maior Queda' : 'Top Drop'}</span>
              </button>

              <button
                onClick={() => setSortBy('gain')}
                className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 ${
                  sortBy === 'gain'
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{isPt ? 'Maior Alta' : 'Top Gain'}</span>
              </button>

              <button
                onClick={() => setSortBy('sector')}
                className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 ${
                  sortBy === 'sector'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <span>{isPt ? 'Setor' : 'Sector'}</span>
              </button>

              <button
                onClick={() => setSortBy('alpha')}
                className={`px-2 py-1.5 rounded-lg ${
                  sortBy === 'alpha'
                    ? 'bg-slate-800 text-white font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                A-Z
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => {
              const count =
                cat === 'TODOS'
                  ? stocksList.length
                  : cat === 'Favoritos'
                  ? favorites.length
                  : stocksList.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
                    selectedCategory === cat
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat === 'Favoritos' && <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />}
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                      selectedCategory === cat ? 'bg-slate-950/40 text-slate-900' : 'bg-slate-950 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Stock List Grid */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 divide-y divide-slate-800/60">
          {filteredStocks.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">
              Nenhuma ação encontrada para a busca "{search}".
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {filteredStocks.map((stock, idx) => {
                const isSelected = currentSymbol === stock.symbol;
                const isFav = favorites.includes(stock.symbol);
                const q = quotesMap[stock.symbol];
                const changePct = q ? q.changePercent : 0;
                const isDrop = changePct < 0;
                const unlocked = isSymbolUnlocked(stock.symbol, subscriptionTier);
                const reqTier = getRequiredTierForSymbol(stock.symbol);

                return (
                  <div
                    key={stock.symbol}
                    onClick={() => {
                      onSelectSymbol(stock.symbol);
                      onClose();
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between group ${
                      !unlocked
                        ? 'bg-slate-950/40 hover:bg-slate-900/80 border-slate-800/60 hover:border-amber-500/50 opacity-80'
                        : isSelected
                        ? 'bg-emerald-500/15 border-emerald-500/60 shadow-md shadow-emerald-500/10'
                        : isDrop
                        ? 'bg-slate-950/90 hover:bg-slate-800 border-rose-950/70 hover:border-rose-700/60'
                        : 'bg-slate-950/70 hover:bg-slate-800/80 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[10px] text-slate-500 font-mono">
                          #{idx + 1}
                        </span>
                        <AssetLogo symbol={stock.symbol} name={stock.name} size={22} />
                        <span className="font-black font-mono text-base text-white group-hover:text-emerald-400 transition-colors truncate">
                          {stock.symbol}
                        </span>
                        {!unlocked ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-300 shrink-0">
                            <Lock className="w-3 h-3" />
                            <span>{isPt ? SUBSCRIPTION_PLANS[reqTier].namePt : SUBSCRIPTION_PLANS[reqTier].nameEn}</span>
                          </span>
                        ) : isSelected ? (
                          <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-bold text-[9px] font-mono shrink-0">
                            ATIVO
                          </span>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {/* Day Change Badge */}
                        {q && q.price > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold inline-flex items-center gap-0.5 ${
                              isDrop
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            }`}
                          >
                            {isDrop ? (
                              <ArrowDownRight className="w-3 h-3" />
                            ) : (
                              <ArrowUpRight className="w-3 h-3" />
                            )}
                            {changePct > 0 ? '+' : ''}
                            {changePct.toFixed(2)}%
                          </span>
                        )}

                        <button
                          onClick={(e) => toggleFavorite(stock.symbol, e)}
                          title={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                          className="p-1 rounded text-slate-500 hover:text-amber-400 transition-colors"
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${
                              isFav ? 'fill-amber-400 text-amber-400' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-sans line-clamp-1 my-1">
                      {stock.name}
                    </p>

                    <div className="flex items-center justify-between text-[10px] font-mono pt-1 text-slate-400 border-t border-slate-800/50">
                      <span className="text-white font-bold">
                        {q && q.price > 0
                          ? `${stock.symbol.endsWith('.SA') ? 'R$' : '$'}${q.price.toFixed(2)}`
                          : '---'}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-sans font-medium flex items-center gap-1 border ${stock.resolvedSector.bgBadge} ${stock.resolvedSector.borderBadge} ${stock.resolvedSector.textBadge}`}
                        title={stock.resolvedSector.name}
                      >
                        <span>{stock.resolvedSector.icon}</span>
                        <span className="truncate max-w-[110px]">{stock.resolvedSector.shortName}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <button
              onClick={handleResetDefaults}
              className="text-[11px] text-slate-500 hover:text-slate-300 underline"
            >
              Restaurar Lista Padrão
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span>Dica: clique em qualquer ação para analisar</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold"
            >
              Concluído
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
