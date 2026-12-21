import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[640px] mx-auto select-none animate-float-slow overflow-visible" aria-hidden="true">
      {/* Ambient neon red/blue/purple stage glow */}
      <div className="absolute inset-0 sm:-inset-6 rounded-full bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,0,51,0.32),transparent_60%),radial-gradient(ellipse_at_75%_45%,rgba(0,200,255,0.28),transparent_62%),radial-gradient(ellipse_at_55%_75%,rgba(160,32,240,0.26),transparent_65%)] blur-2xl -z-10 pointer-events-none" />

      <svg
        viewBox="0 0 680 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_24px_55px_rgba(0,0,0,0.65)]"
        role="img"
        aria-label="3D YouTube creator workstation with laptop analytics dashboard, microphone, DSLR camera, clapperboard, headphones, silver play plaque, and glowing ring light"
      >
        <defs>
          <linearGradient id="stageTop" x1="120" y1="320" x2="560" y2="415" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B0B1B" />
            <stop offset="48%" stopColor="#121833" />
            <stop offset="100%" stopColor="#082848" />
          </linearGradient>
          <linearGradient id="stageRim" x1="90" y1="360" x2="590" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF1744" />
            <stop offset="50%" stopColor="#A020F0" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          <linearGradient id="lapScreen" x1="205" y1="88" x2="495" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#141937" />
            <stop offset="55%" stopColor="#2A0F33" />
            <stop offset="100%" stopColor="#0E2D4D" />
          </linearGradient>
          <linearGradient id="ytRed3d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF3B5C" />
            <stop offset="50%" stopColor="#FF0033" />
            <stop offset="100%" stopColor="#A80022" />
          </linearGradient>
          <linearGradient id="growthArrow" x1="340" y1="265" x2="470" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A020F0" />
            <stop offset="50%" stopColor="#FF1744" />
            <stop offset="100%" stopColor="#FFD166" />
          </linearGradient>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00F5FF" />
            <stop offset="100%" stopColor="#A020F0" />
          </linearGradient>
          <linearGradient id="plaqueGrad" x1="485" y1="185" x2="595" y2="345" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="ringLightGrad" x1="535" y1="55" x2="645" y2="175" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FF7770" />
            <stop offset="100%" stopColor="#FF0033" />
          </linearGradient>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF0033" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Glowing neon streaks behind workstation */}
        <path d="M55 240 L215 95" stroke="#FF1744" strokeWidth="2.5" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M460 72 L645 210" stroke="#00C8FF" strokeWidth="2.5" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M90 120 L240 60" stroke="#A020F0" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />

        {/* Ring light glow & tripod (back right) */}
        <circle cx="590" cy="118" r="76" fill="url(#ringGlow)" />
        <rect x="585" y="176" width="10" height="175" rx="4" fill="#1E293B" stroke="#00C8FF" strokeOpacity="0.35" />
        <circle cx="590" cy="118" r="46" stroke="url(#ringLightGrad)" strokeWidth="14" />
        <circle cx="590" cy="118" r="39" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />

        {/* Circular 3D Glowing Pedestal Stage */}
        <ellipse cx="342" cy="396" rx="258" ry="44" fill="#03050D" opacity="0.85" />
        <ellipse cx="342" cy="378" rx="252" ry="44" fill="#0B1026" stroke="url(#stageRim)" strokeWidth="4" />
        <ellipse cx="342" cy="368" rx="242" ry="38" fill="url(#stageTop)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

        {/* Silver Creator Play Plaque (right side) */}
        <g transform="rotate(6 540 265)">
          <rect x="488" y="186" width="100" height="150" rx="14" fill="url(#plaqueGrad)" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.7" />
          <rect x="498" y="196" width="80" height="130" rx="9" fill="#CBD5E1" fillOpacity="0.35" />
          <rect x="514" y="216" width="48" height="33" rx="8" fill="#1E293B" />
          <path d="M532 224 L547 232.5 L532 241 Z" fill="#FFFFFF" />
          <rect x="512" y="266" width="52" height="5" rx="2.5" fill="#475569" />
          <rect x="506" y="280" width="64" height="16" rx="4" fill="#FF0033" />
          <path d="M515 284 L521 288 L515 292 Z" fill="#FFFFFF" />
          <rect x="526" y="286" width="36" height="4" rx="2" fill="#FFFFFF" />
          <rect x="506" y="302" width="64" height="12" rx="4" fill="#334155" />
        </g>

        {/* Laptop with YouTube Analytics Dashboard (center anchor) */}
        <g transform="rotate(-4 340 205)">
          {/* Laptop Lid */}
          <rect x="200" y="84" width="290" height="198" rx="16" fill="#0B1126" stroke="#00C8FF" strokeWidth="2.5" strokeOpacity="0.85" />
          <rect x="212" y="96" width="266" height="174" rx="10" fill="url(#lapScreen)" />
          {/* Top gloss streak */}
          <path d="M212 106 L340 96 L212 190 Z" fill="#FFFFFF" fillOpacity="0.06" />

          {/* Big Glossy YouTube Play Card on screen */}
          <rect x="242" y="136" width="122" height="84" rx="20" fill="url(#ytRed3d)" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M291 158 L325 178 L291 198 Z" fill="#FFFFFF" />

          {/* Neon Bar Chart & Growth Arrow */}
          <rect x="378" y="218" width="16" height="36" rx="4" fill="url(#barGrad)" />
          <rect x="401" y="198" width="16" height="56" rx="4" fill="url(#barGrad)" />
          <rect x="424" y="176" width="16" height="78" rx="4" fill="url(#barGrad)" />
          <rect x="447" y="154" width="16" height="100" rx="4" fill="#FF1744" />
          <path d="M366 212 C398 202, 424 176, 456 130" stroke="url(#growthArrow)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <polygon points="462,118 444,132 464,142" fill="#FFD166" />

          {/* Floating Coin / Dollar Token */}
          <circle cx="468" cy="112" r="14" fill="#FFB703" stroke="#FFF3B0" strokeWidth="2" />
          <text x="468" y="117" textAnchor="middle" fill="#451A03" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">$</text>

          {/* Laptop Keyboard Base */}
          <path d="M196 286 L494 286 L536 334 L164 334 Z" fill="#1E293B" stroke="#00C8FF" strokeWidth="1.5" strokeOpacity="0.55" />
          <path d="M210 296 L480 296 L502 320 L192 320 Z" fill="#0B1126" />
          <rect x="312" y="324" width="66" height="6" rx="3" fill="#475569" />
        </g>

        {/* Studio Condenser Microphone (left) */}
        <g transform="translate(132, 128)">
          <rect x="18" y="102" width="44" height="10" rx="5" fill="#1E293B" />
          <rect x="34" y="88" width="12" height="18" fill="#475569" />
          <rect x="10" y="0" width="60" height="90" rx="30" fill="#1E293B" stroke="#FF1744" strokeWidth="2.5" />
          <g stroke="#CBD5E1" strokeOpacity="0.4" strokeWidth="2">
            <line x1="20" y1="22" x2="60" y2="22" />
            <line x1="16" y1="34" x2="64" y2="34" />
            <line x1="16" y1="46" x2="64" y2="46" />
            <line x1="20" y1="58" x2="60" y2="58" />
          </g>
          <rect x="23" y="64" width="34" height="18" rx="5" fill="#FF0033" />
          <path d="M36 69 L45 73 L36 77 Z" fill="#FFFFFF" />
        </g>

        {/* Clapperboard (front left) */}
        <g transform="translate(108, 260) rotate(-6)">
          <rect x="0" y="22" width="102" height="72" rx="8" fill="#0F172A" stroke="#00C8FF" strokeWidth="2" />
          <rect x="0" y="0" width="102" height="22" rx="5" fill="#FFFFFF" />
          <polygon points="10,0 26,0 16,22 0,22" fill="#0F172A" />
          <polygon points="42,0 58,0 48,22 32,22" fill="#0F172A" />
          <polygon points="74,0 90,0 80,22 64,22" fill="#0F172A" />
          <rect x="26" y="38" width="50" height="36" rx="8" fill="url(#ytRed3d)" />
          <path d="M46 47 L60 56 L46 65 Z" fill="#FFFFFF" />
        </g>

        {/* Mirrorless DSLR Camera (front center-left) */}
        <g transform="translate(196, 268)">
          <rect x="28" y="0" width="44" height="18" rx="6" fill="#334155" />
          <rect x="0" y="14" width="112" height="78" rx="16" fill="#0F172A" stroke="#FF1744" strokeWidth="2" />
          <circle cx="62" cy="54" r="30" fill="#1E293B" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="62" cy="54" r="22" fill="url(#ytRed3d)" />
          <path d="M56 44 L74 54 L56 64 Z" fill="#FFFFFF" />
          <circle cx="18" cy="30" r="5" fill="#00F5FF" />
        </g>

        {/* Glossy Red Studio Headphones (front right) */}
        <g transform="translate(396, 262)">
          <path d="M18 52 C18 -2, 112 -2, 112 52" stroke="#FF1744" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M18 52 C18 8, 112 8, 112 52" stroke="#FF6B81" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="2" y="42" width="32" height="58" rx="14" fill="url(#ytRed3d)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="96" y="42" width="32" height="58" rx="14" fill="url(#ytRed3d)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M108 62 L119 71 L108 80 Z" fill="#FFFFFF" />
        </g>

        {/* Small Desk Plant (far right) */}
        <g transform="translate(592, 290)">
          <rect x="10" y="34" width="30" height="30" rx="6" fill="#E2E8F0" />
          <path d="M25 34 C12 20, 8 10, 18 4 C24 14, 25 22, 25 34 Z" fill="#22C55E" />
          <path d="M25 34 C38 20, 44 10, 34 4 C28 14, 26 22, 25 34 Z" fill="#4ADE80" />
          <path d="M25 34 C22 18, 24 6, 26 0 C28 8, 27 20, 25 34 Z" fill="#16A34A" />
        </g>
      </svg>
    </div>
  );
};
