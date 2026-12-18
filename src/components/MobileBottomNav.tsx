import React from 'react';
import { Radio, Sparkles, BookOpen } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileBottomNavProps {
  activeTab: 'swing-monitor' | 'chat';
  setActiveTab: (tab: 'swing-monitor' | 'chat') => void;
  onOpenTraderGuide?: () => void;
  onRepeatTabTap?: (tab: 'swing-monitor' | 'chat') => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenTraderGuide,
  onRepeatTabTap,
}) => {
  const { t } = useLanguage();

  const handleTabPress = (tab: 'swing-monitor' | 'chat') => {
    if (activeTab === tab && onRepeatTabTap) {
      onRepeatTabTap(tab);
    } else {
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 py-1.5 px-4 safe-area-pb shadow-2xl">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* Radar & Terminal Tab */}
        <button
          type="button"
          onClick={() => handleTabPress('swing-monitor')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all active:scale-95 relative cursor-pointer ${
            activeTab === 'swing-monitor'
              ? 'text-emerald-400 font-bold bg-emerald-500/10'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="relative">
            <Radio
              className={`w-5 h-5 ${
                activeTab === 'swing-monitor' ? 'scale-110 text-emerald-400' : 'text-slate-400'
              }`}
            />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <span className="text-[10px] mt-1 font-medium truncate">
            {t('tab_radar_terminal', 'Radar & Terminal')}
          </span>
        </button>

        {/* Trader Academy / Guia Didático Tab */}
        {onOpenTraderGuide && (
          <button
            type="button"
            onClick={onOpenTraderGuide}
            className="flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all active:scale-95 text-slate-400 hover:text-emerald-300 cursor-pointer"
          >
            <div className="relative">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[10px] mt-1 font-medium truncate text-emerald-300">
              {t('guide_btn', 'Guia Didático')}
            </span>
          </button>
        )}

        {/* Help AI Tab */}
        <button
          type="button"
          onClick={() => handleTabPress('chat')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all active:scale-95 relative cursor-pointer ${
            activeTab === 'chat'
              ? 'text-indigo-300 font-bold bg-indigo-500/15'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="relative">
            <Sparkles
              className={`w-5 h-5 ${
                activeTab === 'chat' ? 'scale-110 text-amber-300' : 'text-amber-400/80'
              }`}
            />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          </div>
          <span className="text-[10px] mt-1 font-medium truncate">
            {t('tab_chat', 'Help AI')}
          </span>
        </button>
      </div>
    </nav>
  );
};
