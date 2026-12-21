import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  showSubtitle?: boolean;
  compactMobile?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showWordmark = true,
  showSubtitle = false,
  compactMobile = false,
  size = 'md',
}) => {
  const iconDims =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
        ? 'w-11 h-11'
        : compactMobile
          ? 'w-7 h-7 min-[390px]:w-8 min-[390px]:h-8 sm:w-10 sm:h-10'
          : 'w-9 h-9 sm:w-10 sm:h-10';
  const textSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl'
        : compactMobile
          ? 'text-[13px] min-[360px]:text-[14.5px] min-[400px]:text-[16px] sm:text-[21px]'
          : 'text-[18px] sm:text-[21px]';

  return (
    <span
      className={`inline-flex items-center ${
        compactMobile ? 'gap-1.5 sm:gap-2.5 min-w-0 max-w-full' : 'gap-2.5 shrink-0'
      } whitespace-nowrap select-none ${className}`}
    >
      <svg
        viewBox="0 0 72 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0 drop-shadow-[0_4px_14px_rgba(255,0,51,0.55)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rytb-3d-face" x1="8" y1="16" x2="60" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3358" />
            <stop offset="48%" stopColor="#FF0033" />
            <stop offset="100%" stopColor="#B80024" />
          </linearGradient>
          <linearGradient id="rytb-3d-side" x1="56" y1="18" x2="68" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A020F0" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          <linearGradient id="rytb-crown-gold" x1="36" y1="2" x2="62" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE45E" />
            <stop offset="55%" stopColor="#FFB703" />
            <stop offset="100%" stopColor="#FB8500" />
          </linearGradient>
          <linearGradient id="rytb-gloss" x1="12" y1="18" x2="46" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 3D Extruded side bevel */}
        <rect x="12" y="18" width="52" height="39" rx="12" fill="url(#rytb-3d-side)" opacity="0.88" />
        {/* Main glossy play body */}
        <rect x="6" y="18" width="52" height="39" rx="12" fill="url(#rytb-3d-face)" />
        {/* Top glass highlight */}
        <path
          d="M18 20H46C51 20 55 24 55 29V32C42 36 22 36 9 32V29C9 24 13 20 18 20Z"
          fill="url(#rytb-gloss)"
        />
        {/* Crisp white 3D Play triangle */}
        <path
          d="M27 30L42 38L27 46V30Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Subtle Gold Crown accent */}
        <g transform="translate(36, 4) rotate(22)">
          <path
            d="M2 14L4 5L10 9.5L14 2L18 9.5L24 5L26 14H2Z"
            fill="url(#rytb-crown-gold)"
            stroke="#FFF3B0"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <rect x="3" y="14" width="22" height="3" rx="1.5" fill="#F59E0B" />
        </g>
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none min-w-0">
          <span className={`${textSize} font-extrabold tracking-tight text-[#0F172A] dark:text-white truncate`}>
            RajYouTube<span className="text-[#FF0033] dark:text-[#FF1744]">Box</span>
          </span>
          {showSubtitle && (
            <span
              className={`${
                compactMobile
                  ? 'hidden min-[360px]:block mt-0.5 sm:mt-1 text-[6.8px] min-[390px]:text-[7.5px] sm:text-[10px] tracking-[0.06em] min-[390px]:tracking-[0.11em] sm:tracking-[0.22em]'
                  : 'mt-1 text-[9px] sm:text-[10px] tracking-[0.22em]'
              } font-semibold text-[#475569] dark:text-[#CBD5E1]/90 truncate`}
            >
              YOUTUBE TOOLS PLATFORM
            </span>
          )}
        </span>
      )}
    </span>
  );
};
