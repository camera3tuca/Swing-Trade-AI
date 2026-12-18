import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Info,
  X,
  ExternalLink,
  CheckCircle2,
  Lock,
  Scale,
  TrendingDown,
} from 'lucide-react';
import { ScienceBitLogo } from './ScienceBitLogo';
import { useLanguage } from '../i18n/LanguageContext';

export interface RiskDisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RiskDisclaimerModal: React.FC<RiskDisclaimerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language, t } = useLanguage();
  if (!isOpen) return null;

  const isPt = language === 'pt';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-slate-900 border border-amber-500/30 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                {isPt ? 'Aviso Legal & Isenção de Responsabilidade' : 'Legal Notice & Full Risk Disclaimer'}
              </h2>
              <p className="text-xs text-amber-300/80 font-mono">
                {isPt
                  ? 'Termos de Risco e Uso da Plataforma Swing Trade AI • ScienceBit'
                  : 'Risk Terms & Platform Non-Responsibility Agreement • ScienceBit'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-300 leading-relaxed font-sans">
          {/* Important Highlight */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs sm:text-sm font-medium flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-amber-300 text-sm font-bold mb-1">
                {isPt
                  ? 'IMPORTANTE: LEIA ATENTAMENTE ANTES DE QUALQUER OPERAÇÃO'
                  : 'IMPORTANT: PLEASE READ CAREFULLY BEFORE EXECUTING ANY TRADES'}
              </strong>
              {isPt ? (
                <>
                  O aplicativo <strong>Swing Trade AI</strong> e o portal <strong>sciencebit.com.br</strong> têm finalidade
                  estritamente <strong>informativa, tecnológica e educacional</strong>.
                  Nenhuma ferramenta, indicador quantitativo, sinal ou algoritmo aqui exibido
                  constitui oferta, consultoria ou recomendação de compra ou venda de ativos financeiros.
                </>
              ) : (
                <>
                  The <strong>Swing Trade AI</strong> application and the <strong>sciencebit.com.br</strong> platform are strictly
                  for <strong>informational, technological, and educational purposes</strong>.
                  No quantitative tool, technical indicator, AI signal, or mathematical algorithm displayed herein
                  constitutes an offer, investment advice, or recommendation to buy or sell securities.
                </>
              )}
            </div>
          </div>

          {/* Section 1: Non-responsibility */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Scale className="w-4 h-4 text-amber-400" />
              <span>
                {isPt
                  ? '1. Isenção Total de Responsabilidade Operacional'
                  : '1. Complete Exemption from Trading Responsibility'}
              </span>
            </div>
            <p className="text-xs text-slate-300 pl-6">
              {isPt ? (
                <>
                  O aplicativo <strong>Swing Trade AI</strong>, seus desenvolvedores, idealizadores,
                  mantenedores e a marca <strong>ScienceBit (sciencebit.com.br)</strong>{' '}
                  <strong>NÃO SE RESPONSABILIZAM</strong> sob qualquer hipótese por:
                </>
              ) : (
                <>
                  The <strong>Swing Trade AI</strong> software, its software engineers, authors,
                  maintainers, and the brand <strong>ScienceBit (sciencebit.com.br)</strong>{' '}
                  <strong>HOLD NO RESPONSIBILITY</strong> under any circumstance for:
                </>
              )}
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 pl-10 list-disc marker:text-amber-400">
              <li>
                <strong>
                  {isPt
                    ? 'Quaisquer operações, compras, vendas ou posições abertas ou encerradas'
                    : 'Any trading positions, buys, sells, or orders opened or closed'}
                </strong>{' '}
                {isPt ? 'pelos usuários no mercado financeiro.' : 'by users in global financial markets.'}
              </li>
              <li>
                <strong>
                  {isPt
                    ? 'Perdas financeiras, lucros cessantes, drawdowns ou prejuízos patrimoniais'
                    : 'Financial losses, missed opportunities, portfolio drawdowns, or capital damage'}
                </strong>{' '}
                {isPt
                  ? 'de qualquer natureza resultantes direta ou indiretamente de análises, gráficos ou dados deste software.'
                  : 'of any nature resulting directly or indirectly from data, charts, or algorithms of this application.'}
              </li>
              <li>
                {isPt
                  ? 'Decisões de alocação tomadas por usuários com base em modelos de IA, médias móveis, RSI, MACD ou rastreadores setoriais.'
                  : 'Capital allocation decisions made by users based on AI models, moving averages, RSI, MACD, or market screeners.'}
              </li>
            </ul>
          </div>

          {/* Section 2: Market Risks */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <TrendingDown className="w-4 h-4 text-red-400" />
              <span>
                {isPt
                  ? '2. Riscos Inerentes ao Mercado Financeiro e Swing Trade'
                  : '2. Inherent Risks of Equity Trading & Swing Trading'}
              </span>
            </div>
            <p className="text-xs text-slate-300 pl-6">
              {isPt
                ? 'A negociação de ações no mercado americano (NYSE, NASDAQ) e de renda variável envolve riscos substanciais:'
                : 'Trading equities on US markets (NYSE, NASDAQ) and volatile assets involves substantial risk:'}
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 pl-10 list-disc marker:text-red-400">
              <li>
                <strong>{isPt ? 'Risco de Perda Total:' : 'Risk of Capital Loss:'}</strong>{' '}
                {isPt
                  ? 'Existe a possibilidade real de perda parcial ou integral do capital investido.'
                  : 'There is a real risk of partial or total loss of invested capital.'}
              </li>
              <li>
                <strong>{isPt ? 'Volatilidade e Gaps:' : 'Volatility & Price Gaps:'}</strong>{' '}
                {isPt
                  ? 'Ações podem sofrer fortes oscilações em aberturas de mercado, ultrapassando ordens de stop loss.'
                  : 'Stock prices can experience sharp opening gaps that exceed technical stop loss orders.'}
              </li>
              <li>
                <strong>{isPt ? 'Rentabilidade Passada:' : 'Past Performance:'}</strong>{' '}
                {isPt
                  ? 'Resultados históricos e métricas passadas não representam garantia de lucros futuros.'
                  : 'Past technical metrics or historical backtests do not guarantee future performance.'}
              </li>
            </ul>
          </div>

          {/* Section 3: Data source and latency */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Info className="w-4 h-4 text-blue-400" />
              <span>
                {isPt ? '3. Fontes de Dados e Latência de Rede' : '3. Market Data Feeds & Latency'}
              </span>
            </div>
            <p className="text-xs text-slate-300 pl-6">
              {isPt
                ? 'Cotações e feeds provêm de agregadores públicos de mercado (como Yahoo Finance). Podem apresentar latência típica de 15 minutos em horário de pregão. Sempre confirme preços em sua corretora oficial.'
                : 'Quotes and historical feeds are sourced via public market providers (such as Yahoo Finance). They may reflect standard 15-minute exchange latency. Always verify live order book bid/ask prices with your regulated broker.'}
            </p>
          </div>

          {/* Section 4: Regulation */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>
                {isPt
                  ? '4. Autonomia do Usuário e Ausência de Vínculo de Corretora'
                  : '4. User Independence & Non-Brokerage Status'}
              </span>
            </div>
            <p className="text-xs text-slate-300 pl-6">
              {isPt
                ? 'Esta plataforma não atua como corretora, gestora ou consultoria registrada perante a SEC ou CVM. Todo usuário é exclusiva e integralmente responsável por suas ordens de compra/venda e obrigações tributárias.'
                : 'This platform does not operate as a broker-dealer, financial advisor, or asset management firm registered with the SEC, FINRA, or CVM. Users retain 100% individual responsibility for their executions and tax compliance.'}
            </p>
          </div>

          {/* Institutional note */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2.5">
              <ScienceBitLogo size={24} />
              <span>
                {isPt ? 'Desenvolvido por' : 'Engineered by'}{' '}
                <strong className="text-slate-200">ScienceBit</strong> •{' '}
                <span className="text-blue-400 font-mono">Quantitative Engineering</span>
              </span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">Swing Trade AI • Global</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            {isPt
              ? 'Ao utilizar a plataforma, você declara estar ciente dos riscos e concorda com estes termos.'
              : 'By using this application, you acknowledge financial risks and agree to these terms.'}
          </p>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isPt ? 'Entendi e Concordo' : 'I Understand and Accept Terms'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export interface RiskDisclaimerBannerProps {
  onOpenDetails: () => void;
  compact?: boolean;
}

export const RiskDisclaimerBanner: React.FC<RiskDisclaimerBannerProps> = ({
  onOpenDetails,
  compact = false,
}) => {
  const { language, t } = useLanguage();
  const [isDismissed, setIsDismissed] = useState(false);
  const isPt = language === 'pt';

  if (isDismissed) {
    return (
      <div className="px-4 py-1.5 bg-amber-950/20 border-b border-amber-900/30 flex items-center justify-between text-[11px] text-amber-400/80">
        <div className="flex items-center gap-2 truncate">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
          <span className="truncate">
            {isPt
              ? 'Aviso: Renda variável envolve alto risco. O app não se responsabiliza por operações dos usuários.'
              : 'Risk Notice: Equity trading involves high risk. Software holds no responsibility for user trades.'}
          </span>
        </div>
        <button
          onClick={onOpenDetails}
          className="text-amber-300 hover:underline font-medium text-[11px] shrink-0 ml-2 cursor-pointer"
        >
          {t('terms_button')}
        </button>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-300/90 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 truncate">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="truncate">
            <strong>{isPt ? 'Aviso de Risco:' : 'Risk Notice:'}</strong>{' '}
            {isPt
              ? 'O software não constitui recomendação e não se responsabiliza por operações.'
              : 'Software is for educational use and holds no responsibility for trading decisions.'}
          </span>
        </div>
        <button
          onClick={onOpenDetails}
          className="text-[11px] text-amber-400 underline hover:text-white shrink-0 font-medium cursor-pointer"
        >
          {t('terms_button')}
        </button>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/30 p-3 sm:p-4 shadow-sm text-xs text-slate-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-amber-300 text-xs uppercase tracking-wide flex items-center gap-1.5">
                {isPt ? 'Aviso Legal & Gestão de Risco' : 'Legal Disclaimer & Risk Management'}
              </span>
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono border border-amber-500/30">
                {isPt ? 'Sem Responsabilidade por Operações' : 'No Liability for User Trades'}
              </span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              {isPt ? (
                <>
                  O <strong>Swing Trade AI</strong> e o portal <strong>sciencebit.com.br</strong> têm finalidade
                  exclusivamente <strong>analítica e educacional</strong>. Não constituem recomendação de investimento.
                  O aplicativo <strong>não tem qualquer responsabilidade</strong> sobre compras, vendas, lucros ou
                  prejuízos operacionais dos usuários. Cada investidor é inteiramente responsável por suas próprias decisões e riscos.
                </>
              ) : (
                <>
                  <strong>Swing Trade AI</strong> and <strong>sciencebit.com.br</strong> are strictly
                  for <strong>analytical and educational purposes</strong>. They do not constitute investment recommendations.
                  The application and developers <strong>hold NO RESPONSIBILITY</strong> for purchases, sales, profits, or
                  trading losses incurred by users. Each investor is exclusively responsible for their own financial decisions.
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenDetails}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:text-white text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            {t('terms_button')}
          </button>
          <button
            onClick={() => setIsDismissed(true)}
            className="p-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
            title="Minimize notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
