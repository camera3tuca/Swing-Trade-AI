import React, { useState } from 'react';
import {
  X,
  Play,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Terminal,
  ShieldCheck,
  FileCode,
  Sparkles,
  ExternalLink,
  Smartphone,
  Layers,
  ArrowRight,
  Download,
  Info,
  Image as ImageIcon,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface GooglePlayPublishGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GooglePlayPublishGuideModal: React.FC<GooglePlayPublishGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'assets' | 'webintoapp' | 'pwabuilder' | 'console' | 'listing' | 'bubblewrap'>('webintoapp');
  const [listingLang, setListingLang] = useState<'en' | 'pt'>('en');

  if (!isOpen) return null;

  const isPt = language === 'pt';

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ais-pre-gfm2qvgrpsovvopm7lf3tc-45073816214.us-west2.run.app';
  const manifestUrl = `${appUrl}/manifest.webmanifest`;

  const shortDescPt = 'Terminal de análise técnica com IA e rastreador de swing trade em tempo real.';
  const shortDescEn = 'Real-time swing trade screener, volume analysis & quantitative AI terminal.';

  const fullDescPt = `Swing Trade AI é uma plataforma profissional de análise técnica e rastreamento quantitativo de mercado em tempo real, desenvolvida em parceria com a ScienceBit (sciencebit.com.br).

O aplicativo foi projetado especificamente para operadores de swing trade encontrarem ativos de alta liquidez que sofreram quedas acentuadas (sobrevenda) e estão em regiões estratégicas de suporte para repique com excelente relação risco/retorno.

PRINCIPAIS RECURSOS:
• Radar de Quedas do Dia (Top Day Losers): Rastreamento contínuo das ações mais voláteis e descontadas de Wall Street (NYSE e NASDAQ).
• Parecer Técnico Quantitativo com IA: Diagnóstico de confluência entre médias móveis (SMA 20/50/200, EMA 9), oscilador RSI (14), MACD e volatilidade ATR.
• Estrutura de Trade Completa: Ponto de Entrada Sugerido, Stop Loss de proteção e Alvos 1 e 2 calculados matematicamente.
• Painel de Volume Institucional: Análise de clímax e absorção de volume em suportes e resistências.
• Termômetro Setorial: Heatmap interativo para filtrar ativos por setor econômico (Tecnologia, Finanças, Saúde, Energia, Consumo).
• Guia Didático Integrado: Passo a passo descomplicado para novos investidores aprenderem a operar com gerenciamento rigoroso de risco.

AVISO DE RISCO:
O Swing Trade AI é uma ferramenta analítica e educativa. Não constitui recomendação direta de compra ou venda de valores mobiliários. Opere sempre com disciplina e risco controlado.`;

  const fullDescEn = `Swing Trade AI is an institutional-grade technical analysis terminal and quantitative market screener built in partnership with ScienceBit (sciencebit.com.br).

Engineered specifically for equity swing traders to identify high-probability oversold dip-buying opportunities testing tactical support floors with asymmetric risk-to-reward ratios.

CORE CAPABILITIES:
• Live Market Drops Radar: Instant tracking of the largest daily pullbacks across NYSE and NASDAQ.
• AI Technical Engine: Automated multi-indicator confluence covering Moving Averages (SMA 20/50/200, EMA 9), 14-period RSI, MACD, and ATR volatility.
• Tactical Trade Parameters: Suggested Entry, protective Stop Loss, and Take Profit Targets 1 & 2.
• Institutional Volume Profiling: Detection of high-volume defense and accumulation at support levels.
• Sector Thermometer & Heatmap: Categorized market visualization across major market industries.
• Built-In Trader Academy: Practical educational workflows and risk management rules for disciplined execution.

DISCLAIMER:
Swing Trade AI is strictly for informational and educational purposes. It does not constitute investment advice. Capital at risk.`;

  const bubblewrapCommand = `npm install -g @bubblewrap/cli
bubblewrap init --manifest="${manifestUrl}"
bubblewrap build`;

  const assetLinksJson = `[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.sciencebit.swingtradeai",
      "sha256_cert_fingerprints": [
        "SUA_CHAVE_SHA256_DO_GOOGLE_PLAY_CONSOLE_AQUI"
      ]
    }
  }
]`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl relative text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-950/50">
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {isPt ? 'Publicação Passo a Passo na Google Play Store' : 'Step-by-Step Google Play Store Publication'}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  VERSÃO 1.0.0
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isPt
                  ? 'Guia completo para gerar o pacote .aab e publicar o Swing Trade AI na loja oficial do Android.'
                  : 'Complete workflow to package the signed .aab and publish Swing Trade AI to Google Play.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 bg-slate-950/70 border-b border-slate-800/80 overflow-x-auto no-scrollbar shrink-0 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('webintoapp')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'webintoapp'
                ? 'bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-extrabold shadow-md'
                : 'text-amber-400 hover:text-white hover:bg-slate-800 border border-amber-500/30'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isPt ? '🚀 WebIntoApp (Passo a Passo)' : '🚀 WebIntoApp (Step-by-Step)'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-slate-900/60 text-amber-300 font-mono font-bold">
              {isPt ? 'SEU MÉTODO' : 'RECOMMENDED'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('assets')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'assets'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-extrabold shadow-md'
                : 'text-emerald-400 hover:text-white hover:bg-slate-800 border border-emerald-500/30'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{isPt ? '🎨 Ícone & Imagens da Loja' : '🎨 Store Assets & Icons'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-slate-900/60 text-emerald-300 font-mono">
              512x512 • 1024x500
            </span>
          </button>

          <button
            onClick={() => setActiveTab('pwabuilder')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'pwabuilder'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isPt ? 'PWABuilder (.AAB)' : 'PWABuilder (.AAB)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('console')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'console'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{isPt ? '2. Google Play Console' : '2. Play Console Steps'}</span>
          </button>

          <button
            onClick={() => setActiveTab('listing')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'listing'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isPt ? '3. Ficha da Loja (Textos)' : '3. Store Listing Copy'}</span>
          </button>

          <button
            onClick={() => setActiveTab('bubblewrap')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'bubblewrap'
                ? 'bg-purple-600 text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>{isPt ? 'Alternativa: CLI Bubblewrap' : 'CLI Bubblewrap'}</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          {/* TAB 0: ASSETS (ICONS & GRAPHICS) */}
          {activeTab === 'assets' && (
            <div className="space-y-6">
              {/* Highlight Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-indigo-950/50 border border-emerald-500/40 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-3 shadow-lg">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-bold block mb-1">
                    {isPt
                      ? '🌐 Imagens em Inglês para o Mercado Mundial (Google Play Global)'
                      : '🌐 All Visual Assets in English for Global Play Store Distribution'}
                  </strong>
                  {isPt
                    ? 'Todas as imagens e capturas de tela foram geradas com textos e termos em inglês para distribuição global na Google Play Store. O console exige: 1 Ícone (512x512 px), 1 Gráfico de Recursos / Feature Graphic (1024x500 px) e 3 Capturas de Tela de Smartphones (1080x1920 px). Baixe todos os arquivos abaixo com 1 clique.'
                    : 'All store graphics and screenshots are rendered 100% in professional English for international investors and global Play Store indexing. Includes: 1 App Icon (512x512 px), 1 Feature Graphic (1024x500 px), and 3 Phone Screenshots (1080x1920 px) ready for 1-click download.'}
                </div>
              </div>

              {/* 1. APP ICON SECTION */}
              <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-mono font-bold border border-emerald-500/30">
                      1
                    </span>
                    <span>{isPt ? 'Ícone Oficial do Aplicativo (App Icon)' : 'Official App Icon'}</span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      512 x 512 px • PNG 32-bit
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {isPt ? 'OBRIGATÓRIO' : 'REQUIRED'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-5 p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="relative group shrink-0">
                    <img
                      src="/play-store-icon-512x512.png"
                      alt="Ícone do Aplicativo Swing Trade AI"
                      className="w-28 h-28 rounded-2xl shadow-2xl border-2 border-emerald-500/40 object-cover bg-slate-950"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded-md font-mono shadow">
                      512px
                    </div>
                  </div>

                  <div className="flex-1 space-y-2 text-xs">
                    <p className="text-slate-300 leading-relaxed">
                      {isPt
                        ? 'Ícone com estética institucional dark fintech, candlesticks dinâmicos em verde esmeralda e pulso de inteligência artificial. Sem cantos pré-arredondados no arquivo (o Google Play aplica a máscara squircle automaticamente).'
                        : 'Institutional dark fintech icon with emerald candlesticks and AI pulse. Full square image without pre-cut rounded corners (Google Play applies squircle mask automatically).'}
                    </p>
                    <div className="text-[11px] font-mono text-emerald-400 bg-emerald-950/40 p-2 rounded-lg border border-emerald-800/40">
                      📍 {isPt ? 'Onde enviar:' : 'Upload destination:'}{' '}
                      <span className="text-slate-200">
                        Play Console &gt; Ficha principal da loja &gt; Seção "Gráficos do app" &gt; "Ícone do app"
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href="/play-store-icon-512x512.png"
                        download="play-store-icon-512x512.png"
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Baixar Ícone 512x512 PNG' : 'Download 512x512 Icon'}</span>
                      </a>
                      <a
                        href="/pwa-maskable-512x512.png"
                        download="pwa-maskable-512x512.png"
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors border border-slate-700"
                      >
                        <Download className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isPt ? 'Versão Maskable PNG' : 'Maskable PNG Version'}</span>
                      </a>
                      <a
                        href="/play-store-icon-512x512.png"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs flex items-center gap-1 border border-slate-800 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Visualizar' : 'View Full'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. FEATURE GRAPHIC SECTION */}
              <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-mono font-bold border border-indigo-500/30">
                      2
                    </span>
                    <span>{isPt ? 'Gráfico de Recursos da Loja (Feature Graphic)' : 'Store Feature Graphic'}</span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      1024 x 500 px • PNG
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {isPt ? 'OBRIGATÓRIO' : 'REQUIRED'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="relative group overflow-hidden rounded-xl border border-slate-700 bg-slate-950 shadow-2xl">
                    <img
                      src="/play-store-feature-graphic-1024x500.png"
                      alt="Gráfico de Recursos Oficial Swing Trade AI"
                      className="w-full h-auto object-cover max-h-72 transition-transform duration-300 group-hover:scale-[1.01]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur-sm border border-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded-md font-mono">
                      1024 x 500 px (Exato)
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs pt-1">
                    <div className="space-y-1">
                      <p className="text-slate-300 leading-relaxed">
                        {isPt
                          ? 'Banner panorâmico exibido no topo da página de detalhes do app na Google Play Store e em destaque de recomendações no Android.'
                          : 'Panoramic banner displayed prominently at the top of your app store listing and in Google Play recommendation carousels.'}
                      </p>
                      <div className="text-[11px] font-mono text-indigo-400 bg-indigo-950/40 p-2 rounded-lg border border-indigo-800/40">
                        📍 {isPt ? 'Onde enviar:' : 'Upload destination:'}{' '}
                        <span className="text-slate-200">
                          Play Console &gt; Ficha principal da loja &gt; "Gráfico de recursos"
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href="/play-store-feature-graphic-1024x500.png"
                        download="play-store-feature-graphic-1024x500.png"
                        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Baixar Gráfico 1024x500 PNG' : 'Download Feature Graphic'}</span>
                      </a>
                      <a
                        href="/play-store-feature-graphic-1024x500.png"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors shrink-0"
                        title={isPt ? 'Abrir em tamanho original' : 'View full size'}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. PHONE SCREENSHOTS SECTION */}
              <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center text-xs font-mono font-bold border border-sky-500/30">
                      3
                    </span>
                    <span>{isPt ? 'Capturas de Tela do Smartphone (Screenshots)' : 'Smartphone Screenshots'}</span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                      1080 x 1920 px (9:16)
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {isPt ? 'MÍNIMO 2 (3 INCLUÍDAS)' : '3 SCREENSHOTS READY'}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  {isPt
                    ? 'O Google Play exige pelo menos 2 capturas de tela (proporção 9:16 ou 16:9). Criamos 3 capturas de alta definição mostrando os 3 principais diferenciais do aplicativo:'
                    : 'Google Play requires at least 2 phone screenshots (up to 8). We generated 3 high-resolution showcasing the key app features:'}
                </div>

                {/* 3 Screenshot Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Screenshot 1 */}
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="relative rounded-lg overflow-hidden border border-slate-750 bg-black shadow-md aspect-[9/16] max-h-72 flex items-center justify-center">
                        <img
                          src="/play-store-screenshot-1-screener.png"
                          alt="Screenshot 1 - Radar de Quedas"
                          className="w-full h-full object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2 bg-slate-950/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-emerald-400 border border-slate-750">
                          Tela 1
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-xs mt-2.5">
                        {isPt ? '1. Radar de Quedas & Screener' : '1. Market Drops Screener'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        {isPt
                          ? 'Lista dos maiores tombos de Wall Street, filtro setorial e identificação de sobrevenda.'
                          : 'Top oversold pullbacks across Wall Street with sector filters.'}
                      </p>
                    </div>

                    <a
                      href="/play-store-screenshot-1-screener.png"
                      download="play-store-screenshot-1-screener.png"
                      className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{isPt ? 'Baixar Tela 1' : 'Download Screen 1'}</span>
                    </a>
                  </div>

                  {/* Screenshot 2 */}
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="relative rounded-lg overflow-hidden border border-slate-750 bg-black shadow-md aspect-[9/16] max-h-72 flex items-center justify-center">
                        <img
                          src="/play-store-screenshot-2-chart.png"
                          alt="Screenshot 2 - Terminal Candlestick"
                          className="w-full h-full object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2 bg-slate-950/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-sky-400 border border-slate-750">
                          Tela 2
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-xs mt-2.5">
                        {isPt ? '2. Candlestick & Indicadores' : '2. Candlestick & Indicators'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        {isPt
                          ? 'Gráfico interativo, confluência de médias 20/50/200, oscilador RSI e volume institucional.'
                          : 'Interactive candlesticks, Moving Averages confluence, RSI and volume profile.'}
                      </p>
                    </div>

                    <a
                      href="/play-store-screenshot-2-chart.png"
                      download="play-store-screenshot-2-chart.png"
                      className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                    >
                      <Download className="w-3.5 h-3.5 text-sky-400" />
                      <span>{isPt ? 'Baixar Tela 2' : 'Download Screen 2'}</span>
                    </a>
                  </div>

                  {/* Screenshot 3 */}
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="relative rounded-lg overflow-hidden border border-slate-750 bg-black shadow-md aspect-[9/16] max-h-72 flex items-center justify-center">
                        <img
                          src="/play-store-screenshot-3-ai-trade.png"
                          alt="Screenshot 3 - Diagnóstico IA & Alvos"
                          className="w-full h-full object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2 bg-slate-950/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-emerald-400 border border-slate-750">
                          Tela 3
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-xs mt-2.5">
                        {isPt ? '3. Diagnóstico IA & Alvos' : '3. AI Analysis & Targets'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        {isPt
                          ? 'Ponto de Entrada, Stop Loss protetivo, Alvos 1/2 e relação Risco:Retorno com Guia Didático.'
                          : 'Suggested Entry, protective Stop Loss, Take Profit Targets and risk ratio.'}
                      </p>
                    </div>

                    <a
                      href="/play-store-screenshot-3-ai-trade.png"
                      download="play-store-screenshot-3-ai-trade.png"
                      className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-mono text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{isPt ? 'Baixar Tela 3' : 'Download Screen 3'}</span>
                    </a>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-sky-400 bg-sky-950/40 p-2.5 rounded-lg border border-sky-800/40">
                  📍 {isPt ? 'Onde enviar:' : 'Upload destination:'}{' '}
                  <span className="text-slate-200">
                    Play Console &gt; Ficha principal da loja &gt; "Capturas de tela de smartphones" (arraste as imagens 1, 2 e 3 juntas)
                  </span>
                </div>
              </div>

              {/* Next Step Action Button */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-white text-xs">
                    {isPt ? 'Próximo Passo no Processo:' : 'Next Step in Process:'}
                  </h4>
                  <p className="text-slate-400 text-xs mt-0.5">
                    {isPt
                      ? 'Após baixar as imagens, gere o arquivo .AAB no PWABuilder ou copie os textos da Ficha da Loja.'
                      : 'After downloading the images, generate your .AAB on PWABuilder or copy the store listing texts.'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('pwabuilder')}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0"
                  >
                    <span>{isPt ? 'Ir para Passo 1: Gerar .AAB' : 'Go to Step 1: Generate .AAB'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActiveTab('listing')}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0"
                  >
                    <span>{isPt ? 'Ver Textos da Loja' : 'View Store Copy'}</span>
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: WEB INTO APP (USER PREFERRED WORKFLOW) */}
          {activeTab === 'webintoapp' && (
            <div className="space-y-6">
              {/* CRITICAL FIX BANNER: OFFLINE ZIP PACKAGE */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-amber-950/50 border-2 border-emerald-500/50 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-black bg-emerald-500 text-slate-950 uppercase tracking-wider shadow">
                      {isPt ? 'SOLUÇÃO DEFINITIVA DO GOOGLE PLAY' : 'GOOGLE PLAY DIRECT FIX'}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      {isPt ? 'Correção: Erro de Carregamento' : 'Fix: Webpage Not Available'}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    webintoapp-package.zip • 2.0 MB
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-200">
                  <h4 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      {isPt
                        ? 'Pacote Offline Completo (Modo HTML / All Files)'
                        : 'Full Offline HTML Bundle (HTML / All Files)'}
                    </span>
                  </h4>
                  <p className="leading-relaxed text-slate-300">
                    {isPt
                      ? 'Ao usar URL da web, os robôs do Google Play enfrentam erros de conexão caso o servidor de desenvolvimento esteja em espera ("net::ERR_HTTP_RESPONSE_CODE_FAILURE"). A solução oficial é usar o modo HTML (All Files) do WebIntoApp: o app fica 100% embutido dentro do celular, abre instantaneamente e NUNCA falha.'
                      : 'Using a web URL can trigger "net::ERR_HTTP_RESPONSE_CODE_FAILURE" during automated Play Store audits. Packaging the app with HTML (All Files) embeds all code locally inside the APK/AAB, ensuring zero downtime and 100% offline stability.'}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="/webintoapp-package.zip"
                    download="webintoapp-package.zip"
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:shadow-emerald-500/20 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isPt ? 'Baixar Pacote webintoapp-package.zip' : 'Download webintoapp-package.zip'}</span>
                  </a>
                  <a
                    href="https://www.webintoapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-colors"
                  >
                    <span>{isPt ? 'Abrir WebIntoApp.com' : 'Open WebIntoApp.com'}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>

                <div className="p-3 bg-slate-950/80 rounded-xl border border-emerald-500/30 text-[11px] font-mono text-emerald-300 space-y-1">
                  <div><strong>{isPt ? 'Passo a passo no WebIntoApp:' : 'WebIntoApp Steps:'}</strong></div>
                  <div>1. {isPt ? 'Selecione a opção "HTML (All Files)" ou "HTML Website" (em vez de Website URL).' : 'Select "HTML (All Files)" or "HTML Website" (instead of Website URL).'}</div>
                  <div>2. {isPt ? 'Faça o upload do arquivo "webintoapp-package.zip" baixado acima.' : 'Upload the "webintoapp-package.zip" file downloaded above.'}</div>
                  <div>3. {isPt ? 'Defina o nome como "Swing Trade AI" e o ID com.sciencebit.swingtradeai.' : 'Set App Name "Swing Trade AI" and Package ID com.sciencebit.swingtradeai.'}</div>
                  <div>4. {isPt ? 'Gere o novo arquivo .AAB assinado e envie na faixa de produção/teste do Google Play!' : 'Generate the new signed .AAB and upload it to Google Play Console!'}</div>
                </div>
              </div>

              {/* Introduction Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-orange-950/30 to-slate-900 border border-amber-500/30">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-950 uppercase tracking-wider">
                        {isPt ? 'MÉTODO ESCOLHIDO' : 'YOUR METHOD'}
                      </span>
                      <h3 className="font-extrabold text-white text-base sm:text-lg">
                        {isPt ? 'Publicar via WebIntoApp no Google Play Store' : 'Publishing with WebIntoApp to Google Play'}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {isPt
                        ? 'O WebIntoApp transforma este aplicativo web em um arquivo .AAB (Android App Bundle) assinado, pronto para ser enviado diretamente ao Google Play Console sem necessidade de programar no Android Studio.'
                        : 'WebIntoApp packages this web app into a signed .AAB (Android App Bundle) ready for direct submission to Google Play Console without Android Studio.'}
                    </p>
                  </div>
                  <a
                    href="https://www.webintoapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-400 hover:from-amber-400 hover:to-orange-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all shadow-lg shrink-0"
                  >
                    <span>{isPt ? 'Abrir WebIntoApp.com' : 'Open WebIntoApp.com'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Step 1: Copy Pre-Configured Info */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs">
                    1
                  </span>
                  <span>{isPt ? 'Dados Prontos para Copiar e Colar no WebIntoApp' : 'Ready Data to Copy into WebIntoApp'}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* Web URL */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-2">
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider">
                        {isPt ? 'URL do Aplicativo (Web Address):' : 'App Web URL:'}
                      </span>
                      <span className="font-mono text-emerald-400 text-xs break-all font-semibold select-all">
                        {appUrl}
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(appUrl, 'webintoapp_url')}
                      className="self-start px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'webintoapp_url' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'webintoapp_url' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar URL' : 'Copy URL')}</span>
                    </button>
                  </div>

                  {/* App Name */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-2">
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider">
                        {isPt ? 'Nome do App (App Title):' : 'App Title:'}
                      </span>
                      <span className="font-mono text-white text-xs font-bold">
                        Swing Trade AI
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard('Swing Trade AI', 'webintoapp_name')}
                      className="self-start px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'webintoapp_name' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'webintoapp_name' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar Nome' : 'Copy Name')}</span>
                    </button>
                  </div>

                  {/* Package ID */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-2">
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider">
                        {isPt ? 'Identificador do Pacote (Package Name):' : 'Package Name (ID):'}
                      </span>
                      <span className="font-mono text-amber-300 text-xs font-bold">
                        com.sciencebit.swingtradeai
                      </span>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {isPt ? 'Importante: Use sempre este ID na Play Store para associar sua conta.' : 'Important: keep this constant for Play Store.'}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard('com.sciencebit.swingtradeai', 'webintoapp_pkg')}
                      className="self-start px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copiedKey === 'webintoapp_pkg' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'webintoapp_pkg' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar ID' : 'Copy ID')}</span>
                    </button>
                  </div>

                  {/* Version */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-2">
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px] uppercase tracking-wider">
                        {isPt ? 'Versão e Build:' : 'Version & Build:'}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-white">
                        <span>Version: <strong className="text-emerald-400">1.0.0</strong></span>
                        <span className="text-slate-600">|</span>
                        <span>Build Code: <strong className="text-emerald-400">1</strong></span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {isPt ? 'A cada atualização futura na loja, aumente para 1.0.1 (Build 2).' : 'Increment build code with every store update.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Icons & Graphics to upload in WebIntoApp */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs">
                      2
                    </span>
                    <span>{isPt ? 'Imagens para Enviar no Criador do WebIntoApp' : 'Upload Images in WebIntoApp'}</span>
                  </h4>
                  <button
                    onClick={() => setActiveTab('assets')}
                    className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    <span>{isPt ? 'Ver galeria completa' : 'View full gallery'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* App Icon 512x512 */}
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                    <img
                      src="/play-store-icon-512x512.png"
                      alt="Icon"
                      className="w-14 h-14 rounded-xl border border-slate-700 shadow-md bg-slate-950 object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <strong className="text-white block font-semibold truncate">
                        {isPt ? 'Ícone do App (App Icon)' : 'App Icon'}
                      </strong>
                      <span className="text-emerald-400 font-mono text-[11px] block">512 x 512 px (PNG)</span>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {isPt ? 'Campo: "App Icon" no WebIntoApp' : 'Field: "App Icon" in WebIntoApp'}
                      </p>
                      <a
                        href="/play-store-icon-512x512.png"
                        download="play-store-icon-512x512.png"
                        className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-amber-400 hover:text-amber-300"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Baixar Ícone 512x512' : 'Download 512x512'}</span>
                      </a>
                    </div>
                  </div>

                  {/* Splash / Feature graphic */}
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                    <img
                      src="/play-store-feature-graphic-1024x500.png"
                      alt="Splash"
                      className="w-14 h-14 rounded-xl border border-slate-700 shadow-md bg-slate-950 object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <strong className="text-white block font-semibold truncate">
                        {isPt ? 'Tela de Abertura (Splash Screen)' : 'Splash Screen / Banner'}
                      </strong>
                      <span className="text-emerald-400 font-mono text-[11px] block">1024 x 500 px (PNG)</span>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {isPt ? 'Campo: "Splash Screen" (opcional/recomendado)' : 'Field: "Splash Screen"'}
                      </p>
                      <a
                        href="/play-store-feature-graphic-1024x500.png"
                        download="play-store-feature-graphic-1024x500.png"
                        className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-amber-400 hover:text-amber-300"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Baixar Banner / Splash' : 'Download Splash'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: WebIntoApp Configuration Checklist */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs">
                    3
                  </span>
                  <span>{isPt ? 'Configurações Recomendadas no Painel do WebIntoApp' : 'Recommended Settings in WebIntoApp'}</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        {isPt ? 'Formato de Saída (Output): ' : 'Output Format: '}
                        <span className="text-amber-400 font-mono">Android App Bundle (.AAB)</span>
                      </strong>
                      <p className="text-slate-400 mt-0.5">
                        {isPt
                          ? 'Atenção: O Google Play exige estritamente o formato .AAB (arquivos .APK antigos não são mais aceitos para novos apps na loja oficial).'
                          : 'Google Play strictly requires .AAB for new store submissions (.APK is not accepted).'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        {isPt ? 'Orientação da Tela (Orientation): ' : 'Orientation: '}
                        <span className="text-cyan-400">Portrait & Landscape (ou Auto)</span>
                      </strong>
                      <p className="text-slate-400 mt-0.5">
                        {isPt
                          ? 'O Swing Trade AI é responsivo e se adapta tanto ao modo vertical no celular quanto ao modo horizontal e tablets para análise de gráficos amplos.'
                          : 'Swing Trade AI is responsive and supports portrait or landscape.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        {isPt ? 'Barra de Status / Navegação (Theme & Display): ' : 'Display mode: '}
                        <span className="text-purple-400 font-mono">Dark Theme (#020617 / Slate 950)</span>
                      </strong>
                      <p className="text-slate-400 mt-0.5">
                        {isPt
                          ? 'Cor de fundo da barra de status: #020617 para harmonizar perfeitamente com a estética dark institucional do terminal.'
                          : 'Theme color #020617 matches the obsidian terminal theme.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        {isPt ? 'Permissões (Permissions): ' : 'Permissions: '}
                        <span className="text-emerald-400">Apenas Internet (INTERNET)</span>
                      </strong>
                      <p className="text-slate-400 mt-0.5">
                        {isPt
                          ? 'Não marque câmera, microfone ou localização — apenas acesso à rede (Internet). Isso simplifica drasticamente a aprovação e dispensa políticas complexas no Google Play.'
                          : 'Only INTERNET permission is needed; keep camera and location disabled for quick Google approval.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Next steps in Google Play Console */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/40 to-slate-950 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-indigo-400" />
                    <span>{isPt ? 'Próximo Passo: Baixar o .AAB e Enviar ao Google Play' : 'Next: Upload .AAB to Play Console'}</span>
                  </h4>
                  <p className="text-xs text-slate-400">
                    {isPt
                      ? 'Após clicar em "Generate App" no WebIntoApp e baixar o arquivo .AAB, abra a aba "2. Google Play Console" para seguir o envio oficial da versão.'
                      : 'After downloading your .AAB from WebIntoApp, navigate to the Play Console tab.'}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setActiveTab('console')}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-md"
                  >
                    <span>{isPt ? 'Ver Passo a Passo do Console' : 'View Console Steps'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: PWABuilder (Easiest & Recommended) */}
          {activeTab === 'pwabuilder' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-bold block mb-1">
                    {isPt
                      ? 'Método Recomendado: PWABuilder (100% Visual sem Terminal)'
                      : 'Recommended Method: PWABuilder (No Terminal Required)'}
                  </strong>
                  {isPt
                    ? 'O PWABuilder é uma ferramenta gratuita mantida pela Microsoft e pelo Google que analisa a URL do aplicativo e gera o pacote Android (.AAB) pronto para envio à Google Play Store com apenas alguns cliques.'
                    : 'PWABuilder is an open-source tool backed by Microsoft and Google that analyzes your web app and packages the signed Android App Bundle (.aab) ready for Google Play Console upload.'}
                </div>
              </div>

              {/* Step by step card */}
              <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-mono font-bold border border-emerald-500/30">
                    A
                  </span>
                  <span>{isPt ? 'Copie a URL do seu aplicativo e acesse o gerador:' : 'Copy your app URL and open PWABuilder:'}</span>
                </h3>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 bg-slate-900 p-2.5 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 truncate">
                    {appUrl}
                  </div>
                  <button
                    onClick={() => copyToClipboard(appUrl, 'appUrl')}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors shrink-0"
                  >
                    {copiedKey === 'appUrl' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">{isPt ? 'Copiado!' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isPt ? 'Copiar URL' : 'Copy URL'}</span>
                      </>
                    )}
                  </button>
                  <a
                    href="https://www.pwabuilder.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shrink-0"
                  >
                    <span>{isPt ? 'Abrir PWABuilder.com' : 'Open PWABuilder.com'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="border-t border-slate-800/80 pt-4 space-y-3 text-xs">
                  <h4 className="font-bold text-white uppercase text-[11px] tracking-wider font-mono text-slate-400">
                    {isPt ? 'O que fazer no PWABuilder passo a passo:' : 'Step-by-step in PWABuilder:'}
                  </h4>
                  <ol className="space-y-2.5 list-decimal pl-4 text-slate-300">
                    <li>
                      <strong>{isPt ? 'Cole a URL' : 'Paste the URL'}</strong> {isPt ? 'no campo inicial e clique em' : 'into the input and click'} <span className="font-mono text-emerald-300 font-bold">Start</span>.
                    </li>
                    <li>
                      {isPt
                        ? 'O PWABuilder vai validar o manifesto e os ícones (todos já configurados com nota máxima de conformidade PWA).'
                        : 'PWABuilder will audit the manifest and icons (all pre-configured with top PWA score).'}
                    </li>
                    <li>
                      {isPt ? 'Clique no botão' : 'Click the button'} <span className="font-mono text-indigo-300 font-bold">Package for Stores</span> {isPt ? 'e escolha' : 'and select'} <strong>Google Play (Android)</strong>.
                    </li>
                    <li>
                      {isPt ? 'Preencha os dados do pacote:' : 'Fill in the package identifiers:'}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 font-mono text-[11px] bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                        <div>
                          <span className="text-slate-500 block">Package ID:</span>
                          <span className="text-emerald-300 font-bold">com.sciencebit.swingtradeai</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">App Name:</span>
                          <span className="text-slate-200">Swing Trade AI</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Launcher Name:</span>
                          <span className="text-slate-200">Swing Trade AI</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Version:</span>
                          <span className="text-slate-200">1.0.0 (Code: 1)</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      {isPt ? 'Clique em' : 'Click'} <span className="font-mono text-emerald-400 font-bold">Generate Package</span> {isPt ? 'e baixe o arquivo ZIP.' : 'and download the ZIP archive.'}
                    </li>
                    <li>
                      {isPt
                        ? 'Dentro do ZIP, você terá o arquivo pronto para enviar ao Google: '
                        : 'Inside the ZIP, you will find your upload-ready file: '}
                      <span className="font-mono text-amber-300 font-bold">app-release-bundle.aab</span>.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PLAY CONSOLE WORKFLOW */}
          {activeTab === 'console' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 flex items-center justify-between gap-3">
                <div>
                  <strong className="text-white block font-bold mb-0.5">
                    {isPt ? 'Painel Oficial do Desenvolvedor' : 'Official Developer Console'}
                  </strong>
                  <p className="text-slate-400 text-xs">
                    https://play.google.com/console {isPt ? '(Taxa única de US$ 25 do Google)' : '(One-time $25 Google registration fee)'}
                  </p>
                </div>
                <a
                  href="https://play.google.com/console"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm shrink-0"
                >
                  <span>{isPt ? 'Ir para o Console' : 'Open Console'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* 5 Sequential steps */}
              <div className="space-y-3">
                {[
                  {
                    step: '1',
                    title: isPt ? 'Criar Novo Aplicativo' : 'Create New App',
                    desc: isPt
                      ? 'No menu superior, clique em "Criar app". Nome: Swing Trade AI | Idioma padrão: Português (Brasil) ou English (US) | Tipo: Aplicativo gratuito.'
                      : 'Click "Create app". Name: Swing Trade AI | Default language: Portuguese or English | Type: Free app.',
                  },
                  {
                    step: '2',
                    title: isPt ? 'Preencher as Políticas do App (Menu Esquerdo)' : 'Complete App Content Policies',
                    desc: isPt
                      ? 'Complete os questionários obrigatórios: Política de Privacidade (insira o link do sciencebit.com.br), Acesso ao app (todas as funcionalidades livres sem login obrigatório), Anúncios (Não contém anúncios), Classificação de conteúdo (Finanças/Utilitários - IARC livre/14+), Público-alvo (18 anos ou mais).'
                      : 'Complete required questionnaires: Privacy policy URL, App access (all features available without restriction), Ads (No ads), Content rating (Finance/Utility - 14+ or Everyone), Target audience (18+).',
                  },
                  {
                    step: '3',
                    title: isPt ? 'Ficha da Google Play Store (Store Listing)' : 'Main Store Listing',
                    desc: isPt
                      ? 'Copie o título e as descrições da aba "3. Ficha da Loja". Envie o ícone oficial 512x512 PNG e o gráfico de recursos 1024x500 PNG.'
                      : 'Copy title and descriptions from tab "3. Store Listing Copy". Upload 512x512 app icon and 1024x500 feature graphic.',
                  },
                  {
                    step: '4',
                    title: isPt ? 'Fazer Upload do Arquivo .AAB' : 'Upload .AAB Bundle',
                    desc: isPt
                      ? 'Vá em "Produção" (ou "Teste Fechado") > "Criar nova versão" > Faça o upload do arquivo app-release-bundle.aab baixado no PWABuilder.'
                      : 'Go to Production (or Closed Testing) > Create new release > Upload the app-release-bundle.aab file from PWABuilder.',
                  },
                  {
                    step: '5',
                    title: isPt ? 'Revisar e Enviar para Análise do Google' : 'Review & Submit for Google Review',
                    desc: isPt
                      ? 'Clique em "Revisar versão" e confirme o envio. O Google analisa em média entre 1 e 3 dias úteis e o app fica disponível globalmente na Google Play Store!'
                      : 'Click "Review release" and confirm rollout. Google usually approves within 1-3 business days and your app goes live worldwide!',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3 text-xs"
                  >
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold font-mono text-xs flex items-center justify-center shrink-0 border border-indigo-500/30">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-white">{item.title}</h4>
                      <p className="text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STORE LISTING COPY */}
          {activeTab === 'listing' && (
            <div className="space-y-4">
              {/* Global Market Language Advice Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-indigo-950/60 border border-emerald-500/40 text-xs text-slate-200 leading-relaxed space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-slate-950 uppercase tracking-wider">
                    {isPt ? 'RESPOSTA / REGRA DA PLAY STORE' : 'PLAY STORE RULE'}
                  </span>
                  <h4 className="font-bold text-white text-sm">
                    {isPt ? 'Sim! Para o mercado mundial, os textos devem ser em Inglês' : 'Yes! For the global market, text must be in English'}
                  </h4>
                </div>
                <p className="text-slate-300">
                  {isPt ? (
                    <>
                      Se o seu <strong>Idioma Padrão (Default Language)</strong> no Google Play Console foi configurado como <strong>Inglês (EUA) - en-US</strong>, todos os campos da ficha principal <strong>devem ser preenchidos em inglês</strong>. Caso você cole textos em português no campo do idioma inglês, o Google Play pode apontar inconsistência ou exibir texto em português para usuários do mundo todo.
                    </>
                  ) : (
                    <>
                      If your <strong>Default Language</strong> in Google Play Console is set to <strong>English (US) - en-US</strong>, all main listing fields <strong>must be in English</strong> so users worldwide (US, Europe, Asia) get a localized, professional experience.
                    </>
                  )}
                </p>
                <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-emerald-300/90 flex items-start gap-2">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isPt
                      ? 'Dica Pro: Você pode manter o padrão em Inglês (para todo o mundo) e clicar em "Gerenciar traduções > Adicionar tradução > Português (Brasil)" no Play Console para atender também o público brasileiro na língua nativa!'
                      : 'Pro-Tip: Keep English as default for the world, and click "Manage translations > Add translation > Portuguese (Brazil)" in Play Console to also serve Brazilian traders!'}
                  </span>
                </div>
              </div>

              {/* Language Selector for Store Listing Copy */}
              <div className="flex items-center justify-between flex-wrap gap-2 p-2 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 font-semibold px-2">
                  {isPt ? 'Selecione o idioma da ficha para copiar:' : 'Select listing language to copy:'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setListingLang('en')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      listingLang === 'en'
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-950/50'
                        : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                    }`}
                  >
                    <span>🌐</span>
                    <span>English (US) — Global (Padrão)</span>
                  </button>
                  <button
                    onClick={() => setListingLang('pt')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      listingLang === 'pt'
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-950/50'
                        : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                    }`}
                  >
                    <span>🇧🇷</span>
                    <span>Português (Brasil) — Tradução</span>
                  </button>
                </div>
              </div>

              {/* Title */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-bold">
                      {isPt ? 'Nome do App (Title):' : 'App Title:'}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      14 / 30 {isPt ? 'caracteres' : 'chars'}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('Swing Trade AI', 'name')}
                    className="text-emerald-400 hover:underline flex items-center gap-1 text-[11px] font-semibold"
                  >
                    {copiedKey === 'name' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'name' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar' : 'Copy')}</span>
                  </button>
                </div>
                <div className="font-mono text-white font-bold text-sm bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
                  <span>Swing Trade AI</span>
                  <span className="text-[11px] text-slate-500 font-normal">Identical in EN & PT</span>
                </div>
              </div>

              {/* Short Description */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-bold">
                      {isPt ? 'Breve Descrição (Short Description):' : 'Short Description:'}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      {listingLang === 'en' ? shortDescEn.length : shortDescPt.length} / 80 {isPt ? 'caracteres (Válido ✓)' : 'chars (Valid ✓)'}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(listingLang === 'en' ? shortDescEn : shortDescPt, 'shortDesc')}
                    className="text-emerald-400 hover:underline flex items-center gap-1 text-[11px] font-semibold"
                  >
                    {copiedKey === 'shortDesc' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'shortDesc' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar Breve Descrição' : 'Copy Short Desc')}</span>
                  </button>
                </div>
                <div className="text-slate-200 text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 leading-relaxed font-sans">
                  {listingLang === 'en' ? shortDescEn : shortDescPt}
                </div>
              </div>

              {/* Full Description */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-bold">
                      {isPt ? 'Descrição Completa (Full Description):' : 'Full Description:'}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      {(listingLang === 'en' ? fullDescEn : fullDescPt).length} / 4.000 {isPt ? 'caracteres' : 'chars'}
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(listingLang === 'en' ? fullDescEn : fullDescPt, 'fullDesc')}
                    className="text-emerald-400 hover:underline flex items-center gap-1 text-[11px] font-semibold"
                  >
                    {copiedKey === 'fullDesc' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'fullDesc' ? (isPt ? 'Copiado!' : 'Copied!') : (isPt ? 'Copiar Texto Completo' : 'Copy Full Description')}</span>
                  </button>
                </div>
                <pre className="text-slate-300 text-xs bg-slate-900 p-3.5 rounded-lg border border-slate-800 leading-relaxed whitespace-pre-wrap font-sans max-h-64 overflow-y-auto">
                  {listingLang === 'en' ? fullDescEn : fullDescPt}
                </pre>
              </div>

              {/* App Icons and Graphics Download Links */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>{isPt ? 'Recursos Visuais Prontos para Enviar ao Console:' : 'Visual Assets for Store Upload:'}</span>
                  </h4>
                  <button
                    onClick={() => setActiveTab('assets')}
                    className="text-emerald-400 hover:underline flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{isPt ? 'Ver Galeria com Prévias →' : 'View Visual Gallery →'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  <a
                    href="/play-store-icon-512x512.png"
                    download="play-store-icon-512x512.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>🖼️</span>
                      <strong className="text-emerald-400">Ícone 512x512</strong>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href="/play-store-feature-graphic-1024x500.png"
                    download="play-store-feature-graphic-1024x500.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>🎨</span>
                      <strong className="text-indigo-400">Banner 1024x500</strong>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href="/pwa-maskable-512x512.png"
                    download="pwa-maskable-512x512.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>🛡️</span>
                      <span>Ícone Maskable</span>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href="/play-store-screenshot-1-screener.png"
                    download="play-store-screenshot-1-screener.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>📱</span>
                      <span>Screenshot 1 (Radar)</span>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href="/play-store-screenshot-2-chart.png"
                    download="play-store-screenshot-2-chart.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>📱</span>
                      <span>Screenshot 2 (Gráfico)</span>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>

                  <a
                    href="/play-store-screenshot-3-ai-trade.png"
                    download="play-store-screenshot-3-ai-trade.png"
                    className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-200 flex items-center justify-between font-mono text-[11px] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>📱</span>
                      <span>Screenshot 3 (Alvos IA)</span>
                    </span>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BUBBLEWRAP CLI */}
          {activeTab === 'bubblewrap' && (
            <div className="space-y-4">
              <div className="text-xs text-slate-400">
                {isPt
                  ? 'Se você preferir compilar via linha de comando no seu computador com Node.js e JDK instalados:'
                  : 'For developers who prefer building directly via command line with Node.js & JDK:'}
              </div>

              <div className="relative bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-xs text-slate-200">
                <pre className="whitespace-pre-wrap overflow-x-auto leading-relaxed">{bubblewrapCommand}</pre>
                <button
                  onClick={() => copyToClipboard(bubblewrapCommand, 'bubblewrap')}
                  className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-sans text-slate-300 hover:text-white flex items-center gap-1.5 border border-slate-700 transition-all"
                >
                  {copiedKey === 'bubblewrap' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 text-[11px]">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* assetlinks.json explanation */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-sky-400" />
                  <span>{isPt ? 'Verificação de Domínio (assetlinks.json):' : 'Digital Asset Links Verification:'}</span>
                </h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  {isPt
                    ? 'O arquivo já está criado e servido no seu servidor em `/.well-known/assetlinks.json`. Após o Google Play assinar sua versão, basta substituir a impressão digital SHA-256 no arquivo para que o app abra em tela cheia nativa sem barra de navegação no Android.'
                    : 'Hosted at `/.well-known/assetlinks.json`. Once Google Play signs your app, replace the SHA-256 fingerprint to enable pure native fullscreen without browser URL bar.'}
                </p>
                <div className="relative bg-slate-900 rounded-lg p-3 font-mono text-[11px] text-slate-300">
                  <pre className="whitespace-pre-wrap overflow-x-auto">{assetLinksJson}</pre>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isPt ? 'Swing Trade AI • Parceria ScienceBit (sciencebit.com.br)' : 'Swing Trade AI • ScienceBit (sciencebit.com.br)'}</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href="https://play.google.com/console"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <span>{isPt ? 'Abrir Play Console' : 'Open Play Console'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors"
            >
              {isPt ? 'Fechar' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
