import { GitHubRepo } from '../types/stock';

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 'ai-hedge-fund',
    name: 'ai-hedge-fund',
    fullName: 'virattt/ai-hedge-fund',
    stars: 32400,
    forks: 5800,
    description:
      'Fundo de hedge simulado totalmente autônomo baseado em múltiplos agentes de IA. Inclui um "Technicals Agent" especializado em identificar tendências, suportes, resistências, momentum e confluência de indicadores em dados reais.',
    url: 'https://github.com/virattt/ai-hedge-fund',
    primaryLanguage: 'Python',
    category: 'Multi-Agent LLM',
    dataSources: ['yfinance', 'Financial Modeling Prep', 'Alpha Vantage', 'SEC EDGAR'],
    technicalIndicators: ['SMA 20/50/200', 'EMA 9/21', 'RSI (14)', 'MACD (12,26,9)', 'Bollinger Bands', 'Volume Profile', 'ATR'],
    aiArchitecture:
      'Arquitetura de Agentes Autônomos (LangGraph / CrewAI). O Technicals Agent ingere barras OHLCV reais, calcula fatores técnicos e passa seu relatório probabilístico para o Risk Manager e o Portfolio Manager para execução de ordens.',
    highlights: [
      'Agente técnico dedicado ("Technicals Agent") com raciocínio de confluência',
      'Integração nativa com APIs de dados financeiros reais em tempo real',
      'Gestão de risco quantitativa (Value at Risk, Stop Loss, Position Sizing)',
      'Suporte a modelos de ponta como Gemini, Claude 3.5 e GPT-4o'
    ],
    installSnippet: `git clone https://github.com/virattt/ai-hedge-fund.git
cd ai-hedge-fund
poetry install
poetry run python src/main.py --ticker AAPL --start-date 2024-01-01`,
    codeSnippet: `# Exemplo de uso do Technicals Agent do virattt/ai-hedge-fund:
from src.agents.technicals import technical_analyst_agent
from src.tools.api import get_historical_market_data

# 1. Coleta dados reais de mercado
prices_df = get_historical_market_data(ticker="NVDA", period="3mo")

# 2. Executa o Agente Técnico com IA
technical_signals = technical_analyst_agent({
    "prices": prices_df,
    "indicators": ["rsi", "macd", "bollinger", "ema_cross"]
})

print(f"Sinal do Agente: {technical_signals['action']}")
print(f"Confiança: {technical_signals['confidence']}%")
print(f"Alvo: {technical_signals['target_price']}")`
  },
  {
    id: 'finrl',
    name: 'FinRL',
    fullName: 'AI4Finance-Foundation/FinRL',
    stars: 12800,
    forks: 3200,
    description:
      'O principal framework open-source de Aprendizado por Reforço Profundo (DRL) para finanças quantitativas. Treina agentes como PPO, DDPG, A2C e SAC em mais de 30 indicadores técnicos extraídos de dados reais.',
    url: 'https://github.com/AI4Finance-Foundation/FinRL',
    primaryLanguage: 'Python',
    category: 'Reinforcement Learning',
    dataSources: ['Yahoo Finance (yfinance)', 'Alpaca API', 'WRDS', 'Binance', 'Interactive Brokers'],
    technicalIndicators: ['MACD', 'RSI', 'CCI (Commodity Channel)', 'ADX (Average Directional)', 'Bollinger Bands', 'Turbulence Index'],
    aiArchitecture:
      'Deep Reinforcement Learning (DRL) com ambientes compatíveis com Gymnasium/OpenAI Gym. O espaço de observação combina séries temporais de preços reais e 30+ features técnicas (FinRL-Meta).',
    highlights: [
      'Implementação pronta para produção de PPO, SAC, TD3 e DDPG',
      'Pipelines automatizados de feature engineering com dados reais do Yahoo Finance',
      'Módulo de Backtesting rigoroso com métricas financeiras (Sharpe, Calmar, Max Drawdown)',
      'Suporte para ações globais, ETFs, criptoativos e mercado brasileiro (B3)'
    ],
    installSnippet: `pip install git+https://github.com/AI4Finance-Foundation/FinRL.git
# Executar exemplo de treino com dados do Yahoo Finance
python tutorials/1-Introduction/Stock_NeurIPS2018.py`,
    codeSnippet: `# Pipeline FinRL com dados reais e indicadores técnicos:
from finrl.meta.preprocessor.yahoodownloader import YahooDownloader
from finrl.meta.preprocessor.preprocessors import FeatureEngineer
from finrl.agents.stablebaselines3.models import DRLAgent

# 1. Download de dados reais do mercado
df = YahooDownloader(start_date='2023-01-01', end_date='2024-01-01', ticker_list=['PETR4.SA', 'VALE3.SA']).fetch_data()

# 2. Cálculo automático de indicadores técnicos
fe = FeatureEngineer(use_technical_indicator=True, tech_indicator_list=['macd', 'rsi_30', 'cci_30', 'dx_30'])
processed = fe.preprocess_data(df)

# 3. Treinamento de agente PPO em ambiente simulado
env = ... # StockTradingEnv(processed)
agent = DRLAgent(env=env)
model = agent.get_model("ppo")
agent.train_model(model=model, tb_log_name='ppo_ta', total_timesteps=50000)`
  },
  {
    id: 'qlib',
    name: 'Qlib',
    fullName: 'microsoft/qlib',
    stars: 17200,
    forks: 2900,
    description:
      'Plataforma de investimento quantitativo orientado a IA desenvolvida pela Microsoft Research. Focada em pipelines de dados de alta performance e modelos de Machine Learning (Alpha158 e Alpha360 de análise técnica).',
    url: 'https://github.com/microsoft/qlib',
    primaryLanguage: 'Python',
    category: 'Deep Learning / Transformers',
    dataSources: ['Qlib Data Server', 'Yahoo Finance', 'Binance', 'CSMAR', 'Wind'],
    technicalIndicators: ['Alpha158 (158 fatores técnicos)', 'Alpha360 (360 fatores de preço/volume)', 'Moving Averages', 'Normalized Returns', 'K-Line Shadows'],
    aiArchitecture:
      'Modelos de Deep Learning modernos: Informer, Transformer, LightGBM, DoubleEnsemble, GRU e GAT (Graph Attention Networks) para previsão de retorno a partir de fatores técnicos.',
    highlights: [
      'Alpha158: conjunto de 158 fatores técnicos padronizados para alimentar modelos de IA',
      'Servidor de dados binários em C/Python até 20x mais veloz que Pandas para séries históricas',
      'Framework modular: Coletor de Dados -> Extrator de Fatores -> Modelo IA -> Simulador de Portfólio',
      'Mantido por cientistas da Microsoft Research Ásia'
    ],
    installSnippet: `pip install pyqlib
# Baixar dados diários de ações reais
python -m qlib.run.get_data qlib_data --target_dir ~/.qlib/qlib_data/cn_data --region cn`,
    codeSnippet: `# Executando Qlib com LightGBM e Alpha158 sobre dados técnicos reais:
import qlib
from qlib.workflow import R
from qlib.workflow.record_temp import SignalRecord, PortAnaRecord

# Inicializa Qlib com dataset financeiro real
qlib.init(provider_uri='~/.qlib/qlib_data/us_data')

# Carrega configuração de Alpha158 (158 indicadores técnicos)
# e treina modelo preditivo de ranking de ações
model_config = {
    "class": "LGBModel",
    "module_path": "qlib.contrib.model.gbdt",
    "kwargs": { "loss": "mse", "colsample_bytree": 0.88, "learning_rate": 0.05 }
}
# Qlib orquestra extração técnica e backtest institucional`
  },
  {
    id: 'fingpt',
    name: 'FinGPT',
    fullName: 'AI4Finance-Foundation/FinGPT',
    stars: 15400,
    forks: 2100,
    description:
      'Ecossistema open-source de Grandes Modelos de Linguagem para Finanças (Financial LLMs). Projetado para combinar análise de notícias em tempo real com dados técnicos de mercado para previsão de preços.',
    url: 'https://github.com/AI4Finance-Foundation/FinGPT',
    primaryLanguage: 'Python',
    category: 'Multi-Agent LLM',
    dataSources: ['Yahoo Finance', 'Twitter/X Financial Data', 'Reddit r/wallstreetbets', 'SEC Filings', 'Bloomberg News'],
    technicalIndicators: ['RSI', 'MACD', 'Momentum', 'Moving Averages', 'Candlestick Summaries'],
    aiArchitecture:
      'Fine-tuning eficiente com LoRA / PEFT em modelos base como LLaMA 3, Mistral e Gemma, alimentados com prompts enriquecidos com indicadores técnicos e sentimento.',
    highlights: [
      'Prepara datasets financeiros abertos democratizando IA institucional',
      'Gera análises técnicas e fundamentalistas automáticas em linguagem natural',
      'Módulo FinGPT-Trader: integra sinais de sobrecompra/sobrevenda com notícias do mercado',
      'Custo de fine-tuning acessível (<$10 em GPUs de nuvem)'
    ],
    installSnippet: `git clone https://github.com/AI4Finance-Foundation/FinGPT.git
cd FinGPT
pip install -r requirements.txt`,
    codeSnippet: `# FinGPT gerando análise técnica e previsão para ticker real:
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import PeftModel

# Pipeline carrega histórico do Yahoo Finance + dados técnicos
stock_prompt = """
Instrução: Analise o setup técnico de TSLA:
- Fechamento: $245.20 | Variação 5d: +6.4%
- RSI(14): 68.2 (Zona de sobrecompra iminente)
- MACD: Cruzamento de alta acima da linha zero
- Bandas de Bollinger: Tocando banda superior ($248.50)
Forneça a decisão técnica e gerenciamento de risco:
"""
# FinGPT infere com base no conhecimento quantitativo`
  },
  {
    id: 'freqtrade',
    name: 'freqtrade',
    fullName: 'freqtrade/freqtrade',
    stars: 36800,
    forks: 8200,
    description:
      'O bot de negociação algorítmica mais popular e maduro do GitHub. Possui o submódulo "FreqAI", que aplica Machine Learning e análise técnica adaptativa em dados reais de mercado.',
    url: 'https://github.com/freqtrade/freqtrade',
    primaryLanguage: 'Python',
    category: 'Algorithmic Bot & TA',
    dataSources: ['CCXT (100+ exchanges reais)', 'Binance', 'Kraken', 'Kucoin', 'FTX/Bybit'],
    technicalIndicators: ['EMA', 'SMA', 'RSI', 'MACD', 'Stochastic', 'Bollinger Bands', 'Ichimoku Cloud', 'Keltner Channels'],
    aiArchitecture:
      'FreqAI: Módulo de IA adaptativo que retreina modelos de Machine Learning (CatBoost, XGBoost, LightGBM, PyTorch) dinamicamente com novas velas de análise técnica.',
    highlights: [
      'FreqAI: retreinamento de modelo contínuo com janela deslizante de dados reais',
      'Biblioteca técnica completa com TA-Lib e Pandas-TA integrados',
      'Modo Dry-Run (paper trading com dados reais em tempo real) e Live Trading',
      'Interface Web UI completa para monitoramento gráfico e de lucros'
    ],
    installSnippet: `git clone https://github.com/freqtrade/freqtrade.git
cd freqtrade
./setup.sh -i
freqtrade create-userdir --userdir user_data
freqtrade backtesting --config user_data/config.json --strategy FreqaiExampleStrategy`,
    codeSnippet: `# Estratégia de Análise Técnica com FreqAI e TA-Lib:
import talib.abstract as ta
from freqtrade.strategy import IStrategy

class SmartAITechnicalStrategy(IStrategy):
    def populate_indicators(self, dataframe, metadata):
        # 1. Calcula indicadores técnicos clássicos
        dataframe['rsi'] = ta.RSI(dataframe, timeperiod=14)
        dataframe['ema9'] = ta.EMA(dataframe, timeperiod=9)
        dataframe['ema21'] = ta.EMA(dataframe, timeperiod=21)
        bollinger = ta.BBANDS(dataframe, timeperiod=20)
        dataframe['bb_upper'] = bollinger['upperband']
        dataframe['bb_lower'] = bollinger['lowerband']
        return dataframe

    def populate_entry_trend(self, dataframe, metadata):
        # 2. Regra de entrada técnica validada pelo modelo de IA
        dataframe.loc[
            (dataframe['rsi'] < 35) & 
            (dataframe['close'] > dataframe['ema9']) & 
            (dataframe['volume'] > 0),
            'enter_long'] = 1
        return dataframe`
  },
  {
    id: 'ai-stock-dashboard',
    name: 'ai-stock-dashboard',
    fullName: 'ErikThiart/ai-stock-dashboard',
    stars: 2150,
    forks: 480,
    description:
      'Dashboard completo de bolsa de valores com IA e dados reais do Yahoo Finance. Aplica Random Forest com 30+ features técnicas e gera insights analíticos em linguagem natural.',
    url: 'https://github.com/ErikThiart/ai-stock-dashboard',
    primaryLanguage: 'Python / JavaScript',
    category: 'Machine Learning Ensemble',
    dataSources: ['Yahoo Finance (yfinance)', 'Alpha Vantage'],
    technicalIndicators: ['RSI', 'MACD', 'SMA 20/50/200', 'Bollinger Bands', 'ATR', 'On-Balance Volume (OBV)', 'Stochastic Oscillator'],
    aiArchitecture:
      'Random Forest Classifier treinado em 30+ indicadores técnicos de dados reais, combinado com geração de relatórios de mercado via LLM para explicar o racional técnico.',
    highlights: [
      'Engine de dados reais com suporte a múltiplos timeframes (1D, 1W, 1M)',
      'Geração de probabilidades de alta/baixa com Random Forest calibrado',
      'Resumo automático dos indicadores técnicos em linguagem clara',
      'Interface web interativa com gráficos de candlestick'
    ],
    installSnippet: `git clone https://github.com/ErikThiart/ai-stock-dashboard.git
cd ai-stock-dashboard
pip install -r requirements.txt
python app.py`,
    codeSnippet: `# Extração de features técnicas com Random Forest:
import yfinance as yf
from sklearn.ensemble import RandomForestClassifier

# 1. Obter dados reais de mercado
stock = yf.Ticker("AAPL")
df = stock.history(period="1y")

# 2. Engenharia de features técnicas
df['RSI'] = compute_rsi(df['Close'], 14)
df['SMA_20'] = df['Close'].rolling(20).mean()
df['BB_Upper'], df['BB_Lower'] = compute_bollinger(df['Close'])

# 3. Treinar classificador preditivo
features = ['RSI', 'SMA_20', 'Volume', 'Price_Change']
rf = RandomForestClassifier(n_estimators=100)
rf.fit(X_train[features], y_train)`
  },
  {
    id: 'daily-stock-analysis',
    name: 'daily_stock_analysis',
    fullName: 'ZhuLinsen/daily_stock_analysis',
    stars: 4900,
    forks: 890,
    description:
      'Analista de ações automatizado acionado por LLMs e executado via GitHub Actions gratuitas. Varre watchlists de ativos reais, coleta cotações do dia, calcula indicadores técnicos e envia relatórios diários de Compra/Venda.',
    url: 'https://github.com/ZhuLinsen/daily_stock_analysis',
    primaryLanguage: 'Python',
    category: 'Multi-Agent LLM',
    dataSources: ['Yahoo Finance', 'EastMoney', 'Alpha Vantage', 'News APIs'],
    technicalIndicators: ['K-line Patterns', 'RSI', 'MACD', 'Moving Average Crosses', 'Volume Spikes'],
    aiArchitecture:
      'Pipeline de IA com LLMs (Gemini / Claude / DeepSeek) que lê as séries temporais do dia, notícias de última hora e emite parecer técnico fundamentado.',
    highlights: [
      'Execução 100% gratuita através de agendador GitHub Actions diário',
      'Envio automático de relatórios para Telegram, Discord, WeChat ou Email',
      'Score consolidado de análise técnica + momentum de notícias',
      'Fácil customização de carteiras e ativos monitorados'
    ],
    installSnippet: `git clone https://github.com/ZhuLinsen/daily_stock_analysis.git
cd daily_stock_analysis
pip install -r requirements.txt
# Configure sua chave de API e rode:
python main.py`,
    codeSnippet: `# Fluxo de análise técnica diária:
from src.data_fetcher import get_daily_stock_data
from src.technical import calculate_indicators
from src.ai_analyst import generate_stock_report

# 1. Pega velas do dia e calcula indicadores
data = get_daily_stock_data("PETR4.SA")
indicators = calculate_indicators(data)

# 2. Chama a IA para gerar relatório técnico com dados reais
report = generate_stock_report(ticker="PETR4.SA", indicators=indicators)
print(report["recommendation"]) # ex: "COMPRA - RSI em sobrevenda com divergência de alta"`
  },
  {
    id: 'stock-prediction-models',
    name: 'Stock-Prediction-Models',
    fullName: 'edward-d-dong/Stock-Prediction-Models',
    stars: 7600,
    forks: 2300,
    description:
      'Coleção abrangente com mais de 20 modelos de Deep Learning, Séries Temporais e Aprendizado por Reforço aplicados à previsão técnica de ações reais.',
    url: 'https://github.com/edward-d-dong/Stock-Prediction-Models',
    primaryLanguage: 'Python / Jupyter',
    category: 'Deep Learning / Transformers',
    dataSources: ['Yahoo Finance (yfinance)', 'CSV Historical Feeds'],
    technicalIndicators: ['Rolling Volatility', 'Moving Averages', 'Lagged Returns', 'Price Oscillators'],
    aiArchitecture:
      'Compara arquiteturas como LSTM, Bidirectional LSTM, GRU, Transformer, Seq2Seq com Attention, CNN-LSTM e Deep Q-Networks.',
    highlights: [
      'Notebooks práticos demonstrando treinamento passo a passo',
      'Backtesting visual de estratégias técnicas derivadas dos modelos',
      'Excelente material de estudo para implementação de redes neurais quantitativas'
    ],
    installSnippet: `git clone https://github.com/edward-d-dong/Stock-Prediction-Models.git
cd Stock-Prediction-Models
jupyter notebook`,
    codeSnippet: `# Exemplo de previsão técnica com LSTM em dados reais:
import yfinance as yf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout

df = yf.download('AAPL', start='2020-01-01', end='2024-01-01')
# Normalização e janelamento temporal (60 dias)
# Modelo de Deep Learning treinado para prever o próximo fechamento`
  },
  {
    id: 'openbb-terminal',
    name: 'OpenBB',
    fullName: 'OpenBB-finance/OpenBB',
    stars: 37500,
    forks: 3400,
    description:
      'A principal plataforma open-source de pesquisa financeira do mundo (conhecida como a alternativa open-source ao Bloomberg Terminal). Contém módulos avançados de análise técnica e integração com IA.',
    url: 'https://github.com/OpenBB-finance/OpenBB',
    primaryLanguage: 'Python / TypeScript',
    category: 'Algorithmic Bot & TA',
    dataSources: ['Yahoo Finance', 'Polygon.io', 'Alpha Vantage', 'Tiingo', 'Federal Reserve (FRED)', 'B3 Data'],
    technicalIndicators: ['Todos os 100+ indicadores de TA-Lib e Pandas-TA', 'Fibonacci Retracements', 'Ichimoku', 'SuperTrend', 'Volume Delta'],
    aiArchitecture:
      'OpenBB Copilot e agentes LangChain integrados ao OpenBB Platform SDK, permitindo consultas em linguagem natural que executam pipelines técnicos com dados reais.',
    highlights: [
      'Acesso unificado a dezenas de provedores de dados financeiros reais',
      'SDK completo para Python e extensão para React/TypeScript',
      'Suporte a ações dos EUA, B3 (Brasil), commodities, forex e cripto'
    ],
    installSnippet: `pip install openbb
# Abrir terminal interativo ou usar via SDK em Python
python -c "from openbb import obb; print(obb.equity.price.historical('AAPL'))"`,
    codeSnippet: `# Usando o SDK da OpenBB para Análise Técnica com dados reais:
from openbb import obb

# 1. Pega dados históricos reais
data = obb.equity.price.historical("VALE3.SA", provider="yfinance")

# 2. Calcula indicadores técnicos com 1 linha
rsi_data = obb.technical.rsi(data=data, length=14)
macd_data = obb.technical.macd(data=data, fast=12, slow=26, signal=9)
bbands_data = obb.technical.bbands(data=data, length=20, std=2)`
  }
];
