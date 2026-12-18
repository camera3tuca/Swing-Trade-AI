import React from 'react';

interface ScienceBitLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const ScienceBitLogo: React.FC<ScienceBitLogoProps> = ({
  className = '',
  size = 38,
  showText = false,
}) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 512 512"
        width={size}
        height={size}
        className="shrink-0 drop-shadow-md rounded-xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="sbIconGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#080D1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="512" height="512" rx="96" fill="#080D1A" stroke="#1d4ed8" strokeWidth="12" />
        <circle cx="256" cy="256" r="230" fill="url(#sbIconGlow)" />
        {/* Science Bit */}
        <text
          x="256"
          y="238"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontSize="66"
          fontWeight="bold"
          textAnchor="middle"
        >
          <tspan fill="#FFFFFF">Science </tspan>
          <tspan fill="#0066FF">Bit</tspan>
        </text>
        {/* Accent lines and COMPUTER */}
        <line
          x1="94"
          y1="281"
          x2="154"
          y2="281"
          stroke="#0066FF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text
          x="256"
          y="288"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontSize="20"
          fontWeight="bold"
          textAnchor="middle"
          fill="#FFFFFF"
          letterSpacing="6"
        >
          COMPUTER
        </text>
        <line
          x1="358"
          y1="281"
          x2="418"
          y2="281"
          stroke="#0066FF"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <div className="leading-tight">
          <div className="flex items-center gap-1 font-bold text-base tracking-tight text-white">
            <span>Science</span>
            <span className="text-[#0066FF]">Bit</span>
          </div>
          <div className="text-[10px] text-blue-400/90 font-mono tracking-wider">
            sciencebit.com.br
          </div>
        </div>
      )}
    </div>
  );
};
