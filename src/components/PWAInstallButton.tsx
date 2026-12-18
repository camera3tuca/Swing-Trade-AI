import React, { useState } from 'react';
import { usePWAInstall } from '../utils/usePWAInstall';
import { useLanguage } from '../i18n/LanguageContext';
import { Download, Smartphone, CheckCircle2, HelpCircle, X, Sparkles } from 'lucide-react';

interface PWAInstallButtonProps {
  onOpenPlayGuide?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ onOpenPlayGuide }) => {
  const { isInstallable, isInstalled, isIOS, triggerInstall } = usePWAInstall();
  const { t, language } = useLanguage();
  const [showIOSModal, setShowIOSModal] = useState(false);

  const handleClick = async () => {
    if (isInstalled) {
      if (onOpenPlayGuide) onOpenPlayGuide();
      return;
    }

    if (isInstallable) {
      await triggerInstall();
    } else if (isIOS) {
      setShowIOSModal(true);
    } else if (onOpenPlayGuide) {
      onOpenPlayGuide();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
          isInstalled
            ? 'bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/60 text-emerald-300'
            : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-950/40'
        }`}
        title={isInstalled ? t('installed', 'App Installed') : t('install_app', 'Install App')}
      >
        {isInstalled ? (
          <>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">{t('installed', 'App Installed')}</span>
            <span className="sm:hidden font-mono text-[10px]">PWA</span>
          </>
        ) : (
          <>
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('install_app', 'Install App')}</span>
            <span className="sm:hidden font-mono text-[10px]">PWA</span>
          </>
        )}
      </button>

      {/* iOS Instructions Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-5 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setShowIOSModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 mb-3 text-emerald-400">
              <Smartphone className="w-6 h-6" />
              <h3 className="font-bold text-base">{language === 'pt' ? 'Instalar no iOS (iPhone / iPad)' : 'Install on iOS (iPhone / iPad)'}</h3>
            </div>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              {language === 'pt' ? 'Para instalar o ' : 'To install '}<strong>Swing Trade AI</strong>{language === 'pt' ? ' no seu dispositivo Apple:' : ' on your iOS device:'}
            </p>
            <ol className="text-xs text-slate-300 space-y-2.5 list-decimal list-inside bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
              <li>{language === 'pt' ? 'Toque no botão Compartilhar na barra do Safari.' : 'Tap the Share button in Safari toolbar.'}</li>
              <li>{language === 'pt' ? 'Role para baixo e selecione "Adicionar à Tela de Início".' : 'Scroll down and tap "Add to Home Screen".'}</li>
              <li>{language === 'pt' ? 'Toque em "Adicionar" no canto superior direito.' : 'Tap "Add" in the top right corner.'}</li>
            </ol>
            <button
              onClick={() => setShowIOSModal(false)}
              className="w-full mt-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded-xl transition-colors"
            >
              {language === 'pt' ? 'Entendi' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
