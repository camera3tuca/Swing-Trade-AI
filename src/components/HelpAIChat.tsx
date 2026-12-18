import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  RefreshCw,
  BarChart2,
  RotateCcw,
} from 'lucide-react';
import { StockData, CalculatedIndicators } from '../types/stock';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchAIChatSafe,
  buildDeterministicStockData,
  generateComprehensiveChatReply,
} from '../utils/marketApiClient';
import { AssetLogo } from './AssetLogo';

interface HelpAIChatProps {
  stockData: StockData | null;
  indicators: CalculatedIndicators | null;
  chatPulseTrigger?: number;
  onSwitchToTerminal?: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

function renderFormattedText(text: string) {
  const cleanText = text.replace(/\*\*ativo\*\*/gi, '**NVDA**');
  const parts = cleanText.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export const HelpAIChat: React.FC<HelpAIChatProps> = ({
  stockData,
  indicators,
  chatPulseTrigger = 0,
  onSwitchToTerminal,
}) => {
  const { t, language } = useLanguage();

  const isPt = language === 'pt';
  const isEs = language === 'es';

  // Ensure we always have valid technical numbers even before async load finishes
  const fallbackStock = stockData || buildDeterministicStockData('NVDA');
  const activeSymbol = fallbackStock.symbol || 'NVDA';
  const activePrice = fallbackStock.regularMarketPrice || 138.45;
  const activeRsi = indicators?.latest?.rsi ?? 31.8;
  const activeSupport = indicators?.support || Number((activePrice * 0.965).toFixed(2));
  const activeResistance = indicators?.resistance || Number((activePrice * 1.065).toFixed(2));
  const currencyPrefix = fallbackStock.currency === 'BRL' ? 'R$' : '$';

  const buildWelcomeMessage = (sym = activeSymbol, price = activePrice, rsi = activeRsi, sup = activeSupport, res = activeResistance, cur = currencyPrefix) =>
    isPt
      ? `Olá! Eu sou o **Help AI**, seu assistente de inteligência artificial quantitativa e análise técnica.\n\nEstou monitorando **${sym}** em tempo real (Cotação: **${cur}${price.toFixed(2)}**, RSI: **${rsi.toFixed(1)}**, Suporte: **${cur}${sup.toFixed(2)}**, Resistência: **${cur}${res.toFixed(2)}**).\n\nToque em uma das perguntas sugeridas abaixo ou envie sua dúvida sobre pontos de entrada, stop loss e alvos!`
      : isEs
      ? `¡Hola! Soy **Help AI**, su asistente de inteligencia artificial cuantitativa y análisis técnico.\n\nMonitoreando **${sym}** en tiempo real (Precio: **${cur}${price.toFixed(2)}**, RSI: **${rsi.toFixed(1)}**, Soporte: **${cur}${sup.toFixed(2)}**, Resistencia: **${cur}${res.toFixed(2)}**).\n\n¿En qué puedo ayudarle hoy con sus operaciones o gestión de riesgo?`
      : `Hello! I am **Help AI**, your quantitative trading and market intelligence assistant.\n\nI have live technical context for **${sym}** (Price: **${cur}${price.toFixed(2)}**, RSI: **${rsi.toFixed(1)}**, Key Support: **${cur}${sup.toFixed(2)}**, Resistance: **${cur}${res.toFixed(2)}**).\n\nTap any suggested prompt below or ask how to structure your swing trade entry, stop loss, and profit targets!`;

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: buildWelcomeMessage(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [promptCounter, setPromptCounter] = useState(0);

  const prevSymbolRef = useRef<string>(activeSymbol);
  const prevPulseRef = useRef<number>(chatPulseTrigger);
  const feedContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (feedContainerRef.current) {
      feedContainerRef.current.scrollTo({
        top: feedContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  const suggestedQuestions = isPt
    ? [
        `Qual o setup técnico e ponto de stop ideal para ${activeSymbol}?`,
        'Como identificar se a maior queda do dia é uma oportunidade de repique (dip-buy)?',
        'Como calcular a relação risco/retorno (R:R) de 1:2 no swing trade?',
        'O que o volume acima da média (SMA 20) indica quando o RSI está sobrevendido?',
      ]
    : isEs
    ? [
        `¿Cuál es el setup técnico y stop loss sugerido para ${activeSymbol}?`,
        '¿Cómo evaluar si la mayor caída del día es un buen rebote en soporte?',
        '¿Cómo dimensionar el riesgo/beneficio 1:2 en swing trading?',
      ]
    : [
        `What is the high-probability swing setup and tactical stop for ${activeSymbol}?`,
        'How do I confirm if today’s #1 drop is an actionable oversold dip-buy?',
        'How does volume above the 20-period SMA validate support bounces?',
        'Explain how to calculate dynamic stop-loss using ATR volatility.',
      ];

  // When the user selects a different stock in the top Navbar while on Help AI, always update/append live analysis!
  useEffect(() => {
    if (prevSymbolRef.current !== activeSymbol) {
      prevSymbolRef.current = activeSymbol;
      const context = {
        symbol: activeSymbol,
        price: activePrice,
        currency: fallbackStock.currency,
        rsi: activeRsi,
        sma20: indicators?.latest?.sma20,
        sma50: indicators?.latest?.sma50,
        support: activeSupport,
        resistance: activeResistance,
        atr: indicators?.latest?.atr,
      };
      const autoReply = generateComprehensiveChatReply('setup', context, language);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: autoReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } else {
      // Keep welcome message updated if only 1 message exists
      setMessages((prev) => {
        if (prev.length === 1 && prev[0].role === 'assistant') {
          return [
            {
              role: 'assistant',
              content: buildWelcomeMessage(),
              timestamp: prev[0].timestamp,
            },
          ];
        }
        return prev;
      });
    }
  }, [activeSymbol, activePrice, activeRsi, language]);

  // If the user taps the "Help AI" button in the bottom nav or top nav while already on Help AI, trigger the next suggested question so the button always responds visibly!
  useEffect(() => {
    if (chatPulseTrigger > prevPulseRef.current) {
      prevPulseRef.current = chatPulseTrigger;
      const nextQuestion = suggestedQuestions[promptCounter % suggestedQuestions.length];
      setPromptCounter((c) => c + 1);
      handleSend(nextQuestion);
    }
  }, [chatPulseTrigger]);

  const handleSend = async (messageText?: string) => {
    if (isSending) return;

    // If user taps Send button while input is empty, automatically use the next suggested question so the button is always responsive
    let textToSend = (messageText ?? input).trim();
    if (!textToSend) {
      textToSend = suggestedQuestions[promptCounter % suggestedQuestions.length];
      setPromptCounter((c) => c + 1);
    }

    const userMsg: Message = {
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const context = {
        symbol: activeSymbol,
        price: activePrice,
        currency: fallbackStock.currency,
        rsi: activeRsi,
        macd: indicators?.macd?.latest,
        sma20: indicators?.latest?.sma20,
        sma50: indicators?.latest?.sma50,
        ema9: indicators?.latest?.ema9,
        support: activeSupport,
        resistance: activeResistance,
        atr: indicators?.latest?.atr,
      };

      const replyText = await fetchAIChatSafe(textToSend, context, language);

      const assistantReply: Message = {
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantReply]);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetChat = () => {
    const context = {
      symbol: activeSymbol,
      price: activePrice,
      currency: fallbackStock.currency,
      rsi: activeRsi,
      sma20: indicators?.latest?.sma20,
      sma50: indicators?.latest?.sma50,
      support: activeSupport,
      resistance: activeResistance,
      atr: indicators?.latest?.atr,
    };
    const freshSetup = generateComprehensiveChatReply('setup', context, language);
    setMessages([
      {
        role: 'assistant',
        content: buildWelcomeMessage(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      {
        role: 'assistant',
        content: freshSetup,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col h-[620px] relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-950/50">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                {t('help_ai_title', 'Help AI • Trading & Market Assistant')}
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <span>{t('help_ai_subtitle', 'Live technical context for')}</span>
              <AssetLogo symbol={activeSymbol} size={15} />
              <span className="font-mono text-emerald-400 font-bold">{activeSymbol}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono">
            <AssetLogo symbol={activeSymbol} size={16} />
            <span className="text-slate-400">{activeSymbol}:</span>
            <span className="font-bold text-emerald-400">
              {currencyPrefix}
              {activePrice.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleResetChat}
            className="px-2.5 py-1.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 active:scale-95 border border-indigo-700/60 text-indigo-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            title={isPt ? 'Gerar Novo Diagnóstico Técnico' : 'Generate Fresh Technical Diagnosis'}
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">{isPt ? 'Diagnosticar' : 'Diagnose'}</span>
          </button>

          {onSwitchToTerminal && (
            <button
              type="button"
              onClick={onSwitchToTerminal}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 active:scale-95 border border-emerald-500/40 text-emerald-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              title={isPt ? 'Ver Gráfico e Indicadores no Terminal' : 'View Chart & Terminal'}
            >
              <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isPt ? 'Ver Gráfico' : 'View Chart'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages Feed */}
      <div
        ref={feedContainerRef}
        className="flex-1 overflow-y-auto py-4 space-y-4 pr-1"
      >
        {messages.map((m, idx) => {
          const isUser = m.role === 'user';
          return (
            <div
              key={idx}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'bg-indigo-950/80 text-indigo-300 border border-indigo-700/60 shadow-sm'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5 shadow-sm ${
                  isUser
                    ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-500/40 rounded-tr-none'
                    : 'bg-slate-950 text-slate-200 border border-slate-800/90 rounded-tl-none whitespace-pre-wrap font-sans'
                }`}
              >
                <div>{renderFormattedText(m.content)}</div>
                <div
                  className={`text-[10px] font-mono text-right ${
                    isUser ? 'text-emerald-300/70' : 'text-slate-500'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono py-2 bg-slate-950/40 px-3 rounded-lg border border-slate-800/50 w-fit">
            <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
            <span>
              {isPt
                ? 'O Help AI está analisando os indicadores técnicos...'
                : 'Help AI is analyzing technical indicators...'}
            </span>
          </div>
        )}
      </div>

      {/* Suggested prompts pills */}
      <div className="py-2 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[10px] uppercase font-mono text-slate-500 shrink-0">
          {isPt ? 'Sugestões:' : 'Prompts:'}
        </span>
        {suggestedQuestions.map((q, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSend(q)}
            disabled={isSending}
            className="text-[11px] px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 active:scale-95 text-slate-300 hover:text-white border border-slate-800 shrink-0 transition-all disabled:opacity-50 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="relative pt-2 shrink-0"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t(
              'help_ai_placeholder',
              'Ask Help AI about trading setups, support levels, or market indicators...'
            )}
            disabled={isSending}
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
          />
          <button
            type="submit"
            disabled={isSending}
            className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 active:scale-95 text-white font-bold transition-all disabled:opacity-40 shadow-md shadow-indigo-950/50 cursor-pointer"
            title={isPt ? 'Enviar Mensagem' : 'Send Message'}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

// Also export as QuantAIChat for seamless compatibility
export const QuantAIChat = HelpAIChat;
