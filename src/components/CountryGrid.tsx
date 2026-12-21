import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Globe, RotateCcw } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

interface CountryGridProps {
  selectedCountry?: string;
  remember?: boolean;
  onToggleRemember?: () => void;
  onResetCountry?: () => void;
  onSelectCountry?: (slug: string) => void;
}

export const CountryGrid: React.FC<CountryGridProps> = ({
  selectedCountry = 'all',
  remember = false,
  onToggleRemember,
  onResetCountry,
  onSelectCountry,
}) => {
  return (
    <section
      id="countries"
      aria-labelledby="countries-heading"
      className="py-10 sm:py-14 relative w-full max-w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#00C8FF]/15 border border-[#00C8FF]/50 text-[#0284C7] dark:text-[#00F5FF] shadow-[0_0_16px_rgba(0,200,255,0.4)] shrink-0">
              <Globe className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="countries-heading"
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
              >
                Explore YouTube Tools by Country
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/80">
                10 global markets with localized currency presets &amp; time zone notes
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onToggleRemember && (
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] dark:text-[#CBD5E1] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={onToggleRemember}
                  className="w-4 h-4 accent-[#FF0033] rounded"
                />
                <span>Remember Country</span>
              </label>
            )}
            {selectedCountry !== 'all' && onResetCountry && (
              <button
                type="button"
                onClick={onResetCountry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-xs font-bold text-[#0F172A] dark:text-white hover:border-[#FF1744] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>All Countries</span>
              </button>
            )}
            <Link
              to="/country/india"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-[#FF0033] dark:text-white border border-[#FF0033]/60 bg-white dark:bg-[#080D24] hover:bg-[#FF0033] hover:text-white hover:shadow-[0_0_16px_rgba(255,0,51,0.55)] transition-all whitespace-nowrap"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
          {COUNTRIES.map((country) => {
            const isSelected = selectedCountry === country.slug;
            return (
              <Link
                key={country.slug}
                to={country.path}
                onClick={() => onSelectCountry?.(country.slug)}
                className={`group relative rounded-2xl px-2.5 py-3.5 flex flex-col items-center text-center transition-all border backdrop-blur-md ${
                  isSelected
                    ? 'bg-[#FF0033]/12 border-[#FF1744] shadow-[0_0_20px_rgba(255,23,68,0.45)]'
                    : 'bg-white/95 dark:bg-[#080D24]/82 border-slate-200 dark:border-white/18 hover:border-[#00C8FF]/75 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(0,200,255,0.35)]'
                }`}
              >
                {isSelected && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF0033] text-white flex items-center justify-center shadow">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <span className="text-3xl leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]" aria-hidden="true">
                  {country.flag}
                </span>
                <p className="mt-2 text-xs font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors leading-tight">
                  {country.shortName}
                </p>
                <p className="mt-0.5 text-[10px] font-mono text-[#64748B] dark:text-[#CBD5E1]/70">
                  {country.currency}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
