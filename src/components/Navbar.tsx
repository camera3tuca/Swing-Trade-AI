import React, { useState } from 'react';
import {
  TrendingUp,
  Search,
  Github,
  Brain,
  Layers,
  MessageSquare,
  BarChart2,
  RefreshCw,
  ExternalLink,
  Globe,
  Radio,
  Play,
  Sparkles,
  BookOpen,
  Crown,
  Lock,
} from 'lucide-react';
import { AppLogo } from './AppLogo';
import { ScienceBitLogo } from './ScienceBitLogo';
import { AssetLogo } from './AssetLogo';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { searchSymbolsSafe } from '../utils/marketApiClient';
import { US_SWING_TRADE_STOCKS } from '../data/usSwingTradeStocks';
import {
  SubscriptionTierId,
  SUBSCRIPTION_PLANS,
  isSymbolUnlocked,
} from '../config/subscriptions';

interface NavbarProps {
  currentSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  activeTab: 'swing-monitor' | 'chat';
  setActiveTab: (tab: 'swing-monitor' | 'chat') => void;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenSwingModal: () => void;
  onOpenPlayGuide?: () => void;
  onOpenTraderGuide?: () => void;
  onOpenPlans?: () => void;
  subscriptionTier?: SubscriptionTierId;
  onRepeatTabTap?: (tab: 'swing-monitor' | 'chat') => void;
}

const PRESET_TICKERS = [
  { symbol: 'NVDA', label: 'NVDA', country: 'US' },
  { symbol: 'AAPL', label: 'AAPL', country: 'US' },
  { symbol: 'MSFT', label: 'MSFT', country: 'US' },
  { symbol: 'AMZN', label: 'AMZN', country: 'US' },
  { symbol: 'GOOGL', label: 'GOOGL', country: 'US' },
  { symbol: 'META', label: 'META', country: 'US' },
  { symbol: 'TSLA', label: 'TSLA', country: 'US' },
  { symbol: 'AMD', label: 'AMD', country: 'US' },
  { symbol: 'AVGO', label: 'AVGO', country: 'US' },
  { symbol: 'PLTR', label: 'PLTR', country: 'US' },
  { symbol: 'NFLX', label: 'NFLX', country: 'US' },
  { symbol: 'COIN', label: 'COIN', country: 'US' },
  { symbol: 'MSTR', label: 'MSTR', country: 'US' },
  { symbol: 'LLY', label: 'LLY', country: 'US' },
  { symbol: 'JPM', label: 'JPM', country: 'US' },
  { symbol: 'SPY', label: 'SPY', country: 'ETF' },
  { symbol: 'QQQ', label: 'QQQ', country: 'ETF' },
  { symbol: 'SMH', label: 'SMH', country: 'ETF' },
  { symbol: 'NU', label: 'NU', country: 'NYSE' },
  { symbol: 'PBR', label: 'PBR', country: 'NYSE' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentSymbol,
  onSelectSymbol,
  activeTab,
  setActiveTab,
  isLoading,
  onRefresh,
  onOpenSwingModal,
  onOpenTraderGuide,
  onOpenPlans,
  subscriptionTier = 'free',
  onRepeatTabTap,
}) => {
  const { t, language } = useLanguage();
  const isPt = language === 'pt';
  const activePlan = SUBSCRIPTION_PLANS[subscriptionTier];
  const [searchInput, setSearchInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSelectSymbol(searchInput.trim().toUpperCase());
      setSearchInput('');
      setSuggestions([]);
    }
  };

  const handleInputChange = async (val: string) => {
    setSearchInput(val);
    if (val.trim().length >= 2) {
      try {
        setIsSearching(true);
        const quotes = await searchSymbolsSafe(val);
        setSuggestions(quotes || []);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSuggestions([]);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100">
      {/* Top Banner & Title Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          {/* Logo & Brand (App Logo before App Name + ScienceBit Logo below) */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (activeTab === 'swing-monitor' && onRepeatTabTap) {
                  onRepeatTabTap('swing-monitor');
                } else {
                  setActiveTab('swing-monitor');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-2.5 sm:gap-3 group text-left transition-transform active:scale-95 min-w-0 cursor-pointer"
              title="Swing Trade AI • ScienceBit"
            >
              <div className="shrink-0">
                <AppLogo size={38} />
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 sm:gap-2 leading-none">
                  <span className="font-extrabold text-sm sm:text-lg tracking-tight text-white group-hover:text-emerald-300 transition-colors truncate">
                    Swing Trade <span className="text-emerald-400">AI</span>
                  </span>
                  <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono tracking-tight items-center gap-1 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {t('live_badge', 'LIVE')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1 truncate">
                  <ScienceBitLogo size={16} />
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-200 leading-none">
                    Science<span className="text-[#0066FF]">Bit</span>
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline truncate font-mono">
                    • Quantitative Terminal
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Quick Search Bar */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder={t('search_placeholder', 'Search US ticker or company (e.g. NVDA, AAPL, TSLA)...')}
                value={searchInput}
                onChange={(e) => handleInputChange(e.target.value)}
                className="w-full bg-slate-900 border border-slate-750 focus:border-emerald-500 rounded-lg pl-9 pr-10 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
              {isSearching && (
                <RefreshCw className="w-3.5 h-3.5 text-slate-400 animate-spin absolute right-3 top-2" />
              )}
            </form>

            {/* Suggestions Dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden z-50">
                {suggestions.map((item) => (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => {
                      onSelectSymbol(item.symbol);
                      setSearchInput('');
                      setSuggestions([]);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-800 flex items-center justify-between border-b border-slate-800/60 last:border-none transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <AssetLogo symbol={item.symbol} name={item.shortname || item.longname} size={20} />
                      <span className="font-mono font-bold text-emerald-400 text-sm shrink-0">
                        {item.symbol}
                      </span>
                      <span className="text-xs text-slate-300 truncate">
                        {item.shortname || item.longname}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono uppercase bg-slate-950 px-1.5 py-0.5 rounded">
                      {item.exchange || item.quoteType}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Action Controls: Language, Trader Guide, Refresh */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Subscription Plans Button (Free 10 / Bronze 50 / Prata 150 / Ouro All) */}
            {onOpenPlans && (
              <button
                type="button"
                onClick={onOpenPlans}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={isPt ? 'Planos de Assinatura (Bronze, Prata, Ouro)' : 'Subscription Plans (Bronze, Silver, Gold)'}
              >
                <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{isPt ? activePlan.namePt : activePlan.nameEn}</span>
                <span className="hidden sm:inline font-mono tabular-nums text-[11px] text-amber-300">
                  · {Number.isFinite(activePlan.assetLimit) ? activePlan.assetLimit : `${US_SWING_TRADE_STOCKS.length}+`}
                </span>
              </button>
            )}

            {/* Didactic Trader Academy / How to Use Guide Button */}
            {onOpenTraderGuide && (
              <button
                type="button"
                onClick={onOpenTraderGuide}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 hover:text-white transition-all shadow-sm shrink-0"
                title={t('guide_btn', 'Guia Didático • Como Usar e Analisar')}
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">{t('guide_btn', 'Guia Didático')}</span>
                <span className="px-1 py-0.2 rounded bg-emerald-500/30 text-[9px] font-mono text-emerald-200 border border-emerald-400/40">
                  {t('guide_badge', 'Como Usar')}
                </span>
              </button>
            )}

            {/* Refresh Market Data */}
            <button
              type="button"
              onClick={onRefresh}
              title="Refresh Market Data"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 active:scale-95 border border-slate-750 text-slate-300 hover:text-white transition-all shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-emerald-400' : 'text-emerald-400'}`} />
            </button>
          </div>
        </div>

        {/* Ticker Tape Presets */}
        <div className="flex items-center gap-2 overflow-x-auto py-2 border-t border-slate-800/80 no-scrollbar">
          <button
            onClick={onOpenSwingModal}
            className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-sm flex items-center gap-1.5 shrink-0 border border-emerald-400/40 transition-all"
            title="Browse full US market universe (NYSE & NASDAQ)"
          >
            <span>🇺🇸</span>
            <span>{t('catalog_full_btn', 'Catálogo EUA')}</span>
            <span className="text-[10px] bg-black/30 px-1.5 py-0.2 rounded font-mono">
              {US_SWING_TRADE_STOCKS.length}+
            </span>
          </button>

          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 mx-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {t('favorites_label', 'Favorites:')}
          </span>
          {PRESET_TICKERS.map((tItem) => {
            const isSelected = currentSymbol === tItem.symbol;
            const unlocked = isSymbolUnlocked(tItem.symbol, subscriptionTier);
            return (
              <button
                key={tItem.symbol}
                onClick={() => onSelectSymbol(tItem.symbol)}
                className={`px-2 py-1 rounded-md text-xs font-mono transition-all shrink-0 flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm shadow-emerald-500/20 font-bold'
                    : unlocked
                    ? 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                    : 'bg-slate-900/40 text-slate-500 border-slate-800/70 hover:border-amber-500/40 hover:text-amber-200'
                }`}
                title={unlocked ? tItem.symbol : isPt ? 'Desbloqueie com assinatura' : 'Unlock with subscription'}
              >
                <AssetLogo symbol={tItem.symbol} size={16} />
                <span>{tItem.label}</span>
                {!unlocked ? (
                  <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                ) : (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-slate-950/60 text-slate-400 border border-slate-800">
                    {tItem.country}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation Tabs (Desktop / Tablet) */}
        <div className="hidden md:flex items-center gap-2 border-t border-slate-800/60 pt-2 pb-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              if (activeTab === 'swing-monitor' && onRepeatTabTap) {
                onRepeatTabTap('swing-monitor');
              } else {
                setActiveTab('swing-monitor');
              }
            }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 shrink-0 cursor-pointer ${
              activeTab === 'swing-monitor'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30 font-bold'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>{t('tab_radar_terminal', 'Market Radar & Terminal')}</span>
            <span className="px-1.5 py-0.2 rounded bg-black/30 text-[10px] font-mono">
              {t('tab_screener_badge', 'Live')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (activeTab === 'chat' && onRepeatTabTap) {
                onRepeatTabTap('chat');
              } else {
                setActiveTab('chat');
              }
            }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 shrink-0 cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/30 font-bold'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{t('tab_chat', 'Help AI')}</span>
          </button>

          {onOpenTraderGuide && (
            <button
              onClick={onOpenTraderGuide}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-300 hover:text-white bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-700/50 transition-all shrink-0 ml-auto shadow-sm"
              title={t('guide_btn', 'Guia Didático do Trader')}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('guide_btn', 'Guia Didático')}</span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-[9px] font-mono text-emerald-200 border border-emerald-500/30">
                {t('guide_badge', 'Como Usar')}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
