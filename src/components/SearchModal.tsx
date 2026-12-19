import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { filterAndSortTools, getSearchSuggestions } from '../data/tools';
import { getCountryBySlug } from '../data/countries';
import { getSavedCountryPreference } from '../hooks/useCountryPreference';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CURRENCY_AWARE_TOOL_IDS = new Set(['earnings', 'revenue-goal', 'rpm-cpm']);

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const savedCountry = useMemo(() => {
    if (!isOpen) return undefined;
    const pref = getSavedCountryPreference();
    return pref.remember && pref.country !== 'all' ? getCountryBySlug(pref.country) : undefined;
  }, [isOpen]);

  const results = useMemo(() => filterAndSortTools({ query, sort: 'relevant' }), [query]);
  const suggestions = useMemo(() => getSearchSuggestions(query, 5), [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelect = (path: string, id: string) => {
    onClose();
    const target =
      savedCountry && CURRENCY_AWARE_TOOL_IDS.has(id)
        ? `${path}?currency=${encodeURIComponent(savedCountry.currency)}`
        : path;
    navigate(target);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search YouTube tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E7EB] dark:border-[#262626]">
          <Search className="w-5 h-5 text-[#6B7280] dark:text-[#9CA3AF] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search YouTube tools, video SEO, thumbnails, channel growth..."
            className="w-full bg-transparent text-[15px] text-[#171717] dark:text-[#F5F5F5] placeholder:text-[#6B7280] dark:placeholder:text-[#9CA3AF] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 rounded-lg text-[#6B7280] hover:text-[#FF0033] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#171717] hover:bg-[#F5F5F5] dark:text-[#9CA3AF] dark:hover:text-white dark:hover:bg-[#262626] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick suggestions */}
        {suggestions.length > 0 && !query.trim() && (
          <div className="px-4 py-2.5 border-b border-[#E5E7EB] dark:border-[#262626] flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#6B7280] dark:text-[#9CA3AF] mr-1">Popular:</span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="px-2.5 py-1 rounded-lg bg-[#F5F5F5] dark:bg-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:text-[#FF0033] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#171717] dark:text-[#F5F5F5]">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                Try searching for title generator, tags, earnings, thumbnail, shorts, or upload time.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E7EB]/70 dark:divide-[#262626]/70">
              {results.map((tool) => (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(tool.path, tool.id)}
                    className="w-full flex items-center justify-between gap-4 px-3.5 py-3 text-left rounded-xl hover:bg-[#FFF4F2] dark:hover:bg-[#2A1516] transition-colors group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#FF0033] dark:text-[#FF4D6A] flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.iconName} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] truncate">
                          {tool.name}
                        </p>
                        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">
                          {tool.categoryName} · {tool.toolType.charAt(0).toUpperCase() + tool.toolType.slice(1)} · Worldwide
                          {savedCountry && CURRENCY_AWARE_TOOL_IDS.has(tool.id)
                            ? ` (${savedCountry.currency})`
                            : ''}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#FF0033] dark:group-hover:text-[#FF4D6A] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
