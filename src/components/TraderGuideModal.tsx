import React, { useState } from 'react';
import {
  X,
  BookOpen,
  TrendingUp,
  TrendingDown,
  Target,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Flame,
  Gauge,
  BarChart2,
  Layers,
  Compass,
  Check,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export interface TraderGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSymbol?: (symbol: string) => void;
}

export const TraderGuideModal: React.FC<TraderGuideModalProps> = ({
  isOpen,
  onClose,
  onSelectSymbol,
}) => {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const isEs = language === 'es';

  const [activeTab, setActiveTab] = useState<'steps' | 'example' | 'glossary' | 'risk'>('steps');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl relative text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-950/50">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {isPt
                    ? 'Guia Didático do Trader • Como Usar o Aplicativo'
                    : isEs
                    ? 'Guía del Trader • Cómo Usar la Aplicación'
                    : 'Trader Academy • How to Use the App & Analyze Stocks'}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {isPt ? 'PASSO A PASSO' : 'STEP BY STEP'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isPt
                  ? 'Aprenda a encontrar as melhores oportunidades de swing trade e operar com risco controlado.'
                  : isEs
                  ? 'Aprenda a encontrar las mejores oportunidades de swing trade y operar con riesgo controlado.'
                  : 'Learn how to spot high-probability swing trade setups and trade with strict risk management.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
            title="Fechar / Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 bg-slate-950/70 border-b border-slate-800/80 overflow-x-auto no-scrollbar shrink-0 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('steps')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'steps'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>🚀</span>
            <span>{isPt ? 'Como Operar (4 Passos)' : isEs ? 'Cómo Operar (4 Pasos)' : 'How to Trade (4 Steps)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('example')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'example'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{isPt ? 'Anatomia do Trade' : isEs ? 'Anatomía del Trade' : 'Trade Anatomy'}</span>
          </button>

          <button
            onClick={() => setActiveTab('glossary')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'glossary'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{isPt ? 'Indicadores & Glossário' : isEs ? 'Indicadores & Glosario' : 'Indicators & Glossary'}</span>
          </button>

          <button
            onClick={() => setActiveTab('risk')}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'risk'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{isPt ? 'Regras de Ouro do Risco' : isEs ? 'Gestión de Riesgo' : 'Golden Risk Rules'}</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          {/* TAB 1: HOW TO TRADE IN 4 STEPS */}
          {activeTab === 'steps' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-bold block mb-1">
                    {isPt
                      ? 'O que é Swing Trade e como este aplicativo te ajuda?'
                      : 'What is Swing Trading and how does this app empower you?'}
                  </strong>
                  {isPt
                    ? 'Swing Trade é a estratégia de comprar ações e mantê-las por alguns dias ou semanas (2 a 15 dias) para capturar oscilações favoráveis de preço. O Swing Trade AI analisa dados reais do mercado americano em tempo real para encontrar ações que caíram demais (sobrevenda) e estão em pontos perfeitos de repique.'
                    : 'Swing trading is the strategy of holding equities for days to weeks (typically 2 to 15 days) to capture short-to-medium term price swings. Swing Trade AI monitors real-time market data to identify oversold dip-buying opportunities testing key support floors.'}
                </div>
              </div>

              {/* 4 Cards Workflow */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Step 1 */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-300 border border-emerald-500/30">
                      1
                    </span>
                    <span>{isPt ? 'MONITORE O RADAR DE QUEDAS DO DIA' : 'MONITOR TOP DAY DROPS'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">
                    {isPt ? 'Identifique as Maiores Quedas no Mercado' : 'Spot High-Quality Equities on Dips'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isPt
                      ? 'No topo da tela ou na tabela ranqueada, observe as ações americanas em queda ou correção técnica (sem exigir um percentual fixo de queda) que estejam testando regiões de suporte. Boas empresas na NYSE/NASDAQ frequentemente corrigem por volatilidade temporária e oferecem ótimos pontos de compra com desconto (Dip-Buying).'
                      : 'Review quality US equities pulling back on any dip testing key support zones in the live NYSE/NASDAQ screener (no fixed drop percentage required). Solid companies frequently experience short-term selloffs that set up attractive discounted entry points.'}
                  </p>
                  <div className="text-[11px] font-mono text-emerald-300/80 bg-emerald-950/20 p-2 rounded-lg border border-emerald-800/40">
                    💡 {isPt ? 'Dica: Clique em qualquer ação da tabela para carregá-la imediatamente no terminal.' : 'Tip: Click any stock on the screener to load it instantly in the terminal.'}
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                    <span className="w-6 h-6 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-300 border border-cyan-500/30">
                      2
                    </span>
                    <span>{isPt ? 'VERIFIQUE O SUPORTE E O RSI' : 'CHECK SUPPORT & RSI OSCILLATOR'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">
                    {isPt ? 'O Preço Chegou no Piso (Suporte)?' : 'Is Price Defending Support Floor?'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isPt
                      ? 'Olhe para a linha verde tracejada no gráfico (Suporte) e o cartão do RSI (14). Se o RSI estiver abaixo de 30 ou próximo disso, a ação está estatisticamente sobrevendida e com alta probabilidade de repicar para cima.'
                      : 'Examine the green dashed horizontal support line and the RSI indicator. An RSI near or below 30 signals an oversold condition, statistically favoring a sharp technical bounce.'}
                  </p>
                  <div className="text-[11px] font-mono text-cyan-300/80 bg-cyan-950/20 p-2 rounded-lg border border-cyan-800/40">
                    💡 {isPt ? 'Regra: Nunca compre uma ação em queda livre que ainda não encontrou um suporte.' : 'Rule: Never buy a free-falling stock that has not established support.'}
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold">
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-300 border border-indigo-500/30">
                      3
                    </span>
                    <span>{isPt ? 'CONFIRA O VOLUME NO SUPORTE' : 'CONFIRM VOLUME PROFILE'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">
                    {isPt ? 'Houve Entrada de Dinheiro Institucional?' : 'Did Big Institutions Defend the Floor?'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isPt
                      ? 'No painel inferior de volume, verifique se a barra de volume superou a média de 20 períodos (linha amarela). Volume alto no suporte significa que grandes fundos absorveram as vendas e estão defendendo o preço.'
                      : 'Check the dedicated volume histogram beneath the chart. Above-average volume (yellow SMA 20 curve) at support indicates institutional buyers stepping in to absorb supply.'}
                  </p>
                  <div className="text-[11px] font-mono text-indigo-300/80 bg-indigo-950/20 p-2 rounded-lg border border-indigo-800/40">
                    💡 {isPt ? 'Badge: O terminal avisa automaticamente: "🛡️ Defesa de Suporte com Alto Volume".' : 'Badge: Look for "🛡️ High Volume Support Defense" badge in the volume panel.'}
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold">
                    <span className="w-6 h-6 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-300 border border-purple-500/30">
                      4
                    </span>
                    <span>{isPt ? 'SIGA OS PARÂMETROS DA IA' : 'APPLY AI TRADE PARAMETERS'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">
                    {isPt ? 'Parecer Técnico: Entrada, Stop Loss e Alvos' : 'Suggested Entry, Stop Loss & Targets'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isPt
                      ? 'No cartão da IA, leia os parâmetros: Entrada Sugerida, Stop Loss de proteção e Alvos 1 e 2. Nunca opere sem Stop Loss! Sempre garanta que o retorno potencial seja de pelo menos 2x o valor arriscado (Relação R:R >= 1:2).'
                      : 'Consult the AI Technical Verdict for Suggested Entry, Protective Stop Loss, and Take Profit Targets. Maintain a minimum 1:2 Risk-to-Reward ratio (risk $1 to make $2 or more).'}
                  </p>
                  <div className="text-[11px] font-mono text-purple-300/80 bg-purple-950/20 p-2 rounded-lg border border-purple-800/40">
                    💡 {isPt ? 'Dúvidas? Abra a aba "Help AI" para conversar com o assistente inteligente sobre o trade.' : 'Questions? Open "Help AI" to chat live with the market assistant.'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANATOMY OF A PERFECT TRADE */}
          {activeTab === 'example' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-400" />
                  {isPt ? 'Como Montar o Trade Perfeito com Risco Controlado' : 'Executing a High-Probability Setup Step-by-Step'}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {isPt
                    ? 'Veja abaixo como um swing trader profissional estrutura uma operação de repique em suporte:'
                    : 'Here is how professional swing traders construct asymmetric risk-to-reward setups on support bounces:'}
                </p>
              </div>

              {/* Graphic simulation box */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-white font-bold text-sm">EXEMPLO PRÁTICO: Ação XYZ</span>
                  </div>
                  <span className="text-slate-400 text-xs">Relação Risco : Retorno = 1 : 2.5</span>
                </div>

                <div className="space-y-3">
                  {/* Target 2 */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/40">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <TrendingUp className="w-4 h-4" />
                      <strong>{isPt ? 'Alvo 2 (Expansão Final)' : 'Target 2 (Final Take Profit)'}</strong>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-300 text-sm">$115.00</span>
                      <span className="text-emerald-400 ml-2">(+15.0%)</span>
                      <span className="text-[10px] text-slate-400 block">{isPt ? 'Vender restante da posição' : 'Exit remaining position'}</span>
                    </div>
                  </div>

                  {/* Target 1 */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/15 border border-emerald-500/30">
                    <div className="flex items-center gap-2 text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      <strong>{isPt ? 'Alvo 1 (Realização Parcial)' : 'Target 1 (Partial Take Profit)'}</strong>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-300 text-sm">$108.00</span>
                      <span className="text-emerald-400 ml-2">(+8.0%)</span>
                      <span className="text-[10px] text-slate-400 block">{isPt ? 'Garantir 50% do lucro e mover stop para o 0 a 0' : 'Lock 50% profit & move stop to breakeven'}</span>
                    </div>
                  </div>

                  {/* Entry Point */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-blue-950/30 border border-blue-500/50">
                    <div className="flex items-center gap-2 text-blue-300">
                      <Compass className="w-4 h-4" />
                      <strong>{isPt ? 'Ponto de Entrada Sugerido (Perto do Suporte)' : 'Suggested Entry (Near Support Floor)'}</strong>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-white text-sm">$100.00</span>
                      <span className="text-[10px] text-slate-400 block">{isPt ? 'Entrada após candle de repique verde' : 'Entry confirmed by green bounce candle'}</span>
                    </div>
                  </div>

                  {/* Stop Loss */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-rose-950/30 border border-rose-500/50">
                    <div className="flex items-center gap-2 text-rose-400">
                      <ShieldAlert className="w-4 h-4" />
                      <strong>{isPt ? 'Stop Loss (Proteção Inegociável)' : 'Protective Stop Loss (Strict Exit)'}</strong>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-rose-300 text-sm">$96.50</span>
                      <span className="text-rose-400 ml-2">(-3.5%)</span>
                      <span className="text-[10px] text-slate-400 block">{isPt ? 'Posicionado logo abaixo da mínima do suporte' : 'Placed just below support level'}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl text-slate-300 text-xs leading-relaxed space-y-1">
                  <strong className="text-amber-300 block">✨ {isPt ? 'A Matemática do Sucesso:' : 'The Trading Math:'}</strong>
                  <p>
                    {isPt
                      ? 'Neste trade, você arrisca 3.5% para buscar 8.0% no Alvo 1 e 15.0% no Alvo 2. Mesmo que você acerte apenas 50% dos seus trades com essa proporção, seu capital cresce consistentemente no longo prazo!'
                      : 'In this setup, you risk 3.5% to gain 8.0% to 15.0%. Even with a 50% win-rate, an asymmetric 1:2+ risk/reward ratio produces consistent capital compounding!'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INDICATORS & GLOSSARY */}
          {activeTab === 'glossary' && (
            <div className="space-y-4">
              <div className="text-xs text-slate-400">
                {isPt
                  ? 'Guia rápido para entender todos os indicadores matemáticos exibidos na plataforma:'
                  : 'Quick breakdown of every mathematical indicator used across Swing Trade AI:'}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* RSI */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-purple-400 font-bold">
                    <Gauge className="w-4 h-4" />
                    <span>RSI (14 Períodos)</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'Mede a velocidade e intensidade das oscilações. Abaixo de 30 = Sobrevendido (momento ideal para buscar repique de alta). Acima de 70 = Sobrecomprado (risco de correção).'
                      : 'Measures momentum on a 0–100 scale. Below 30 = Oversold (prime dip-buying condition). Above 70 = Overbought (pullback risk).'}
                  </p>
                </div>

                {/* Suporte & Resistência */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Layers className="w-4 h-4" />
                    <span>{isPt ? 'Suporte & Resistência' : 'Support & Resistance'}</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'Suporte é a região onde o preço parou de cair historicamente (chão). Resistência é o teto onde os vendedores aparecem para realizar lucros.'
                      : 'Support is the price floor where buyers historically defend. Resistance is the ceiling where sellers take profits.'}
                  </p>
                </div>

                {/* Médias Móveis */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold">
                    <Compass className="w-4 h-4" />
                    <span>SMA 20, 50, 200 & EMA 9</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'Médias móveis suavizam os preços para mostrar a tendência. Preço acima da SMA 20 indica força no curto prazo. Preço acima da SMA 200 indica tendência estrutural de alta.'
                      : 'Moving averages filter noise. Price trading above the SMA 20 shows short-term bull momentum; above SMA 200 confirms long-term uptrend.'}
                  </p>
                </div>

                {/* Volume e Clímax */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-amber-400 font-bold">
                    <BarChart2 className="w-4 h-4" />
                    <span>{isPt ? 'Volume & Clímax Institucional' : 'Volume & Institutional Flow'}</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'O volume confirma o movimento. Quando uma ação bate no suporte e tem volume 1.5x a 2x maior que a média, significa que grandes fundos institucionais estão comprando.'
                      : 'Volume confirms price action. A support test accompanied by a volume spike (1.5x+ above 20-day SMA) confirms institutional accumulation.'}
                  </p>
                </div>

                {/* MACD */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Zap className="w-4 h-4" />
                    <span>MACD (12, 26, 9)</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'Cruzamento de Médias Móveis de Convergência/Divergência. Quando o histograma vira para verde (positivo), o momentum comprador está ganhando força.'
                      : 'Trend-following momentum indicator. A positive green histogram turn indicates accelerating bullish momentum.'}
                  </p>
                </div>

                {/* ATR */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-rose-400 font-bold">
                    <Flame className="w-4 h-4" />
                    <span>ATR (Average True Range)</span>
                  </div>
                  <p className="text-slate-400">
                    {isPt
                      ? 'Mede a volatilidade média diária em dólares. Ajuda a definir onde posicionar o Stop Loss para não ser estopado por ruídos normais de mercado.'
                      : 'Measures daily price volatility in dollar terms. Useful for spacing stop-loss orders beyond ordinary daily market noise.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: RISK MANAGEMENT RULES */}
          {activeTab === 'risk' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs sm:text-sm">
                <strong className="block text-amber-300 font-bold mb-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  {isPt ? 'As 5 Regras de Ouro Para Sobreviver e Prosperar no Mercado:' : 'The 5 Golden Rules of Capital Preservation:'}
                </strong>
                {isPt
                  ? 'No mercado financeiro, a prioridade número 1 não é lucrar muito rápido, é NUNCA QUEBRAR sua conta.'
                  : 'In capital markets, priority #1 is not fast riches—it is ensuring you never experience catastrophic account drawdowns.'}
              </div>

              <div className="space-y-3">
                {[
                  {
                    num: '1',
                    title: isPt ? 'A Regra do Risco de 1% a 2%' : 'The 1% - 2% Risk Rule',
                    desc: isPt
                      ? 'Nunca arrisque perder mais de 1% a 2% do valor total da sua conta em uma única operação se o seu stop loss for atingido.'
                      : 'Never risk more than 1% to 2% of your entire portfolio on any single trade if your stop-loss triggers.',
                  },
                  {
                    num: '2',
                    title: isPt ? 'Nunca Opere Sem Stop Loss Pré-definido' : 'Never Enter Without a Defined Stop Loss',
                    desc: isPt
                      ? 'Defina seu preço de saída antes mesmo de clicar no botão de compra. Se o suporte for rompido, saia sem hesitar.'
                      : 'Always predetermine your maximum exit level before entering. If key support breaks, execute your exit immediately.',
                  },
                  {
                    num: '3',
                    title: isPt ? 'Exija Retorno de Pelo Menos 1:2' : 'Demand a Minimum 1:2 Risk-Reward Ratio',
                    desc: isPt
                      ? 'Se o risco for de $2.00 por ação, o Alvo 1 deve buscar pelo menos $4.00 de lucro. Isso garante expectativa matemática positiva.'
                      : 'If your stop is $2.00 away, your initial profit target must offer at least $4.00 of upside.',
                  },
                  {
                    num: '4',
                    title: isPt ? 'Faça Realização Parcial (Alvo 1)' : 'Execute Partial Exits at Target 1',
                    desc: isPt
                      ? 'Vender metade da posição no primeiro alvo garante lucro no bolso e permite mover o stop loss para o ponto de entrada (trade sem risco).'
                      : 'Selling half your position at Target 1 locks in gains and frees you to move your stop to breakeven.',
                  },
                  {
                    num: '5',
                    title: isPt ? 'Não Case com Ações em Queda Livre' : 'Do Not Average Down on Broken Theses',
                    desc: isPt
                      ? 'Se uma ação continuar caindo abaixo do suporte calculado, não adicione mais dinheiro a um trade perdedor. Respeite o stop!'
                      : 'Never add capital to a losing trade below support. Discipline and capital protection beat stubborn hope.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 font-bold font-mono text-xs flex items-center justify-center shrink-0 border border-amber-500/30">
                      {item.num}
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-xs">{item.title}</h4>
                      <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>{isPt ? 'Swing Trade AI • Análise Quantitativa Didática' : 'Swing Trade AI • Practical Trading Education'}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{isPt ? 'Entendi, Vamos Analisar!' : 'Got It, Let’s Trade!'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
