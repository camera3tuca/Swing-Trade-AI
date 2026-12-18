import React, { useState } from 'react';
import {
  MessageCircle,
  Star,
  X,
  Send,
  Copy,
  Check,
  Sparkles,
  ThumbsUp,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { AppLogo } from './AppLogo';
import { ScienceBitLogo } from './ScienceBitLogo';
import { useLanguage } from '../i18n/LanguageContext';

const WHATSAPP_NUMBER_DISPLAY = '+55 62 94263-2021';
const WHATSAPP_NUMBER_E164 = '5562942632021';
const DEFAULT_WHATSAPP_MSG = 'Eu estou usando o app Swing Trade AI.';
const PLAY_STORE_PACKAGE_ID = 'com.sciencebit.swingtradeai';
const PLAY_STORE_WEB_URL = `https://play.google.com/store/apps/details?id=${PLAY_STORE_PACKAGE_ID}`;

interface FloatingActionsAndReviewProps {
  onStatusToast?: (msg: string) => void;
}

export const FloatingActionsAndReview: React.FC<FloatingActionsAndReviewProps> = ({
  onStatusToast,
}) => {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const isEs = language === 'es';

  // Modals state
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // WhatsApp state
  const [whatsAppMessage, setWhatsAppMessage] = useState(DEFAULT_WHATSAPP_MSG);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // In-App Review state
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [hoverStars, setHoverStars] = useState<number | null>(null);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Análise Técnica IA', 'Radar de Quedas']);
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('swingtrade_review_submitted') === 'true';
    } catch {
      return false;
    }
  });

  const reviewTags = isPt
    ? [
        'Análise Técnica IA',
        'Radar de Quedas',
        'Gráficos RSI & MACD',
        'Suporte & Resistência',
        'Guia Didático',
        'Fácil de Usar',
      ]
    : isEs
    ? [
        'Análisis Técnico IA',
        'Radar de Caídas',
        'Gráficos RSI & MACD',
        'Soporte & Resistencia',
        'Fácil de Usar',
      ]
    : [
        'AI Technical Analysis',
        'Daily Dip Screener',
        'RSI & MACD Charts',
        'Support & Resistance',
        'Easy to Use',
      ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleCopyPhone = () => {
    try {
      navigator.clipboard?.writeText(WHATSAPP_NUMBER_DISPLAY);
    } catch {}
    setCopiedPhone(true);
    if (onStatusToast) {
      onStatusToast(
        isPt
          ? `📋 WhatsApp copiado: ${WHATSAPP_NUMBER_DISPLAY}`
          : `📋 WhatsApp copied: ${WHATSAPP_NUMBER_DISPLAY}`
      );
    }
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleLaunchWhatsApp = () => {
    const cleanMsg = (whatsAppMessage || DEFAULT_WHATSAPP_MSG).trim();
    const encodedMsg = encodeURIComponent(cleanMsg);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodedMsg}`;

    if (onStatusToast) {
      onStatusToast(
        isPt
          ? '💬 Abrindo WhatsApp (+55 62 94263-2021)...'
          : '💬 Opening WhatsApp (+55 62 94263-2021)...'
      );
    }

    try {
      // Navigate using location assignment or anchor so both Android WebView and browsers handle it cleanly
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = waUrl;
    }
  };

  const triggerNativeOrStoreReview = () => {
    // 1. Copy review text to clipboard so user can paste 1-tap on Play Store if desired
    const fullReviewText = [
      reviewComment.trim(),
      selectedTags.length > 0 ? `[${selectedTags.join(', ')}]` : '',
    ]
      .filter(Boolean)
      .join(' — ');

    if (fullReviewText) {
      try {
        navigator.clipboard?.writeText(fullReviewText);
      } catch {}
    }

    try {
      localStorage.setItem('swingtrade_review_submitted', 'true');
      localStorage.setItem('swingtrade_review_stars', String(selectedStars));
    } catch {}

    setReviewSubmitted(true);

    // 2. Invoke native Play Core In-App Review bridge if injected by wrapper/TWA
    const win = window as any;
    try {
      if (win.Android && typeof win.Android.requestReview === 'function') {
        win.Android.requestReview();
        return;
      }
      if (win.Android && typeof win.Android.rateApp === 'function') {
        win.Android.rateApp();
        return;
      }
      if (win.webkit?.messageHandlers?.inAppReview) {
        win.webkit.messageHandlers.inAppReview.postMessage({
          packageId: PLAY_STORE_PACKAGE_ID,
          stars: selectedStars,
        });
      }
    } catch {}

    // 3. Open official Google Play Store listing review section
    try {
      const link = document.createElement('a');
      link.href = PLAY_STORE_WEB_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = PLAY_STORE_WEB_URL;
    }

    if (onStatusToast) {
      onStatusToast(
        isPt
          ? `⭐ Obrigado pela avaliação de ${selectedStars} estrelas!`
          : `⭐ Thank you for your ${selectedStars}-star review!`
      );
    }
  };

  const activeStars = hoverStars !== null ? hoverStars : selectedStars;

  const starLabel = (stars: number) => {
    if (isPt) {
      if (stars === 5) return 'Excelente! Adorei o app (5/5)';
      if (stars === 4) return 'Muito bom! Recomendo (4/5)';
      if (stars === 3) return 'Bom, cumpre o esperado (3/5)';
      if (stars === 2) return 'Pode melhorar (2/5)';
      return 'Precisa de ajustes (1/5)';
    }
    if (stars === 5) return 'Excellent! Love the app (5/5)';
    if (stars === 4) return 'Very good! Recommended (4/5)';
    if (stars === 3) return 'Good experience (3/5)';
    if (stars === 2) return 'Could be better (2/5)';
    return 'Needs improvement (1/5)';
  };

  return (
    <>
      {/* Floating Action Buttons Stack (Bottom Right, above MobileBottomNav) */}
      <div className="fixed bottom-20 md:bottom-6 right-3.5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
        {/* In-App Play Store Review Floating Button */}
        <button
          type="button"
          onClick={() => setIsReviewOpen(true)}
          className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-slate-900/95 hover:bg-slate-800 active:scale-95 text-amber-300 border border-amber-500/50 shadow-xl shadow-black/60 transition-all cursor-pointer backdrop-blur-md"
          title={isPt ? 'Avaliar o app na Google Play' : 'Rate app on Google Play'}
        >
          <Star className="w-4 h-4 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
          <span className="text-xs font-bold tracking-tight">
            {isPt ? 'Avaliar App' : isEs ? 'Calificar App' : 'Rate App'}
          </span>
        </button>

        {/* Floating WhatsApp Button (+55 62 94263-2021) */}
        <button
          type="button"
          onClick={() => setIsWhatsAppOpen(true)}
          className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-slate-950 font-extrabold shadow-2xl shadow-emerald-950/80 border-2 border-emerald-300/60 transition-all cursor-pointer"
          title={`WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}`}
        >
          <div className="relative flex items-center justify-center">
            <MessageCircle className="w-5 h-5 fill-slate-950 text-[#25D366] shrink-0" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white animate-ping" />
          </div>
          <span className="text-xs sm:text-sm font-black tracking-tight">WhatsApp</span>
        </button>
      </div>

      {/* Modal 1: WhatsApp Direct Message Sheet (+55 62 94263-2021) */}
      {isWhatsAppOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in"
          onClick={() => setIsWhatsAppOpen(false)}
        >
          <div
            className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span>WhatsApp • Swing Trade AI</span>
                  </h3>
                  <p className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsWhatsAppOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">
                    {isPt ? 'Número Oficial de Atendimento:' : 'Official Support Number:'}
                  </span>
                  <span className="text-sm font-mono font-bold text-white">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">{isPt ? 'Copiado!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>{isPt ? 'Copiar' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1.5">
                  {isPt ? 'Mensagem pronta para envio:' : 'Pre-filled message:'}
                </label>
                <textarea
                  rows={3}
                  value={whatsAppMessage}
                  onChange={(e) => setWhatsAppMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-[#25D366] rounded-xl p-3 text-xs sm:text-sm text-white focus:outline-none font-sans"
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsWhatsAppOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
              >
                {isPt ? 'Fechar' : 'Close'}
              </button>
              <button
                type="button"
                onClick={handleLaunchWhatsApp}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isPt ? 'Iniciar Conversa no WhatsApp' : 'Start WhatsApp Chat'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Google Play In-App Review Sheet (API & Direct Rating) */}
      {isReviewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in"
          onClick={() => setIsReviewOpen(false)}
        >
          <div
            className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Google Play Style Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <AppLogo size={36} />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      Swing Trade <span className="text-emerald-400">AI</span>
                    </h3>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold">
                      Google Play
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <ScienceBitLogo size={14} />
                    <p className="text-[11px] text-slate-400">
                      <span className="text-slate-200 font-semibold">ScienceBit</span> •{' '}
                      {isPt ? 'Avaliação Oficial no App' : 'Official In-App Review'}
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive 5-Star Selector */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 text-center space-y-2.5">
              <p className="text-xs text-slate-300 font-medium">
                {isPt
                  ? 'Como você avalia sua experiência com o Swing Trade AI?'
                  : 'How would you rate your experience with Swing Trade AI?'}
              </p>

              <div className="flex items-center justify-center gap-2 py-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = star <= activeStars;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverStars(star)}
                      onMouseLeave={() => setHoverStars(null)}
                      onClick={() => {
                        setSelectedStars(star);
                        setReviewSubmitted(false);
                      }}
                      className="p-1.5 rounded-xl hover:bg-slate-800/80 active:scale-90 transition-all cursor-pointer"
                      title={`${star} ${isPt ? 'Estrelas' : 'Stars'}`}
                    >
                      <Star
                        className={`w-8 h-8 transition-all ${
                          isFilled
                            ? 'fill-amber-400 text-amber-400 scale-105 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]'
                            : 'text-slate-600 hover:text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-mono font-bold text-amber-300">
                {starLabel(activeStars)}
              </div>
            </div>

            {/* Quick Feature Highlight Tags */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-slate-400 block">
                {isPt ? 'O que você mais gostou? (Opcional):' : 'What did you like most? (Optional):'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {reviewTags.map((tag) => {
                  const isActive = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {isActive ? '✓ ' : '+ '}
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Review Text */}
            <div>
              <textarea
                rows={2}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder={
                  isPt
                    ? 'Escreva um breve comentário sobre o app (opcional)...'
                    : 'Write a short review comment (optional)...'
                }
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none font-sans"
              />
            </div>

            {/* Confirmation Banner if already clicked */}
            {reviewSubmitted && (
              <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                <ThumbsUp className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {isPt
                    ? 'Avaliação registrada! Seu comentário foi copiado para publicar na Google Play.'
                    : 'Rating saved! Your review was copied for Google Play.'}
                </span>
              </div>
            )}

            {/* Submit Actions */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsReviewOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
              >
                {isPt ? 'Agora não' : 'Not now'}
              </button>
              <button
                type="button"
                onClick={triggerNativeOrStoreReview}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 active:scale-95 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {isPt ? 'Enviar e Avaliar na Play Store' : 'Submit & Rate on Play Store'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
