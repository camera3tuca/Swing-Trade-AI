import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const outputDir = path.resolve('public');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 1. APP ICON SVG (512x512)
function getAppIconSvg(): string {
  return `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0B0F19" />
        <stop offset="50%" stop-color="#070D18" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>

      <linearGradient id="primaryGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10B981" />
        <stop offset="50%" stop-color="#06B6D4" />
        <stop offset="100%" stop-color="#3B82F6" />
      </linearGradient>

      <linearGradient id="candleUp" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#34D399" />
        <stop offset="100%" stop-color="#059669" />
      </linearGradient>

      <linearGradient id="candleDown" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F43F5E" />
        <stop offset="100%" stop-color="#BE123C" />
      </linearGradient>

      <linearGradient id="lineTrend" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#06B6D4" />
        <stop offset="60%" stop-color="#10B981" />
        <stop offset="100%" stop-color="#38BDF8" />
      </linearGradient>

      <radialGradient id="radialAura" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stop-color="#10B981" stop-opacity="0.25" />
        <stop offset="50%" stop-color="#06B6D4" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#0B0F19" stop-opacity="0" />
      </radialGradient>

      <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="12" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>

      <filter id="shadowHeavy" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.6" />
      </filter>
    </defs>

    <!-- Background Square (512x512) -->
    <rect width="512" height="512" fill="url(#bgGrad)" />
    
    <!-- Tech Grid Lines -->
    <path d="M 64 0 L 64 512 M 128 0 L 128 512 M 192 0 L 192 512 M 256 0 L 256 512 M 320 0 L 320 512 M 384 0 L 384 512 M 448 0 L 448 512" stroke="#1E293B" stroke-width="1" stroke-opacity="0.4" />
    <path d="M 0 64 L 512 64 M 0 128 L 512 128 M 0 192 L 512 192 M 0 256 L 512 256 M 0 320 L 512 320 M 0 384 L 512 384 M 0 448 L 512 448" stroke="#1E293B" stroke-width="1" stroke-opacity="0.4" />

    <!-- Center Aura -->
    <circle cx="256" cy="240" r="180" fill="url(#radialAura)" />

    <!-- Inner Badge Base -->
    <rect x="64" y="64" width="384" height="384" rx="88" fill="#0B132B" fill-opacity="0.65" stroke="url(#primaryGlow)" stroke-width="3.5" filter="url(#shadowHeavy)" />

    <!-- Candlestick 1: Pullback Dip (Red) -->
    <line x1="150" y1="210" x2="150" y2="340" stroke="#F43F5E" stroke-width="3" stroke-linecap="round" />
    <rect x="138" y="235" width="24" height="75" rx="5" fill="url(#candleDown)" />

    <!-- Candlestick 2: Reversal Transition (Cyan) -->
    <line x1="220" y1="180" x2="220" y2="330" stroke="#06B6D4" stroke-width="3" stroke-linecap="round" />
    <rect x="208" y="220" width="24" height="60" rx="5" fill="#06B6D4" />

    <!-- Candlestick 3: Strong Breakout Swing Candle (Bright Emerald) -->
    <line x1="290" y1="120" x2="290" y2="290" stroke="#10B981" stroke-width="3" stroke-linecap="round" />
    <rect x="278" y="145" width="24" height="110" rx="5" fill="url(#candleUp)" filter="url(#glowEffect)" />

    <!-- Candlestick 4: High Momentum Expansion (Sky Blue) -->
    <line x1="360" y1="85" x2="360" y2="250" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" />
    <rect x="348" y="105" width="24" height="100" rx="5" fill="url(#candleUp)" />

    <!-- Upward Trendline Pulse -->
    <path d="M 120 320 Q 210 290 280 200 T 395 105" stroke="url(#lineTrend)" stroke-width="8" stroke-linecap="round" fill="none" filter="url(#glowEffect)" />

    <!-- AI Pulse Node at Peak -->
    <circle cx="395" cy="105" r="14" fill="#10B981" filter="url(#glowEffect)" />
    <circle cx="395" cy="105" r="8" fill="#FFFFFF" />

    <!-- AI Network nodes & connections -->
    <circle cx="150" cy="272" r="4.5" fill="#FFFFFF" />
    <circle cx="220" cy="250" r="5" fill="#38BDF8" />
    <circle cx="290" cy="200" r="5.5" fill="#34D399" />

    <!-- Tactical Target Arrow / Signal Indicator -->
    <g transform="translate(365, 80) scale(0.9)">
      <polygon points="12,0 24,24 0,24" fill="#38BDF8" />
    </g>

    <!-- Bottom Typography Badge (English) -->
    <rect x="140" y="380" width="232" height="38" rx="19" fill="#030712" stroke="#1E293B" stroke-width="1.5" />
    <text x="256" y="405" text-anchor="middle" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="16" letter-spacing="3">
      SWING TRADE AI
    </text>
  </svg>`;
}

// 2. FEATURE GRAPHIC SVG (1024x500 - English Global Edition)
function getFeatureGraphicSvg(): string {
  return `<svg width="1024" height="500" viewBox="0 0 1024 500" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fgBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#070A12" />
        <stop offset="40%" stop-color="#0B132B" />
        <stop offset="100%" stop-color="#030712" />
      </linearGradient>

      <linearGradient id="cyanEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#10B981" />
        <stop offset="50%" stop-color="#06B6D4" />
        <stop offset="100%" stop-color="#60A5FA" />
      </linearGradient>

      <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0F172A" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>

      <radialGradient id="auroraLeft" cx="20%" cy="30%" r="50%">
        <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.25" />
        <stop offset="60%" stop-color="#0B132B" stop-opacity="0" />
      </radialGradient>

      <radialGradient id="auroraRight" cx="80%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#10B981" stop-opacity="0.28" />
        <stop offset="70%" stop-color="#070A12" stop-opacity="0" />
      </radialGradient>

      <filter id="fGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>

      <filter id="fCardShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="16" stdDeviation="24" flood-color="#000000" flood-opacity="0.7" />
      </filter>
    </defs>

    <!-- Background -->
    <rect width="1024" height="500" fill="url(#fgBg)" />
    <rect width="1024" height="500" fill="url(#auroraLeft)" />
    <rect width="1024" height="500" fill="url(#auroraRight)" />

    <!-- Grid Lines -->
    <g stroke="#1E293B" stroke-width="1" stroke-opacity="0.35">
      <line x1="0" y1="80" x2="1024" y2="80" />
      <line x1="0" y1="160" x2="1024" y2="160" />
      <line x1="0" y1="240" x2="1024" y2="240" />
      <line x1="0" y1="320" x2="1024" y2="320" />
      <line x1="0" y1="400" x2="1024" y2="400" />
      <line x1="160" y1="0" x2="160" y2="500" />
      <line x1="320" y1="0" x2="320" y2="500" />
      <line x1="480" y1="0" x2="480" y2="500" />
      <line x1="640" y1="0" x2="640" y2="500" />
      <line x1="800" y1="0" x2="800" y2="500" />
      <line x1="960" y1="0" x2="960" y2="500" />
    </g>

    <!-- LEFT SIDE: BRANDING & VALUE PROPOSITION (ENGLISH) -->
    <!-- Partner Tag -->
    <rect x="60" y="55" width="275" height="28" rx="14" fill="#047857" fill-opacity="0.25" stroke="#10B981" stroke-width="1.2" />
    <circle cx="75" cy="69" r="4" fill="#10B981" />
    <text x="88" y="74" fill="#6EE7B7" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="11" letter-spacing="1">
      SCIENCEBIT • QUANTITATIVE RADAR
    </text>

    <!-- Main Title -->
    <text x="60" y="140" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="52" letter-spacing="-1">
      SWING TRADE <tspan fill="url(#cyanEmerald)">AI</tspan>
    </text>

    <!-- Subtitle / Tagline (English) -->
    <text x="60" y="180" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="19">
      Market Dip Screener &amp; AI Technical Terminal
    </text>
    <text x="60" y="210" fill="#94A3B8" font-family="system-ui, -apple-system, sans-serif" font-weight="400" font-size="14">
      Scan oversold Wall Street stocks at key supports with defined profit targets &amp; risk.
    </text>

    <!-- Feature Badges (English) -->
    <g transform="translate(60, 245)">
      <!-- Badge 1 -->
      <g transform="translate(0, 0)">
        <rect width="186" height="34" rx="10" fill="#0F172A" stroke="#334155" stroke-width="1" />
        <circle cx="18" cy="17" r="4" fill="#F43F5E" />
        <text x="32" y="22" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="12">
          Top Day Losers (Dips)
        </text>
      </g>
      <!-- Badge 2 -->
      <g transform="translate(196, 0)">
        <rect width="186" height="34" rx="10" fill="#0F172A" stroke="#334155" stroke-width="1" />
        <circle cx="18" cy="17" r="4" fill="#06B6D4" />
        <text x="32" y="22" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="12">
          Candlestick + RSI + MACD
        </text>
      </g>
      <!-- Badge 3 -->
      <g transform="translate(0, 44)">
        <rect width="186" height="34" rx="10" fill="#0F172A" stroke="#334155" stroke-width="1" />
        <circle cx="18" cy="17" r="4" fill="#10B981" />
        <text x="32" y="22" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="12">
          Entry, Stop &amp; Targets 1/2
        </text>
      </g>
      <!-- Badge 4 -->
      <g transform="translate(196, 44)">
        <rect width="186" height="34" rx="10" fill="#0F172A" stroke="#334155" stroke-width="1" />
        <circle cx="18" cy="17" r="4" fill="#A855F7" />
        <text x="32" y="22" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="12">
          Trader Playbook &amp; Rules
        </text>
      </g>
    </g>

    <!-- Bottom Authority Strip (English) -->
    <g transform="translate(60, 420)">
      <text x="0" y="0" fill="#64748B" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500">
        Google Play Official • Real-Time Market Data • NYSE &amp; NASDAQ Coverage
      </text>
    </g>

    <!-- RIGHT SIDE: LIVE UI SHOWCASE (FLOATING MODERN TERMINAL CARDS) -->
    <g transform="translate(560, 50)" filter="url(#fCardShadow)">
      <!-- Main Dashboard Card -->
      <rect x="0" y="0" width="410" height="390" rx="20" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5" />
      
      <!-- Card Header -->
      <rect x="0" y="0" width="410" height="48" rx="20" fill="#020617" fill-opacity="0.8" />
      <circle cx="24" cy="24" r="6" fill="#F43F5E" />
      <circle cx="42" cy="24" r="6" fill="#FBBF24" />
      <circle cx="60" cy="24" r="6" fill="#10B981" />
      <text x="82" y="29" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="13">
        AAPL • Apple Inc. (Dip-Buying Setup)
      </text>
      <rect x="315" y="14" width="78" height="20" rx="6" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="1" />
      <text x="354" y="28" text-anchor="middle" fill="#34D399" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="10">
        RSI 28.4
      </text>

      <!-- Simulated Candlestick Chart Area -->
      <g transform="translate(20, 65)">
        <rect width="370" height="150" rx="12" fill="#030712" stroke="#1E293B" stroke-width="1" />
        
        <!-- Grid lines in chart -->
        <line x1="0" y1="40" x2="370" y2="40" stroke="#1E293B" stroke-dasharray="3 3" />
        <line x1="0" y1="80" x2="370" y2="80" stroke="#1E293B" stroke-dasharray="3 3" />
        <line x1="0" y1="120" x2="370" y2="120" stroke="#1E293B" stroke-dasharray="3 3" />

        <!-- Red Drop Candlesticks -->
        <line x1="30" y1="30" x2="30" y2="90" stroke="#F43F5E" stroke-width="2" />
        <rect x="23" y="45" width="14" height="35" rx="3" fill="#BE123C" />

        <line x1="60" y1="50" x2="60" y2="115" stroke="#F43F5E" stroke-width="2" />
        <rect x="53" y="65" width="14" height="40" rx="3" fill="#BE123C" />

        <line x1="90" y1="70" x2="90" y2="135" stroke="#F43F5E" stroke-width="2" />
        <rect x="83" y="90" width="14" height="38" rx="3" fill="#BE123C" />

        <!-- Support Base Bounce (Green) -->
        <line x1="120" y1="95" x2="120" y2="140" stroke="#06B6D4" stroke-width="2" />
        <rect x="113" y="105" width="14" height="25" rx="3" fill="#0891B2" />

        <line x1="150" y1="75" x2="150" y2="130" stroke="#10B981" stroke-width="2" />
        <rect x="143" y="85" width="14" height="40" rx="3" fill="#059669" />

        <line x1="180" y1="55" x2="180" y2="120" stroke="#10B981" stroke-width="2" />
        <rect x="173" y="65" width="14" height="48" rx="3" fill="#10B981" />

        <!-- Target Projections -->
        <line x1="210" y1="35" x2="210" y2="100" stroke="#34D399" stroke-width="2" />
        <rect x="203" y="45" width="14" height="50" rx="3" fill="#34D399" />

        <!-- Glow Rebound Trendline -->
        <path d="M 25 55 Q 90 125 150 100 T 260 30" stroke="url(#cyanEmerald)" stroke-width="3" fill="none" filter="url(#fGlow)" />

        <!-- Support Floor Line (English) -->
        <line x1="10" y1="130" x2="280" y2="130" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 4" />
        <text x="290" y="134" fill="#38BDF8" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="9">
          SUPPORT $218.40
        </text>

        <!-- Target Line (English) -->
        <line x1="10" y1="40" x2="280" y2="40" stroke="#10B981" stroke-width="1.5" stroke-dasharray="4 4" />
        <text x="290" y="44" fill="#34D399" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="9">
          TARGET 2 $235.80
        </text>
      </g>

      <!-- AI Strategy Parameters Card Row (English) -->
      <g transform="translate(20, 230)">
        <!-- Box 1: Entry -->
        <rect x="0" y="0" width="85" height="58" rx="8" fill="#030712" stroke="#1E293B" stroke-width="1" />
        <text x="10" y="16" fill="#94A3B8" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600">ENTRY</text>
        <text x="10" y="36" fill="#38BDF8" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">$220.50</text>
        <text x="10" y="50" fill="#64748B" font-family="system-ui, -apple-system, sans-serif" font-size="8">Optimal Dip</text>

        <!-- Box 2: Stop Loss -->
        <rect x="95" y="0" width="85" height="58" rx="8" fill="#030712" stroke="#1E293B" stroke-width="1" />
        <text x="105" y="16" fill="#F87171" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600">STOP LOSS</text>
        <text x="105" y="36" fill="#F43F5E" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">$215.80</text>
        <text x="105" y="50" fill="#991B1B" font-family="system-ui, -apple-system, sans-serif" font-size="8">-2.13% Risk</text>

        <!-- Box 3: Target 1 -->
        <rect x="190" y="0" width="85" height="58" rx="8" fill="#030712" stroke="#1E293B" stroke-width="1" />
        <text x="200" y="16" fill="#34D399" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600">TARGET 1</text>
        <text x="200" y="36" fill="#10B981" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">$228.00</text>
        <text x="200" y="50" fill="#059669" font-family="system-ui, -apple-system, sans-serif" font-size="8">+3.40% Partial</text>

        <!-- Box 4: Risk:Reward -->
        <rect x="285" y="0" width="85" height="58" rx="8" fill="#030712" stroke="#1E293B" stroke-width="1" />
        <text x="295" y="16" fill="#FBBF24" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600">RISK:REWARD</text>
        <text x="295" y="36" fill="#F59E0B" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">1 : 2.8</text>
        <text x="295" y="50" fill="#78350F" font-family="system-ui, -apple-system, sans-serif" font-size="8">Asymmetric</text>
      </g>

      <!-- Bottom Didactic Alert (English) -->
      <g transform="translate(20, 305)">
        <rect width="370" height="42" rx="8" fill="#064E3B" fill-opacity="0.4" stroke="#10B981" stroke-width="1" />
        <circle cx="20" cy="21" r="7" fill="#10B981" />
        <text x="35" y="25" fill="#D1FAE5" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="600">
          💡 AI Verdict: Oversold dip at key support with institutional volume absorption.
        </text>
      </g>
    </g>
  </svg>`;
}

// 3. STORE SCREENSHOT 1: SCREENER / RADAR (1080x1920 - English Global Edition)
function getScreenshot1Svg(): string {
  return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ss1Bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#020617" />
        <stop offset="35%" stop-color="#0F172A" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
      <linearGradient id="glowG" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#10B981" />
        <stop offset="100%" stop-color="#06B6D4" />
      </linearGradient>
    </defs>

    <rect width="1080" height="1920" fill="url(#ss1Bg)" />

    <!-- TOP MARKETING HEADER (ENGLISH) -->
    <g transform="translate(80, 100)">
      <rect width="300" height="46" rx="23" fill="#10B981" fill-opacity="0.15" stroke="#10B981" stroke-width="2" />
      <text x="150" y="30" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="18" letter-spacing="2">
        MARKET DIP SCREENER
      </text>

      <text x="0" y="115" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="52" letter-spacing="-1">
        Track High-Probability Swing Setups
      </text>
      <text x="0" y="165" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="44">
        Across Wall Street in Real-Time
      </text>
      <text x="0" y="215" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="500" font-size="24">
        Scan oversold stocks hitting key support floors with RSI and volume confirmation.
      </text>
    </g>

    <!-- PHONE MOCKUP FRAME -->
    <g transform="translate(90, 370)">
      <!-- Outer Phone Body -->
      <rect width="900" height="1470" rx="48" fill="#0B0F19" stroke="#334155" stroke-width="6" />
      <rect x="20" y="20" width="860" height="1430" rx="36" fill="#020617" />

      <!-- App Header inside Phone -->
      <g transform="translate(45, 50)">
        <rect width="810" height="70" rx="16" fill="#0F172A" />
        <circle cx="45" cy="35" r="18" fill="#10B981" />
        <text x="75" y="42" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="800" font-size="22">
          SWING TRADE AI
        </text>
        <rect x="610" y="18" width="175" height="34" rx="10" fill="#1E293B" />
        <text x="697" y="41" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="700" font-size="15">
          60+ Top US Stocks
        </text>
      </g>

      <!-- Search & Filters -->
      <g transform="translate(45, 140)">
        <rect width="810" height="60" rx="14" fill="#0B132B" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="38" fill="#64748B" font-family="system-ui, sans-serif" font-size="18">
          🔍 Search symbol (e.g. AAPL, NVDA, TSLA, AMD)...
        </text>
      </g>

      <!-- Sector Tabs (English) -->
      <g transform="translate(45, 220)">
        <rect x="0" y="0" width="120" height="42" rx="12" fill="#10B981" />
        <text x="60" y="27" text-anchor="middle" fill="#020617" font-family="system-ui, sans-serif" font-weight="800" font-size="16">All (60)</text>

        <rect x="135" y="0" width="160" height="42" rx="12" fill="#1E293B" />
        <text x="215" y="27" text-anchor="middle" fill="#CBD5E1" font-family="system-ui, sans-serif" font-weight="600" font-size="16">Technology</text>

        <rect x="310" y="0" width="140" height="42" rx="12" fill="#1E293B" />
        <text x="380" y="27" text-anchor="middle" fill="#CBD5E1" font-family="system-ui, sans-serif" font-weight="600" font-size="16">Financials</text>

        <rect x="465" y="0" width="140" height="42" rx="12" fill="#1E293B" />
        <text x="535" y="27" text-anchor="middle" fill="#CBD5E1" font-family="system-ui, sans-serif" font-weight="600" font-size="16">Healthcare</text>

        <rect x="620" y="0" width="120" height="42" rx="12" fill="#1E293B" />
        <text x="680" y="27" text-anchor="middle" fill="#CBD5E1" font-family="system-ui, sans-serif" font-weight="600" font-size="16">Energy</text>
      </g>

      <!-- Ticker Row 1 (NVDA) -->
      <g transform="translate(45, 290)">
        <rect width="810" height="150" rx="18" fill="#0B132B" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="45" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="28">NVDA</text>
        <text x="30" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">NVIDIA Corp. • S&amp;P 500</text>
        
        <rect x="30" y="95" width="170" height="32" rx="8" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="1.5" />
        <text x="115" y="117" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="14">RSI 26.8 (Oversold)</text>

        <text x="500" y="55" text-anchor="end" fill="#F8FAFC" font-family="system-ui, sans-serif" font-weight="800" font-size="28">$118.20</text>
        <text x="500" y="90" text-anchor="end" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="700" font-size="20">-4.65%</text>

        <rect x="540" y="40" width="240" height="70" rx="14" fill="#047857" />
        <text x="660" y="82" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="800" font-size="20">AI ANALYSIS →</text>
      </g>

      <!-- Ticker Row 2 (AAPL) -->
      <g transform="translate(45, 460)">
        <rect width="810" height="150" rx="18" fill="#0F172A" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="45" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="28">AAPL</text>
        <text x="30" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">Apple Inc. • Technology</text>
        
        <rect x="30" y="95" width="170" height="32" rx="8" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="1.5" />
        <text x="115" y="117" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="14">RSI 29.2 (Support Zone)</text>

        <text x="500" y="55" text-anchor="end" fill="#F8FAFC" font-family="system-ui, sans-serif" font-weight="800" font-size="28">$221.40</text>
        <text x="500" y="90" text-anchor="end" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="700" font-size="20">-3.12%</text>

        <rect x="540" y="40" width="240" height="70" rx="14" fill="#1E293B" stroke="#334155" stroke-width="2" />
        <text x="660" y="82" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="20">AI ANALYSIS →</text>
      </g>

      <!-- Ticker Row 3 (TSLA) -->
      <g transform="translate(45, 630)">
        <rect width="810" height="150" rx="18" fill="#0F172A" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="45" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="28">TSLA</text>
        <text x="30" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">Tesla Inc. • Consumer Cyclical</text>
        
        <rect x="30" y="95" width="170" height="32" rx="8" fill="#F59E0B" fill-opacity="0.2" stroke="#F59E0B" stroke-width="1.5" />
        <text x="115" y="117" text-anchor="middle" fill="#FBBF24" font-family="system-ui, sans-serif" font-weight="800" font-size="14">RSI 31.5 (Watchlist)</text>

        <text x="500" y="55" text-anchor="end" fill="#F8FAFC" font-family="system-ui, sans-serif" font-weight="800" font-size="28">$214.85</text>
        <text x="500" y="90" text-anchor="end" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="700" font-size="20">-5.40%</text>

        <rect x="540" y="40" width="240" height="70" rx="14" fill="#1E293B" stroke="#334155" stroke-width="2" />
        <text x="660" y="82" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="20">AI ANALYSIS →</text>
      </g>

      <!-- Ticker Row 4 (AMD) -->
      <g transform="translate(45, 800)">
        <rect width="810" height="150" rx="18" fill="#0F172A" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="45" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="28">AMD</text>
        <text x="30" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">Advanced Micro Devices • Tech</text>
        
        <rect x="30" y="95" width="170" height="32" rx="8" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="1.5" />
        <text x="115" y="117" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="14">RSI 27.9 (Oversold)</text>

        <text x="500" y="55" text-anchor="end" fill="#F8FAFC" font-family="system-ui, sans-serif" font-weight="800" font-size="28">$142.30</text>
        <text x="500" y="90" text-anchor="end" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="700" font-size="20">-3.85%</text>

        <rect x="540" y="40" width="240" height="70" rx="14" fill="#1E293B" stroke="#334155" stroke-width="2" />
        <text x="660" y="82" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="20">AI ANALYSIS →</text>
      </g>

      <!-- Bottom Floating Badge (English) -->
      <g transform="translate(100, 1020)">
        <rect width="700" height="120" rx="24" fill="#022C22" stroke="#10B981" stroke-width="2" />
        <text x="350" y="50" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="24">
          ✨ Automated Quantitative Algorithm
        </text>
        <text x="350" y="90" text-anchor="middle" fill="#A7F3D0" font-family="system-ui, sans-serif" font-weight="500" font-size="18">
          Ranked by highest daily discount and proximity to tactical support floors
        </text>
      </g>
    </g>
  </svg>`;
}

// 4. STORE SCREENSHOT 2: CANDLESTICK CHART & TECHNICAL TERMINAL (1080x1920 - English Global Edition)
function getScreenshot2Svg(): string {
  return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ss2Bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#020617" />
        <stop offset="35%" stop-color="#0B132B" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
    </defs>

    <rect width="1080" height="1920" fill="url(#ss2Bg)" />

    <!-- TOP MARKETING HEADER (ENGLISH) -->
    <g transform="translate(80, 100)">
      <rect width="320" height="46" rx="23" fill="#06B6D4" fill-opacity="0.15" stroke="#06B6D4" stroke-width="2" />
      <text x="160" y="30" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="18" letter-spacing="2">
        PRO TRADING TERMINAL
      </text>

      <text x="0" y="115" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="52" letter-spacing="-1">
        Candlestick Charts &amp; Volume
      </text>
      <text x="0" y="165" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="44">
        Confluence of RSI, MACD &amp; SMAs
      </text>
      <text x="0" y="215" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="500" font-size="24">
        Moving averages SMA 20/50/200, institutional volume absorption, and support floors.
      </text>
    </g>

    <!-- PHONE MOCKUP -->
    <g transform="translate(90, 370)">
      <rect width="900" height="1470" rx="48" fill="#0B0F19" stroke="#334155" stroke-width="6" />
      <rect x="20" y="20" width="860" height="1430" rx="36" fill="#020617" />

      <!-- Active Ticker Bar -->
      <g transform="translate(45, 45)">
        <rect width="810" height="90" rx="18" fill="#0F172A" stroke="#1E293B" stroke-width="2" />
        <text x="30" y="45" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="30">NVDA</text>
        <text x="30" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">NVIDIA Corporation • Daily Candlestick</text>
        
        <text x="770" y="48" text-anchor="end" fill="#F8FAFC" font-family="system-ui, sans-serif" font-weight="900" font-size="32">$118.20</text>
        <text x="770" y="78" text-anchor="end" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="700" font-size="18">-4.65% (-$5.76)</text>
      </g>

      <!-- Candlestick Big Chart -->
      <g transform="translate(45, 155)">
        <rect width="810" height="520" rx="20" fill="#030712" stroke="#1E293B" stroke-width="2" />

        <!-- Timeframe buttons (English) -->
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="60" height="34" rx="8" fill="#1E293B" />
          <text x="30" y="23" text-anchor="middle" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="700" font-size="14">1D</text>

          <rect x="75" y="0" width="60" height="34" rx="8" fill="#1E293B" />
          <text x="105" y="23" text-anchor="middle" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="700" font-size="14">1W</text>

          <rect x="150" y="0" width="60" height="34" rx="8" fill="#10B981" />
          <text x="180" y="23" text-anchor="middle" fill="#020617" font-family="system-ui, sans-serif" font-weight="800" font-size="14">1M</text>

          <rect x="225" y="0" width="60" height="34" rx="8" fill="#1E293B" />
          <text x="255" y="23" text-anchor="middle" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="700" font-size="14">3M</text>

          <rect x="300" y="0" width="60" height="34" rx="8" fill="#1E293B" />
          <text x="330" y="23" text-anchor="middle" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="700" font-size="14">1Y</text>
        </g>

        <!-- Chart Grid Lines -->
        <g stroke="#1E293B" stroke-width="1.5" stroke-dasharray="4 4">
          <line x1="20" y1="120" x2="790" y2="120" />
          <line x1="20" y1="200" x2="790" y2="200" />
          <line x1="20" y1="280" x2="790" y2="280" />
          <line x1="20" y1="360" x2="790" y2="360" />
          <line x1="20" y1="440" x2="790" y2="440" />
        </g>

        <!-- Price scale -->
        <text x="780" y="125" text-anchor="end" fill="#64748B" font-family="system-ui, sans-serif" font-size="12">$135.00</text>
        <text x="780" y="205" text-anchor="end" fill="#64748B" font-family="system-ui, sans-serif" font-size="12">$128.00</text>
        <text x="780" y="285" text-anchor="end" fill="#64748B" font-family="system-ui, sans-serif" font-size="12">$122.00</text>
        <text x="780" y="365" text-anchor="end" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="700" font-size="12">$116.50 (Support)</text>
        <text x="780" y="445" text-anchor="end" fill="#64748B" font-family="system-ui, sans-serif" font-size="12">$110.00</text>

        <!-- Candlesticks (Sequence showing dip test) -->
        <!-- Candle 1 -->
        <line x1="80" y1="100" x2="80" y2="220" stroke="#F43F5E" stroke-width="3" />
        <rect x="68" y="130" width="24" height="70" rx="4" fill="#BE123C" />

        <!-- Candle 2 -->
        <line x1="140" y1="170" x2="140" y2="270" stroke="#F43F5E" stroke-width="3" />
        <rect x="128" y="190" width="24" height="60" rx="4" fill="#BE123C" />

        <!-- Candle 3 -->
        <line x1="200" y1="210" x2="200" y2="330" stroke="#F43F5E" stroke-width="3" />
        <rect x="188" y="240" width="24" height="70" rx="4" fill="#BE123C" />

        <!-- Candle 4 (Deep Dip Spike) -->
        <line x1="260" y1="290" x2="260" y2="420" stroke="#F43F5E" stroke-width="3" />
        <rect x="248" y="310" width="24" height="90" rx="4" fill="#991B1B" />

        <!-- Candle 5 (Hammer Reversal on Support) -->
        <line x1="320" y1="330" x2="320" y2="445" stroke="#06B6D4" stroke-width="3" />
        <rect x="308" y="335" width="24" height="45" rx="4" fill="#0891B2" />

        <!-- Candle 6 (Green Bounce) -->
        <line x1="380" y1="290" x2="380" y2="380" stroke="#10B981" stroke-width="3" />
        <rect x="368" y="305" width="24" height="60" rx="4" fill="#059669" />

        <!-- Candle 7 (Expansion) -->
        <line x1="440" y1="240" x2="440" y2="340" stroke="#10B981" stroke-width="3" />
        <rect x="428" y="260" width="24" height="65" rx="4" fill="#10B981" />

        <!-- Moving Average SMA 20 Line (Amber) -->
        <path d="M 60 140 Q 200 240 330 310 T 500 280" stroke="#F59E0B" stroke-width="3" fill="none" />
        <!-- Moving Average SMA 50 Line (Blue) -->
        <path d="M 60 180 Q 240 260 380 320 T 500 300" stroke="#3B82F6" stroke-width="2.5" fill="none" />

        <!-- Support Floor Line Indicator (English) -->
        <line x1="230" y1="410" x2="520" y2="410" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 4" />
        <rect x="320" y="420" width="195" height="28" rx="6" fill="#0C4A6E" />
        <text x="417" y="439" text-anchor="middle" fill="#7DD3FC" font-family="system-ui, sans-serif" font-weight="700" font-size="12">
          KEY HISTORICAL SUPPORT
        </text>
      </g>

      <!-- 4 Technical Indicator Metric Cards (English) -->
      <g transform="translate(45, 695)">
        <!-- Card 1: RSI -->
        <rect x="0" y="0" width="190" height="150" rx="16" fill="#0B132B" stroke="#10B981" stroke-width="1.5" />
        <text x="20" y="32" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="600" font-size="14">RSI (14)</text>
        <text x="20" y="75" fill="#34D399" font-family="system-ui, sans-serif" font-weight="900" font-size="34">26.8</text>
        <text x="20" y="105" fill="#10B981" font-family="system-ui, sans-serif" font-weight="700" font-size="14">Deep Oversold</text>
        <text x="20" y="130" fill="#64748B" font-family="system-ui, sans-serif" font-size="11">Buying pressure building</text>

        <!-- Card 2: MACD -->
        <rect x="205" y="0" width="190" height="150" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="1.5" />
        <text x="225" y="32" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="600" font-size="14">MACD (12,26,9)</text>
        <text x="225" y="75" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="900" font-size="34">+0.42</text>
        <text x="225" y="105" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="700" font-size="14">Bullish Turn</text>
        <text x="225" y="130" fill="#64748B" font-family="system-ui, sans-serif" font-size="11">Histogram turning green</text>

        <!-- Card 3: Moving Averages -->
        <rect x="410" y="0" width="190" height="150" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="1.5" />
        <text x="430" y="32" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="600" font-size="14">Moving Averages</text>
        <text x="430" y="75" fill="#FBBF24" font-family="system-ui, sans-serif" font-weight="900" font-size="32">SMA 20/50</text>
        <text x="430" y="105" fill="#FBBF24" font-family="system-ui, sans-serif" font-weight="700" font-size="14">200 SMA Retest</text>
        <text x="430" y="130" fill="#64748B" font-family="system-ui, sans-serif" font-size="11">Secular trend intact</text>

        <!-- Card 4: Volume Climax -->
        <rect x="615" y="0" width="195" height="150" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="1.5" />
        <text x="635" y="32" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="600" font-size="14">Volume Climax</text>
        <text x="635" y="75" fill="#A855F7" font-family="system-ui, sans-serif" font-weight="900" font-size="32">2.4x</text>
        <text x="635" y="105" fill="#C084FC" font-family="system-ui, sans-serif" font-weight="700" font-size="14">Active Absorption</text>
        <text x="635" y="130" fill="#64748B" font-family="system-ui, sans-serif" font-size="11">Institutional defense</text>
      </g>
    </g>
  </svg>`;
}

// 5. STORE SCREENSHOT 3: AI TARGETS & RISK MANAGEMENT (1080x1920 - English Global Edition)
function getScreenshot3Svg(): string {
  return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ss3Bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#020617" />
        <stop offset="35%" stop-color="#064E3B" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
    </defs>

    <rect width="1080" height="1920" fill="url(#ss3Bg)" />

    <!-- TOP MARKETING HEADER (ENGLISH) -->
    <g transform="translate(80, 100)">
      <rect width="320" height="46" rx="23" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="2" />
      <text x="160" y="30" text-anchor="middle" fill="#6EE7B7" font-family="system-ui, sans-serif" font-weight="800" font-size="18" letter-spacing="2">
        ARTIFICIAL INTELLIGENCE
      </text>

      <text x="0" y="115" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="52" letter-spacing="-1">
        Take-Profit Targets &amp; Stop Loss
      </text>
      <text x="0" y="165" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="44">
        Asymmetric 1:3+ Risk-to-Reward
      </text>
      <text x="0" y="215" fill="#94A3B8" font-family="system-ui, sans-serif" font-weight="500" font-size="24">
        Full quantitative trade diagnosis with exact tactical execution parameters.
      </text>
    </g>

    <!-- PHONE MOCKUP -->
    <g transform="translate(90, 370)">
      <rect width="900" height="1470" rx="48" fill="#0B0F19" stroke="#334155" stroke-width="6" />
      <rect x="20" y="20" width="860" height="1430" rx="36" fill="#020617" />

      <!-- Big AI Analysis Card Inside Phone -->
      <g transform="translate(45, 50)">
        <rect width="810" height="1060" rx="24" fill="#0B132B" stroke="#10B981" stroke-width="2.5" />

        <!-- Header (English) -->
        <g transform="translate(35, 35)">
          <rect width="180" height="38" rx="10" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="1.5" />
          <text x="90" y="25" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="16">
            ✨ AI DIAGNOSIS
          </text>

          <text x="0" y="85" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="34">
            SUPPORT REVERSAL (DIP-BUY)
          </text>
          <text x="0" y="115" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="18">
            Ticker: NVDA • Current Price: $118.20 • Confidence: 91%
          </text>
        </g>

        <!-- Summary Paragraph (English) -->
        <g transform="translate(35, 180)">
          <rect width="740" height="140" rx="16" fill="#020617" stroke="#1E293B" stroke-width="1.5" />
          <text x="25" y="40" fill="#E2E8F0" font-family="system-ui, sans-serif" font-weight="600" font-size="18">
            Stock tested primary support floor with bullish divergence on 14-period RSI (26.8).
          </text>
          <text x="25" y="75" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">
            Institutional volume indicates active absorption. Highly asymmetric risk-reward setup
          </text>
          <text x="25" y="105" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="16">
            targeting a technical mean-reversion toward 20-day and 50-day moving averages.
          </text>
        </g>

        <!-- 4 Tactical Execution Boxes (English) -->
        <g transform="translate(35, 350)">
          <!-- Box 1: Entry Zone -->
          <rect x="0" y="0" width="355" height="120" rx="18" fill="#020617" stroke="#38BDF8" stroke-width="2" />
          <text x="25" y="35" fill="#38BDF8" font-family="system-ui, sans-serif" font-weight="800" font-size="16">ENTRY ZONE</text>
          <text x="25" y="80" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="36">$118.00 - $118.50</text>
          <text x="25" y="105" fill="#64748B" font-family="system-ui, sans-serif" font-size="14">Optimal dip buy range</text>

          <!-- Box 2: Stop Loss -->
          <rect x="385" y="0" width="355" height="120" rx="18" fill="#020617" stroke="#F43F5E" stroke-width="2" />
          <text x="410" y="35" fill="#F43F5E" font-family="system-ui, sans-serif" font-weight="800" font-size="16">STOP LOSS (PROTECTION)</text>
          <text x="410" y="80" fill="#F87171" font-family="system-ui, sans-serif" font-weight="900" font-size="36">$115.20 (-2.5%)</text>
          <text x="410" y="105" fill="#991B1B" font-family="system-ui, sans-serif" font-size="14">Below support swing low</text>

          <!-- Box 3: Target 1 -->
          <rect x="0" y="145" width="355" height="120" rx="18" fill="#020617" stroke="#10B981" stroke-width="2" />
          <text x="25" y="180" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="16">TARGET 1 (50% PARTIAL)</text>
          <text x="25" y="225" fill="#10B981" font-family="system-ui, sans-serif" font-weight="900" font-size="36">$124.00 (+4.9%)</text>
          <text x="25" y="250" fill="#059669" font-family="system-ui, sans-serif" font-size="14">20-day SMA mean-reversion</text>

          <!-- Box 4: Target 2 -->
          <rect x="385" y="145" width="355" height="120" rx="18" fill="#020617" stroke="#10B981" stroke-width="2" />
          <text x="410" y="180" fill="#34D399" font-family="system-ui, sans-serif" font-weight="800" font-size="16">TARGET 2 (RUNNER EXTENSION)</text>
          <text x="410" y="225" fill="#34D399" font-family="system-ui, sans-serif" font-weight="900" font-size="36">$131.50 (+11.2%)</text>
          <text x="410" y="250" fill="#059669" font-family="system-ui, sans-serif" font-size="14">Upper trend channel resistance</text>
        </g>

        <!-- Risk to reward Banner (English) -->
        <g transform="translate(35, 650)">
          <rect width="740" height="90" rx="18" fill="#022C22" stroke="#10B981" stroke-width="2" />
          <text x="40" y="45" fill="#6EE7B7" font-family="system-ui, sans-serif" font-weight="800" font-size="20">
            RISK : REWARD RATIO
          </text>
          <text x="40" y="75" fill="#A7F3D0" font-family="system-ui, sans-serif" font-size="16">
            Max risk 2.5% for an upside potential of up to 11.2%
          </text>
          <text x="680" y="58" text-anchor="end" fill="#34D399" font-family="system-ui, sans-serif" font-weight="900" font-size="38">
            1 : 4.4
          </text>
        </g>

        <!-- Didactic Advice Card (English) -->
        <g transform="translate(35, 770)">
          <rect width="740" height="240" rx="18" fill="#020617" stroke="#334155" stroke-width="1.5" />
          <text x="30" y="40" fill="#FBBF24" font-family="system-ui, sans-serif" font-weight="800" font-size="18">
            🎓 TRADING PLAYBOOK: EXECUTION RULES
          </text>
          
          <text x="30" y="80" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="16">
            1. Never risk more than 1% to 2% of your total account on any single trade.
          </text>
          <text x="30" y="115" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="16">
            2. When Target 1 ($124.00) is hit, lock in 50% profit and trail Stop Loss to break-even.
          </text>
          <text x="30" y="150" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="16">
            3. Let the remaining 50% runner position reach Target 2 ($131.50) without emotional interference.
          </text>
          <text x="30" y="185" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="16">
            4. If price breaks the Stop Loss ($115.20), exit immediately — protect capital at all costs.
          </text>
        </g>
      </g>
    </g>
  </svg>`;
}

async function generateAll() {
  console.log('Generating English Global Google Play Store assets...');

  // 1. App Icon (512x512 PNG)
  const iconSvg = getAppIconSvg();
  const iconBuffer = Buffer.from(iconSvg);
  await sharp(iconBuffer)
    .resize(512, 512)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'play-store-icon-512x512.png'));
  console.log('✓ Generated public/play-store-icon-512x512.png (512x512)');

  // Also update standard pwa icons so they match this high quality icon!
  await sharp(iconBuffer)
    .resize(512, 512)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'pwa-512x512.png'));
  await sharp(iconBuffer)
    .resize(512, 512)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'pwa-maskable-512x512.png'));
  await sharp(iconBuffer)
    .resize(192, 192)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'pwa-192x192.png'));
  await sharp(iconBuffer)
    .resize(180, 180)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'apple-touch-icon.png'));

  // 2. Feature Graphic (1024x500 PNG)
  const fgSvg = getFeatureGraphicSvg();
  const fgBuffer = Buffer.from(fgSvg);
  await sharp(fgBuffer)
    .resize(1024, 500)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'play-store-feature-graphic-1024x500.png'));
  console.log('✓ Generated public/play-store-feature-graphic-1024x500.png (1024x500)');

  // 3. Screenshot 1 (Radar & Screener 1080x1920)
  const ss1Svg = getScreenshot1Svg();
  await sharp(Buffer.from(ss1Svg))
    .resize(1080, 1920)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'play-store-screenshot-1-screener.png'));
  console.log('✓ Generated public/play-store-screenshot-1-screener.png (1080x1920)');

  // 4. Screenshot 2 (Candlestick & Terminal 1080x1920)
  const ss2Svg = getScreenshot2Svg();
  await sharp(Buffer.from(ss2Svg))
    .resize(1080, 1920)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'play-store-screenshot-2-chart.png'));
  console.log('✓ Generated public/play-store-screenshot-2-chart.png (1080x1920)');

  // 5. Screenshot 3 (AI Targets & Risk Management 1080x1920)
  const ss3Svg = getScreenshot3Svg();
  await sharp(Buffer.from(ss3Svg))
    .resize(1080, 1920)
    .png({ quality: 100 })
    .toFile(path.join(outputDir, 'play-store-screenshot-3-ai-trade.png'));
  console.log('✓ Generated public/play-store-screenshot-3-ai-trade.png (1080x1920)');

  console.log('All Google Play Store assets in English generated successfully!');
}

generateAll().catch((err) => {
  console.error('Error generating assets:', err);
  process.exit(1);
});
