import React, { useState, useEffect } from 'react';

interface AssetLogoProps {
  symbol: string;
  name?: string;
  size?: number;
  className?: string;
}

// Official brand colors for instant fallback & offline mode
const BRAND_COLORS: Record<string, { bg: string; text: string }> = {
  NVDA: { bg: '#76B900', text: '#0B1200' },
  AAPL: { bg: '#E2E8F0', text: '#0F172A' },
  MSFT: { bg: '#00A4EF', text: '#FFFFFF' },
  AMZN: { bg: '#FF9900', text: '#0F172A' },
  GOOGL: { bg: '#4285F4', text: '#FFFFFF' },
  GOOG: { bg: '#4285F4', text: '#FFFFFF' },
  META: { bg: '#0866FF', text: '#FFFFFF' },
  TSLA: { bg: '#E31937', text: '#FFFFFF' },
  AMD: { bg: '#ED1C24', text: '#FFFFFF' },
  INTC: { bg: '#0071C5', text: '#FFFFFF' },
  AVGO: { bg: '#CC092F', text: '#FFFFFF' },
  TSM: { bg: '#B91C1C', text: '#FFFFFF' },
  PLTR: { bg: '#1E293B', text: '#FFFFFF' },
  NFLX: { bg: '#E50914', text: '#FFFFFF' },
  SPOT: { bg: '#1DB954', text: '#0B1200' },
  COIN: { bg: '#0052FF', text: '#FFFFFF' },
  MSTR: { bg: '#D9232E', text: '#FFFFFF' },
  PYPL: { bg: '#003087', text: '#FFFFFF' },
  SOFI: { bg: '#00A2C7', text: '#FFFFFF' },
  HOOD: { bg: '#00C805', text: '#052E16' },
  UBER: { bg: '#111827', text: '#FFFFFF' },
  ABNB: { bg: '#FF5A5F', text: '#FFFFFF' },
  SBUX: { bg: '#00704A', text: '#FFFFFF' },
  NKE: { bg: '#111827', text: '#FFFFFF' },
  WMT: { bg: '#0071CE', text: '#FFFFFF' },
  KO: { bg: '#F40009', text: '#FFFFFF' },
  JPM: { bg: '#117ACA', text: '#FFFFFF' },
  V: { bg: '#1A1F71', text: '#FFFFFF' },
  MA: { bg: '#EB001B', text: '#FFFFFF' },
  LLY: { bg: '#D52B1E', text: '#FFFFFF' },
  XOM: { bg: '#ED1B2D', text: '#FFFFFF' },
  CVX: { bg: '#0054A4', text: '#FFFFFF' },
  SPY: { bg: '#10B981', text: '#022C22' },
  QQQ: { bg: '#6366F1', text: '#FFFFFF' },
  NU: { bg: '#820AD1', text: '#FFFFFF' },
  MELI: { bg: '#FFE600', text: '#0F172A' },
  PBR: { bg: '#008542', text: '#FFFFFF' },
  'PETR4.SA': { bg: '#008542', text: '#FFFFFF' },
  VALE: { bg: '#007E7A', text: '#FFFFFF' },
  'VALE3.SA': { bg: '#007E7A', text: '#FFFFFF' },
  ITUB: { bg: '#EC7000', text: '#FFFFFF' },
  'ITUB4.SA': { bg: '#EC7000', text: '#FFFFFF' },
  BBD: { bg: '#CC092F', text: '#FFFFFF' },
  'BBDC4.SA': { bg: '#CC092F', text: '#FFFFFF' },
  'BBAS3.SA': { bg: '#FACC15', text: '#1E3A8A' },
  'WEGE3.SA': { bg: '#00579D', text: '#FFFFFF' },
  'MGLU3.SA': { bg: '#0086FF', text: '#FFFFFF' },
  'BTC-USD': { bg: '#F7931A', text: '#FFFFFF' },
  'ETH-USD': { bg: '#627EEA', text: '#FFFFFF' },
  'SOL-USD': { bg: '#9945FF', text: '#FFFFFF' },
  'BNB-USD': { bg: '#F3BA2F', text: '#0F172A' },
  'XRP-USD': { bg: '#23292F', text: '#FFFFFF' },
  'ADA-USD': { bg: '#0033AD', text: '#FFFFFF' },
  'DOGE-USD': { bg: '#C2A633', text: '#FFFFFF' },
  'AVAX-USD': { bg: '#E84142', text: '#FFFFFF' },
  'LINK-USD': { bg: '#2A5ADA', text: '#FFFFFF' },
};

const PALETTE = [
  { bg: '#0EA5E9', text: '#FFFFFF' },
  { bg: '#10B981', text: '#022C22' },
  { bg: '#6366F1', text: '#FFFFFF' },
  { bg: '#F59E0B', text: '#0F172A' },
  { bg: '#EC4899', text: '#FFFFFF' },
  { bg: '#8B5CF6', text: '#FFFFFF' },
  { bg: '#14B8A6', text: '#042F2E' },
  { bg: '#3B82F6', text: '#FFFFFF' },
];

function getFallbackStyle(symbol: string): { bg: string; text: string } {
  const sym = (symbol || 'ST').toUpperCase().trim();
  if (BRAND_COLORS[sym]) return BRAND_COLORS[sym];
  let hash = 0;
  for (let i = 0; i < sym.length; i++) {
    hash = (hash * 31 + sym.charCodeAt(i)) | 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

function getLogoUrl(symbol: string): { url: string | null; isCrypto: boolean } {
  const sym = (symbol || '').toUpperCase().trim();
  if (!sym) return { url: null, isCrypto: false };

  // Crypto pairs (e.g., BTC-USD, ETH-USD, SOL-USD)
  if (sym.endsWith('-USD')) {
    const coin = sym.replace('-USD', '').toLowerCase();
    return {
      url: `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/32/color/${coin}.png`,
      isCrypto: true,
    };
  }

  // B3 Brazil equities (e.g., PETR4.SA, VALE3.SA, ITUB4.SA)
  if (sym.endsWith('.SA')) {
    const b3Ticker = sym.replace('.SA', '');
    return {
      url: `https://icons.brapi.dev/icons/${encodeURIComponent(b3Ticker)}.svg`,
      isCrypto: false,
    };
  }

  // US stocks, ETFs, and ADRs
  const cleanUs = sym.replace('-', '.');
  return {
    url: `https://financialmodelingprep.com/image-stock/${encodeURIComponent(cleanUs)}.png`,
    isCrypto: false,
  };
}

function getShortLabel(symbol: string): string {
  const clean = (symbol || 'ST')
    .toUpperCase()
    .replace('.SA', '')
    .replace('-USD', '')
    .replace(/[^A-Z0-9]/g, '');
  if (clean.length <= 2) return clean;
  if (clean.length === 3) return clean.slice(0, 2);
  return clean.slice(0, 2);
}

export const AssetLogo: React.FC<AssetLogoProps> = ({
  symbol,
  name,
  size = 20,
  className = '',
}) => {
  const sym = (symbol || '').toUpperCase().trim();
  const { url, isCrypto } = getLogoUrl(sym);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(url ? 'loading' : 'error');

  useEffect(() => {
    setStatus(url ? 'loading' : 'error');
  }, [url]);

  const fallback = getFallbackStyle(sym);
  const label = getShortLabel(sym);
  const fontSize = Math.max(8, Math.round(size * 0.42));

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${
        isCrypto ? 'rounded-full' : 'rounded-md'
      } ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: status === 'loaded' ? (isCrypto ? 'transparent' : '#ffffff') : fallback.bg,
      }}
      title={name ? `${sym} • ${name}` : sym}
    >
      {/* Instant crisp brand monogram fallback (shown while loading or offline) */}
      {status !== 'loaded' && (
        <span
          className="font-mono font-black leading-none tracking-tighter"
          style={{ color: fallback.text, fontSize }}
        >
          {label}
        </span>
      )}

      {/* Official asset logo image */}
      {url && status !== 'error' && (
        <img
          src={url}
          alt={sym}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`w-full h-full object-contain transition-opacity duration-200 ${
            isCrypto ? '' : 'p-[1.5px]'
          } ${status === 'loaded' ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}
        />
      )}
    </span>
  );
};
