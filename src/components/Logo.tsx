import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDims =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-xl'
        : 'text-[17px]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rytb-logo-grad" x1="6" y1="14" x2="58" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E62117" />
            <stop offset="100%" stopColor="#FF6860" />
          </linearGradient>
        </defs>
        {/* Subtle toolbox handle */}
        <path
          d="M23 16V12.5C23 10.567 24.567 9 26.5 9H37.5C39.433 9 41 10.567 41 12.5V16"
          stroke="#E62117"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Utility box body */}
        <rect x="6" y="16" width="52" height="40" rx="12" fill="url(#rytb-logo-grad)" />
        {/* Subtle top clasp seam */}
        <path d="M6 27H58" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2" />
        {/* Corner utility latch accents */}
        <rect x="14" y="23.5" width="6" height="4.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.88" />
        <rect x="44" y="23.5" width="6" height="4.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.88" />
        {/* Crisp video play symbol */}
        <path
          d="M27 31L40.5 38.5L27 46V31Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span className={`${textSize} font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]`}>
          Raj<span className="text-[#E62117] dark:text-[#FF7770]">YouTube</span>Box
        </span>
      )}
    </span>
  );
};
