import { Candle, CalculatedIndicators, MACDResult, BollingerBandsResult } from '../types/stock';

/**
 * Calculates Simple Moving Average (SMA)
 */
export function calculateSMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null);
    } else {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j];
      }
      result.push(Number((sum / period).toFixed(2)));
    }
  }
  return result;
}

/**
 * Calculates Exponential Moving Average (EMA)
 */
export function calculateEMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  const k = 2 / (period + 1);
  let previousEMA: number = 0;

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null);
    } else if (i === period - 1) {
      // First EMA is SMA
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j];
      }
      previousEMA = sum / period;
      result.push(Number(previousEMA.toFixed(2)));
    } else {
      const currentEMA: number = data[i] * k + previousEMA * (1 - k);
      previousEMA = currentEMA;
      result.push(Number(currentEMA.toFixed(2)));
    }
  }
  return result;
}

/**
 * Calculates Relative Strength Index (RSI - 14)
 */
export function calculateRSI(closes: number[], period: number = 14): (number | null)[] {
  const rsi: (number | null)[] = [];
  if (closes.length <= period) {
    return closes.map(() => null);
  }

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  for (let i = 0; i < period; i++) {
    rsi.push(null);
  }

  let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let currentRsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);
  rsi.push(Number(currentRsi.toFixed(1)));

  for (let i = period + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    currentRsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);
    rsi.push(Number(currentRsi.toFixed(1)));
  }

  return rsi;
}

/**
 * Calculates Moving Average Convergence Divergence (MACD 12, 26, 9)
 */
export function calculateMACD(
  closes: number[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
): MACDResult {
  const fastEMA = calculateEMA(closes, fastPeriod);
  const slowEMA = calculateEMA(closes, slowPeriod);

  const macdLine: (number | null)[] = [];
  for (let i = 0; i < closes.length; i++) {
    if (fastEMA[i] !== null && slowEMA[i] !== null) {
      macdLine.push(Number(((fastEMA[i] as number) - (slowEMA[i] as number)).toFixed(2)));
    } else {
      macdLine.push(null);
    }
  }

  // Signal line is 9-period EMA of MACD Line
  const validMacdValues: number[] = [];
  const validIndices: number[] = [];
  for (let i = 0; i < macdLine.length; i++) {
    if (macdLine[i] !== null) {
      validMacdValues.push(macdLine[i] as number);
      validIndices.push(i);
    }
  }

  const signalSub = calculateEMA(validMacdValues, signalPeriod);
  const signalLine: (number | null)[] = new Array(macdLine.length).fill(null);
  const histogram: (number | null)[] = new Array(macdLine.length).fill(null);

  for (let j = 0; j < signalSub.length; j++) {
    const originalIndex = validIndices[j];
    signalLine[originalIndex] = signalSub[j];
    if (macdLine[originalIndex] !== null && signalSub[j] !== null) {
      histogram[originalIndex] = Number(
        ((macdLine[originalIndex] as number) - (signalSub[j] as number)).toFixed(2)
      );
    }
  }

  // Find latest valid
  let latestLine = 0;
  let latestSignal = 0;
  let latestHist = 0;

  for (let i = histogram.length - 1; i >= 0; i--) {
    if (histogram[i] !== null && signalLine[i] !== null && macdLine[i] !== null) {
      latestLine = macdLine[i] as number;
      latestSignal = signalLine[i] as number;
      latestHist = histogram[i] as number;
      break;
    }
  }

  const crossover: 'BULLISH' | 'BEARISH' | 'NEUTRAL' =
    latestHist > 0 && latestLine > latestSignal
      ? 'BULLISH'
      : latestHist < 0 && latestLine < latestSignal
      ? 'BEARISH'
      : 'NEUTRAL';

  return {
    macdLine,
    signalLine,
    histogram,
    latest: {
      line: latestLine,
      signal: latestSignal,
      hist: latestHist,
      crossover,
    },
  };
}

/**
 * Calculates Bollinger Bands (20, 2)
 */
export function calculateBollingerBands(
  closes: number[],
  period: number = 20,
  multiplier: number = 2
): BollingerBandsResult {
  const sma = calculateSMA(closes, period);
  const upper: (number | null)[] = [];
  const middle = sma;
  const lower: (number | null)[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (sma[i] === null) {
      upper.push(null);
      lower.push(null);
    } else {
      let sumVariance = 0;
      for (let j = 0; j < period; j++) {
        sumVariance += Math.pow(closes[i - j] - (sma[i] as number), 2);
      }
      const stdDev = Math.sqrt(sumVariance / period);
      upper.push(Number(((sma[i] as number) + multiplier * stdDev).toFixed(2)));
      lower.push(Number(((sma[i] as number) - multiplier * stdDev).toFixed(2)));
    }
  }

  const lastIdx = closes.length - 1;
  const lastPrice = closes[lastIdx] || 0;
  const lastUpper = upper[lastIdx] ?? lastPrice * 1.05;
  const lastMiddle = middle[lastIdx] ?? lastPrice;
  const lastLower = lower[lastIdx] ?? lastPrice * 0.95;

  const bandwidth = lastMiddle !== 0 ? ((lastUpper - lastLower) / lastMiddle) * 100 : 0;
  const percentB =
    lastUpper !== lastLower ? ((lastPrice - lastLower) / (lastUpper - lastLower)) * 100 : 50;

  return {
    upper,
    middle,
    lower,
    latest: {
      upper: Number(lastUpper.toFixed(2)),
      middle: Number(lastMiddle.toFixed(2)),
      lower: Number(lastLower.toFixed(2)),
      percentB: Number(percentB.toFixed(1)),
      bandwidth: Number(bandwidth.toFixed(2)),
    },
  };
}

/**
 * Calculates Average True Range (ATR 14)
 */
export function calculateATR(candles: Candle[], period: number = 14): number {
  if (candles.length < 2) return 0;
  const trueRanges: number[] = [];

  for (let i = 1; i < candles.length; i++) {
    const high = candles[i].high;
    const low = candles[i].low;
    const prevClose = candles[i - 1].close;

    const tr = Math.max(high - low, Math.abs(high - prevClose), Math.abs(low - prevClose));
    trueRanges.push(tr);
  }

  if (trueRanges.length < period) {
    const avg = trueRanges.reduce((acc, v) => acc + v, 0) / (trueRanges.length || 1);
    return Number(avg.toFixed(2));
  }

  let atr = trueRanges.slice(0, period).reduce((acc, v) => acc + v, 0) / period;
  for (let i = period; i < trueRanges.length; i++) {
    atr = (atr * (period - 1) + trueRanges[i]) / period;
  }
  return Number(atr.toFixed(2));
}

/**
 * Identifies key Support and Resistance levels from recent local extremes
 */
export function calculateSupportResistance(candles: Candle[]): {
  support: number;
  resistance: number;
} {
  if (candles.length < 5) {
    const last = candles[candles.length - 1]?.close || 100;
    return { support: Number((last * 0.95).toFixed(2)), resistance: Number((last * 1.05).toFixed(2)) };
  }

  const recent = candles.slice(-40);
  const currentPrice = candles[candles.length - 1].close;

  // Local swing lows and swing highs
  const lows = recent.map((c) => c.low).sort((a, b) => a - b);
  const highs = recent.map((c) => c.high).sort((a, b) => b - a);

  // Filter support below current price
  const supportsBelow = lows.filter((l) => l < currentPrice);
  const resistancesAbove = highs.filter((h) => h > currentPrice);

  const support = supportsBelow.length > 0 ? supportsBelow[supportsBelow.length - 1] : lows[0];
  const resistance = resistancesAbove.length > 0 ? resistancesAbove[resistancesAbove.length - 1] : highs[0];

  return {
    support: Number(support.toFixed(2)),
    resistance: Number(resistance.toFixed(2)),
  };
}

/**
 * Detects candlestick patterns on the most recent candles
 */
export function detectCandlePattern(candles: Candle[]): string {
  if (candles.length < 3) return 'Padrão neutro';
  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2];

  const body = Math.abs(last.close - last.open);
  const range = last.high - last.low;
  const isBullish = last.close > last.open;
  const prevIsBearish = prev.close < prev.open;

  // Doji
  if (range > 0 && body / range < 0.1) {
    return 'Doji (Indecisão no topo/fundo)';
  }

  // Hammer / Martelo
  const lowerShadow = isBullish ? last.open - last.low : last.close - last.low;
  const upperShadow = isBullish ? last.high - last.close : last.high - last.open;
  if (range > 0 && lowerShadow > body * 2 && upperShadow < body * 0.5) {
    return 'Martelo (Possível Reversão de Alta)';
  }

  // Shooting Star / Estrela Cadente
  if (range > 0 && upperShadow > body * 2 && lowerShadow < body * 0.5) {
    return 'Estrela Cadente (Pressão Vendedora)';
  }

  // Engolfo de Alta
  if (
    isBullish &&
    prevIsBearish &&
    last.open <= prev.close &&
    last.close >= prev.open &&
    body > Math.abs(prev.close - prev.open)
  ) {
    return 'Engolfo de Alta (Bullish Engulfing)';
  }

  // Engolfo de Baixa
  if (
    !isBullish &&
    !prevIsBearish &&
    last.open >= prev.close &&
    last.close <= prev.open &&
    body > Math.abs(prev.close - prev.open)
  ) {
    return 'Engolfo de Baixa (Bearish Engulfing)';
  }

  return isBullish ? 'Candle de Alta (Continuidade)' : 'Candle de Baixa (Pressão)';
}

/**
 * Master calculation function
 */
export function calculateAllIndicators(candles: Candle[]): CalculatedIndicators {
  const closes = candles.map((c) => c.close);
  const lastPrice = closes[closes.length - 1] || 100;

  const sma20 = calculateSMA(closes, 20);
  const sma50 = calculateSMA(closes, 50);
  const sma200 = calculateSMA(closes, 200);
  const ema9 = calculateEMA(closes, 9);
  const ema21 = calculateEMA(closes, 21);
  const rsi = calculateRSI(closes, 14);
  const macd = calculateMACD(closes, 12, 26, 9);
  const bb = calculateBollingerBands(closes, 20, 2);
  const atr = calculateATR(candles, 14);
  const { support, resistance } = calculateSupportResistance(candles);
  const candlePattern = detectCandlePattern(candles);

  const lastIdx = closes.length - 1;

  const avgRecent = (count: number): number => {
    if (closes.length === 0) return Number(lastPrice.toFixed(2));
    const slice = closes.slice(-Math.min(count, closes.length));
    const sum = slice.reduce((acc, v) => acc + v, 0);
    return Number((sum / slice.length).toFixed(2));
  };

  return {
    sma20,
    sma50,
    sma200,
    ema9,
    ema21,
    rsi,
    macd,
    bb,
    atr: atr || Number((lastPrice * 0.022).toFixed(2)),
    support,
    resistance,
    latest: {
      price: lastPrice,
      sma20: sma20[lastIdx] ?? avgRecent(20),
      sma50: sma50[lastIdx] ?? avgRecent(50),
      sma200: sma200[lastIdx] ?? avgRecent(200),
      ema9: ema9[lastIdx] ?? avgRecent(9),
      ema21: ema21[lastIdx] ?? avgRecent(21),
      rsi: rsi[lastIdx] ?? 34.5,
      atr: atr || Number((lastPrice * 0.022).toFixed(2)),
      support,
      resistance,
      candlePattern,
    },
  };
}
