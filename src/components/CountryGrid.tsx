import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Globe, RotateCcw } from 'lucide-react';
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
      className="py-12 sm:py-16 bg-[#F5F5F5]/70 dark:bg-[#111116] border-y border-[#E5E7EB] dark:border-[#262626]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A] mb-2">
              <Globe className="w-3.5 h-3.5" />
              <span>10 Supported Markets · Worldwide Utility</span>
            </div>
            <h2
              id="countries-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F5]"
            >
              Explore YouTube Tools by Country
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl">
              Choose your country to discover useful YouTube creator tools and localized content utilities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onToggleRemember && (
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={onToggleRemember}
                  className="w-4 h-4 accent-[#FF0033] rounded"
                />
                <span>Remember My Country</span>
              </label>
            )}
            {selectedCountry !== 'all' && onResetCountry && (
              <button
                type="button"
                onClick={onResetCountry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>All Countries</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 sm:gap-4">
          {COUNTRIES.map((country) => {
            const isSelected = selectedCountry === country.slug;
            return (
              <Link
                key={country.slug}
                to={country.path}
                onClick={() => onSelectCountry?.(country.slug)}
                className={`group relative rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between bg-white dark:bg-[#171717] ${
                  isSelected
                    ? 'border-[#FF0033] ring-2 ring-[#FF0033]/20'
                    : 'border-[#E5E7EB] dark:border-[#262626] hover:border-[#FF0033]/50 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                    {country.flag}
                  </span>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-[#FF0033] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-sm sm:text-[15px] font-bold text-[#171717] dark:text-[#F5F5F5] group-hover:text-[#FF0033] dark:group-hover:text-[#FF4D6A] transition-colors leading-tight">
                    {country.shortName}
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                    {country.currency} · {country.code}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
