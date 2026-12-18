import React, { useState } from 'react';

interface AppLogoProps {
  className?: string;
  size?: number;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  className = '',
  size = 38,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className={`shrink-0 rounded-xl shadow-md shadow-emerald-500/20 ${className}`}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Swing Trade AI Logo"
      >
        <defs>
          <linearGradient id="stBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="stCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="114"
          height="114"
          rx="26"
          fill="#090d1f"
          stroke="url(#stBorderGrad)"
          strokeWidth="3.5"
        />
        {/* Candlestick 1 (Red) */}
        <line x1="30" y1="48" x2="30" y2="86" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="25" y="56" width="10" height="22" rx="2.5" fill="#f43f5e" />
        {/* Candlestick 2 (Cyan) */}
        <line x1="50" y1="40" x2="50" y2="80" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="45" y="50" width="10" height="19" rx="2.5" fill="#06b6d4" />
        {/* Candlestick 3 (Green) */}
        <line x1="70" y1="26" x2="70" y2="74" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="65" y="34" width="10" height="30" rx="2.5" fill="#10b981" />
        {/* Candlestick 4 (Green) */}
        <line x1="90" y1="18" x2="90" y2="62" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="85" y="24" width="10" height="28" rx="2.5" fill="#10b981" />
        {/* Upward AI Signal Curve */}
        <path
          d="M 22 78 C 48 70, 66 44, 96 24"
          fill="none"
          stroke="url(#stCurveGrad)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="96" cy="24" r="6" fill="#10b981" />
        <circle cx="96" cy="24" r="3" fill="#ffffff" />
      </svg>
    );
  }

  return (
    <img
      src="./pwa-192x192.png"
      alt="Swing Trade AI"
      width={size}
      height={size}
      onError={() => setImgFailed(true)}
      className={`shrink-0 rounded-xl object-cover shadow-md shadow-emerald-500/20 ring-1 ring-emerald-400/30 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
