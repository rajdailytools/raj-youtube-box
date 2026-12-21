import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { filterAndSortTools, getCategoryById, getSearchSuggestions } from '../data/tools';
import { getCountryBySlug } from '../data/countries';
import { getSavedCountryPreference } from '../hooks/useCountryPreference';
import { CircularOrb } from './CircularOrb';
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
  const suggestions = useMemo(() => getSearchSuggestions(query, 6), [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#050711]/75 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search YouTube tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#080D24] border border-slate-200 dark:border-[#FF1744]/40 shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-white/10">
          <Search className="w-5 h-5 text-[#FF0033] dark:text-[#FF5E7E] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search YouTube tools, calculators or categories..."
            className="w-full bg-transparent text-[15px] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#CBD5E1]/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 rounded-full text-slate-400 hover:text-[#FF1744]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {suggestions.length > 0 && !query.trim() && (
          <div className="px-5 py-3 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-[#00F5FF] font-bold mr-1">Popular:</span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-[#0F172A] dark:text-white hover:bg-[#FF0033] hover:text-white transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2.5">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#CBD5E1]/75">
                Try searching for earnings, views, tags, hashtag, CTR, SRT, banner, or shorts.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((tool) => {
                const cat = getCategoryById(tool.category);
                return (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(tool.path, tool.id)}
                      className="w-full flex items-center justify-between gap-4 px-3 py-2.5 text-left rounded-2xl hover:bg-slate-100 dark:hover:bg-white/8 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <CircularOrb accent={tool.accent || cat?.accent || 'red'} size="sm">
                          <ToolIcon name={tool.iconName} className="w-5 h-5" />
                        </CircularOrb>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF]">
                            {tool.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-[#CBD5E1]/70 truncate">
                            {tool.categoryName} · {tool.toolType.charAt(0).toUpperCase() + tool.toolType.slice(1)}
                            {savedCountry && CURRENCY_AWARE_TOOL_IDS.has(tool.id)
                              ? ` · ${savedCountry.currency}`
                              : ''}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF1744] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
