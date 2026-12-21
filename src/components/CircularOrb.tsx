import React from 'react';

export type NeonAccent = 'red' | 'blue' | 'amber' | 'purple' | 'emerald' | 'cyan' | 'pink';

export const NEON_ORB_STYLES: Record<
  NeonAccent,
  {
    ring: string;
    bg: string;
    glow: string;
    iconColor: string;
    borderHover: string;
  }
> = {
  red: {
    ring: 'from-[#FF1744] via-[#FF5E7E] to-[#A020F0]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#4B0D1D_0%,#140814_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(255,23,68,0.65)] group-hover:shadow-[0_0_36px_2px_rgba(255,23,68,0.85)]',
    iconColor: 'text-[#FF5E7E]',
    borderHover: 'hover:border-[#FF1744]/80',
  },
  blue: {
    ring: 'from-[#00C8FF] via-[#38BDF8] to-[#2563EB]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#0C3559_0%,#071127_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(0,200,255,0.65)] group-hover:shadow-[0_0_36px_2px_rgba(0,200,255,0.85)]',
    iconColor: 'text-[#38E1FF]',
    borderHover: 'hover:border-[#00C8FF]/80',
  },
  amber: {
    ring: 'from-[#FFB703] via-[#FFD166] to-[#FF5E00]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#4F2E05_0%,#180E05_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(255,183,3,0.65)] group-hover:shadow-[0_0_36px_2px_rgba(255,183,3,0.88)]',
    iconColor: 'text-[#FFD166]',
    borderHover: 'hover:border-[#FFB703]/80',
  },
  purple: {
    ring: 'from-[#A020F0] via-[#D946EF] to-[#6366F1]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#3D1260_0%,#120820_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(160,32,240,0.65)] group-hover:shadow-[0_0_36px_2px_rgba(160,32,240,0.88)]',
    iconColor: 'text-[#E879F9]',
    borderHover: 'hover:border-[#A020F0]/80',
  },
  emerald: {
    ring: 'from-[#10B981] via-[#34D399] to-[#00F5FF]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#073B2A_0%,#051612_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(16,185,129,0.62)] group-hover:shadow-[0_0_36px_2px_rgba(16,185,129,0.85)]',
    iconColor: 'text-[#6EE7B7]',
    borderHover: 'hover:border-[#10B981]/80',
  },
  cyan: {
    ring: 'from-[#00F5FF] via-[#00C8FF] to-[#A020F0]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#063847_0%,#051120_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(0,245,255,0.6)] group-hover:shadow-[0_0_36px_2px_rgba(0,245,255,0.85)]',
    iconColor: 'text-[#67F9FF]',
    borderHover: 'hover:border-[#00F5FF]/80',
  },
  pink: {
    ring: 'from-[#EC4899] via-[#FF1744] to-[#FFB703]',
    bg: 'bg-[radial-gradient(circle_at_35%_25%,#4A1032_0%,#170614_70%)]',
    glow: 'shadow-[0_0_26px_-2px_rgba(236,72,153,0.65)] group-hover:shadow-[0_0_36px_2px_rgba(236,72,153,0.85)]',
    iconColor: 'text-[#F472B6]',
    borderHover: 'hover:border-[#EC4899]/80',
  },
};

interface CircularOrbProps {
  accent: NeonAccent;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  crown?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const CircularOrb: React.FC<CircularOrbProps> = ({
  accent,
  size = 'md',
  crown = false,
  children,
  className = '',
}) => {
  const palette = NEON_ORB_STYLES[accent];
  const dims =
    size === 'sm'
      ? 'w-14 h-14 p-[2.5px]'
      : size === 'lg'
        ? 'w-20 h-20 min-[390px]:w-24 min-[390px]:h-24 sm:w-32 sm:h-32 p-[3px]'
        : size === 'xl'
          ? 'w-28 h-28 min-[390px]:w-32 min-[390px]:h-32 sm:w-36 sm:h-36 p-[3.5px]'
          : 'w-16 h-16 min-[390px]:w-20 min-[390px]:h-20 sm:w-24 sm:h-24 p-[3px]';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {crown && (
        <svg
          viewBox="0 0 36 22"
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-5 drop-shadow-[0_2px_10px_rgba(255,183,3,0.8)] z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M3 18L5 5L12 11L18 2L24 11L31 5L33 18H3Z"
            fill="#FFB703"
            stroke="#FFF3B0"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="4" y="18" width="28" height="3" rx="1.5" fill="#F59E0B" />
        </svg>
      )}
      <div
        className={`orb-3d bg-gradient-to-br ${palette.ring} ${palette.glow} ${dims}`}
      >
        <div
          className={`w-full h-full rounded-full ${palette.bg} flex items-center justify-center relative overflow-hidden`}
        >
          {/* subtle bottom reflection */}
          <span
            className="absolute bottom-0 inset-x-3 h-5 bg-white/10 blur-md rounded-full pointer-events-none"
            aria-hidden="true"
          />
          <div className={`relative z-10 flex flex-col items-center justify-center ${palette.iconColor}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
