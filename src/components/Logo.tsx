import React from 'react';

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  showTextLabel?: boolean;
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
  showTextLabel = false,
  animated = false,
}) => {
  // Dimension mapping
  const sizeMap = {
    xs: 'w-9 h-9',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
    hero: 'w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52',
  };

  const currentSizeClass = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className={`relative ${currentSizeClass} flex-shrink-0 group select-none`}>
        {/* Glow filter behind the circle */}
        <div
          className={`absolute -inset-1 rounded-full bg-gradient-to-r from-[#ff3b00] via-[#ffaa00] to-[#ffd700] opacity-50 blur-md group-hover:opacity-80 transition duration-500 ${
            animated ? 'animate-pulse-flame' : ''
          }`}
        />

        {/* The Vector Logo recreating exact elements */}
        <svg
          viewBox="0 0 240 240"
          className="relative w-full h-full drop-shadow-2xl overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#E52020" />
              <stop offset="35%" stopColor="#FF5500" />
              <stop offset="70%" stopColor="#FFAA00" />
              <stop offset="100%" stopColor="#FFEA00" />
            </linearGradient>

            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF3B00" />
              <stop offset="50%" stopColor="#FFAA00" />
              <stop offset="100%" stopColor="#FFD700" />
            </linearGradient>

            <linearGradient id="skewerGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#E52020" />
              <stop offset="15%" stopColor="#FF4500" />
              <stop offset="40%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#FFD700" />
            </linearGradient>

            <filter id="badgeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* Black Outer Badge Circle */}
          <circle cx="120" cy="120" r="94" fill="#000000" stroke="#181818" strokeWidth="2" filter="url(#badgeShadow)" />

          {/* Top Fiery Flame Element */}
          <g transform="translate(74, 28) scale(0.95)" className={animated ? 'animate-pulse' : ''}>
            {/* Outer Flame */}
            <path
              d="M 22 55 C 15 40, 18 20, 28 8 C 32 18, 38 25, 42 22 C 45 15, 48 5, 52 0 C 56 12, 62 25, 68 30 C 72 24, 76 18, 80 25 C 84 32, 80 48, 70 56 C 58 64, 30 65, 22 55 Z"
              fill="url(#flameGrad)"
            />
            {/* Inner Yellow Core Flame */}
            <path
              d="M 32 54 C 28 44, 32 32, 40 22 C 43 28, 48 32, 50 26 C 53 32, 58 40, 58 48 C 55 55, 40 56, 32 54 Z"
              fill="#FFF275"
              opacity="0.9"
            />
          </g>

          {/* Dynamic Arc / Orbit Ring Swoosh */}
          <path
            d="M 120 34 A 86 86 0 0 1 198 100"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.95"
          />
          <path
            d="M 44 140 A 86 86 0 0 0 170 198"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.95"
          />

          {/* White "Blast" Headline text */}
          <text
            x="116"
            y="136"
            fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
            fontWeight="900"
            fontSize="58"
            fill="#FFFFFF"
            textAnchor="middle"
            letterSpacing="-1px"
            style={{ filter: 'drop-shadow(0px 3px 2px rgba(0,0,0,0.8))' }}
          >
            Blast
          </text>

          {/* White "Cafe" text */}
          <text
            x="118"
            y="172"
            fontFamily="'Outfit', sans-serif"
            fontWeight="800"
            fontSize="26"
            fill="#FFFFFF"
            textAnchor="middle"
            letterSpacing="0px"
          >
            Cafe
          </text>

          {/* Red-to-Yellow Skewer / Spatula Element crossing through */}
          <g transform="rotate(-6 120 152)">
            {/* Red Grip Handle Left */}
            <rect x="0" y="147" width="28" height="10" rx="5" fill="#E52020" />
            <path d="M 28 149 L 38 150 L 38 154 L 28 155 Z" fill="#E52020" />

            {/* Skewer Rod */}
            <line x1="38" y1="152" x2="216" y2="152" stroke="url(#skewerGrad)" strokeWidth="4.5" strokeLinecap="round" />

            {/* Spatula / Skewer Head Right */}
            <rect x="214" y="143.5" width="28" height="17" rx="3.5" fill="#FFD700" stroke="#E6A800" strokeWidth="1" />
            {/* Spatula grill slots */}
            <line x1="221" y1="147.5" x2="234" y2="147.5" stroke="#1F1F1F" strokeWidth="2" strokeLinecap="round" />
            <line x1="221" y1="152" x2="234" y2="152" stroke="#1F1F1F" strokeWidth="2" strokeLinecap="round" />
            <line x1="221" y1="156.5" x2="234" y2="156.5" stroke="#1F1F1F" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {showTextLabel && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-black text-2xl tracking-tight text-white uppercase">
              Blast <span className="text-[#FF5500]">Cafe</span>
            </span>
          </div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-neutral-400">
            Royapettah · Chennai
          </span>
        </div>
      )}
    </div>
  );
};
