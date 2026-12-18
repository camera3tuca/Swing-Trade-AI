export interface Candle {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface StockData {
  symbol: string;
  shortName: string;
  currency: string;
  exchangeName: string;
  regularMarketPrice: number;
  previousClose: number;
  regularMarketDayHigh?: number;
  regularMarketDayLow?: number;
  candles: Candle[];
  isSimulatedFallback?: boolean;
}

export interface MarketQuote {
  symbol: string;
  price: number;
  previousClose: number;
  change: number;
  changePercent: number;
  dayHigh?: number;
  dayLow?: number;
  volume?: number;
  updatedAt?: number | string;
}

export interface MACDResult {
  macdLine: (number | null)[];
  signalLine: (number | null)[];
  histogram: (number | null)[];
  latest: {
    line: number;
    signal: number;
    hist: number;
    crossover: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  };
}

export interface BollingerBandsResult {
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
  latest: {
    upper: number;
    middle: number;
    lower: number;
    percentB: number;
    bandwidth: number;
  };
}

export interface CalculatedIndicators {
  sma20: (number | null)[];
  sma50: (number | null)[];
  sma200: (number | null)[];
  ema9: (number | null)[];
  ema21: (number | null)[];
  rsi: (number | null)[];
  macd: MACDResult;
  bb: BollingerBandsResult;
  atr: number;
  support: number;
  resistance: number;
  latest: {
    price: number;
    sma20: number | null;
    sma50: number | null;
    sma200: number | null;
    ema9: number | null;
    ema21: number | null;
    rsi: number | null;
    atr: number;
    support: number;
    resistance: number;
    candlePattern?: string;
  };
}

export interface KeySignal {
  indicator: string;
  interpretation: string;
  signal: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
}

export interface PriceTargets {
  support1: number | string;
  support2: number | string;
  resistance1: number | string;
  resistance2: number | string;
  suggestedEntry: number | string;
  stopLoss: number | string;
  takeProfit1: number | string;
  takeProfit2: number | string;
  riskRewardRatio: string;
}

export interface AIAnalysisResult {
  overallVerdict: 'COMPRA FORTE' | 'COMPRA' | 'NEUTRO' | 'VENDA' | 'VENDA FORTE' | string;
  confidenceScore: number | string;
  trendClassification: string;
  executiveSummary: string;
  keySignals: KeySignal[];
  priceTargets: PriceTargets;
  openSourceModelRelevance?: {
    recommendedRepo: string;
    rationale: string;
  };
  risksAndCatalysts: string[];
  modelSource?: string;
}

export interface GitHubRepo {
  id: string;
  name: string;
  fullName: string;
  stars: number;
  forks: number;
  description: string;
  url: string;
  primaryLanguage: string;
  category: 'Multi-Agent LLM' | 'Reinforcement Learning' | 'Deep Learning / Transformers' | 'Algorithmic Bot & TA' | 'Machine Learning Ensemble';
  dataSources: string[];
  technicalIndicators: string[];
  aiArchitecture: string;
  highlights: string[];
  installSnippet: string;
  codeSnippet: string;
}
