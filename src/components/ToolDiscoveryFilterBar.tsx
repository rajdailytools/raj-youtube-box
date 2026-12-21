import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import {
  CONTENT_TYPES,
  FILTER_CATEGORIES,
  TOOL_TYPES,
  getSearchSuggestions,
  type ContentType,
  type FilterCategory,
  type SortOption,
  type ToolType,
} from '../data/tools';

export interface DiscoveryFilterState {
  query: string;
  country: string;
  filterCategory: FilterCategory;
  toolType: ToolType | 'all';
  contentType: ContentType | 'all';
  sort: SortOption;
}

interface ToolDiscoveryFilterBarProps {
  filters: DiscoveryFilterState;
  resultCount: number;
  totalCount: number;
  onChange: (next: Partial<DiscoveryFilterState>) => void;
  onClearAll: () => void;
  hideCountrySelect?: boolean;
  rememberCountry?: boolean;
  onToggleRememberCountry?: () => void;
  defaultExpanded?: boolean;
}

export const ToolDiscoveryFilterBar: React.FC<ToolDiscoveryFilterBarProps> = ({
  filters,
  resultCount,
  totalCount,
  onChange,
  onClearAll,
  hideCountrySelect = false,
  rememberCountry = false,
  onToggleRememberCountry,
  defaultExpanded = false,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(defaultExpanded);

  const suggestions = useMemo(() => getSearchSuggestions(filters.query, 6), [filters.query]);

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; clear: () => void }> = [];
    if (filters.query.trim()) {
      chips.push({
        key: 'query',
        label: `Search: "${filters.query.trim()}"`,
        clear: () => onChange({ query: '' }),
      });
    }
    if (!hideCountrySelect && filters.country !== 'all') {
      const c = COUNTRIES.find((item) => item.slug === filters.country);
      chips.push({
        key: 'country',
        label: `Country: ${c ? `${c.flag} ${c.shortName}` : filters.country}`,
        clear: () => onChange({ country: 'all' }),
      });
    }
    if (filters.filterCategory !== 'all') {
      const cat = FILTER_CATEGORIES.find((c) => c.id === filters.filterCategory);
      chips.push({
        key: 'filterCategory',
        label: `Category: ${cat?.label || filters.filterCategory}`,
        clear: () => onChange({ filterCategory: 'all' }),
      });
    }
    if (filters.toolType !== 'all') {
      const tt = TOOL_TYPES.find((t) => t.id === filters.toolType);
      chips.push({
        key: 'toolType',
        label: `Type: ${tt?.label || filters.toolType}`,
        clear: () => onChange({ toolType: 'all' }),
      });
    }
    if (filters.contentType !== 'all') {
      const ct = CONTENT_TYPES.find((t) => t.id === filters.contentType);
      chips.push({
        key: 'contentType',
        label: `Content: ${ct?.label || filters.contentType}`,
        clear: () => onChange({ contentType: 'all' }),
      });
    }
    if (filters.sort !== 'relevant') {
      const sortLabel = filters.sort === 'recent' ? 'Recently Added' : 'Alphabetical';
      chips.push({
        key: 'sort',
        label: `Sort: ${sortLabel}`,
        clear: () => onChange({ sort: 'relevant' }),
      });
    }
    return chips;
  }, [filters, hideCountrySelect, onChange]);

  const filterSelectClass =
    'w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#050711]/85 text-xs sm:text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] outline-none';

  return (
    <div className="w-full max-w-full min-w-0 space-y-3.5">
      {/* Glowing Global Search Bar + Filter Toggle Button */}
      <div className="flex items-center gap-2 sm:gap-3 w-full min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF0033] dark:text-[#FF5E7E] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.query}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
            onChange={(e) => {
              onChange({ query: e.target.value });
              setShowSuggestions(true);
            }}
            placeholder="Search YouTube tools, calculators or categories..."
            aria-label="Search YouTube tools, calculators or categories"
            className="w-full min-w-0 pl-10 sm:pl-12 pr-9 sm:pr-11 py-3 sm:py-4 rounded-full border-2 border-[#FF1744]/75 bg-white dark:bg-[#080D24]/92 text-xs min-[390px]:text-sm sm:text-[15px] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#CBD5E1]/65 shadow-[0_0_24px_rgba(255,23,68,0.28)] focus:shadow-[0_0_32px_rgba(255,23,68,0.48)] focus:border-[#FF1744] outline-none transition-all"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ query: '' })}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#FF1744]"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl bg-white dark:bg-[#080D24] border border-slate-200 dark:border-[#FF1744]/35 shadow-2xl p-2 backdrop-blur-xl">
              <p className="px-3 py-1 text-[11px] font-bold text-slate-500 dark:text-[#00F5FF]">
                {filters.query.trim() ? 'Suggestions' : 'Popular searches'}
              </p>
              <ul className="space-y-0.5">
                {suggestions.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onChange({ query: item });
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm text-[#0F172A] dark:text-white hover:bg-[#FF0033]/10 dark:hover:bg-[#FF0033]/20 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
          aria-label="Toggle combined filters"
          className={`inline-flex items-center justify-center gap-2 h-[50px] sm:h-[56px] px-4 sm:px-5 rounded-full border-2 text-xs sm:text-sm font-bold transition-all shrink-0 ${
            filtersOpen || activeChips.length > 0
              ? 'border-[#00C8FF] bg-[#00C8FF]/15 text-[#0284C7] dark:text-[#00F5FF] shadow-[0_0_20px_rgba(0,200,255,0.4)]'
              : 'border-[#FF1744]/65 bg-white dark:bg-[#080D24]/92 text-[#0F172A] dark:text-white hover:border-[#00C8FF] shadow-[0_0_18px_rgba(255,23,68,0.22)]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
        </button>
      </div>

      {/* Expandable Combined Filters Panel */}
      {filtersOpen && (
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              hideCountrySelect ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
            } gap-3`}
          >
            {!hideCountrySelect && (
              <div>
                <label htmlFor="flt-country" className="block text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">
                  Country
                </label>
                <select
                  id="flt-country"
                  value={filters.country}
                  onChange={(e) => onChange({ country: e.target.value })}
                  className={filterSelectClass}
                >
                  <option value="all">All Countries (10)</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.flag} {c.shortName} ({c.currency})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="flt-cat" className="block text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">
                Category
              </label>
              <select
                id="flt-cat"
                value={filters.filterCategory}
                onChange={(e) => onChange({ filterCategory: e.target.value as FilterCategory })}
                className={filterSelectClass}
              >
                <option value="all">All Categories</option>
                {FILTER_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="flt-type" className="block text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">
                Tool Type
              </label>
              <select
                id="flt-type"
                value={filters.toolType}
                onChange={(e) => onChange({ toolType: e.target.value as ToolType | 'all' })}
                className={filterSelectClass}
              >
                <option value="all">All Types</option>
                {TOOL_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="flt-content" className="block text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">
                Content Type
              </label>
              <select
                id="flt-content"
                value={filters.contentType}
                onChange={(e) => onChange({ contentType: e.target.value as ContentType | 'all' })}
                className={filterSelectClass}
              >
                <option value="all">All Formats</option>
                {CONTENT_TYPES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="flt-sort" className="block text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">
                Sort By
              </label>
              <select
                id="flt-sort"
                value={filters.sort}
                onChange={(e) => onChange({ sort: e.target.value as SortOption })}
                className={filterSelectClass}
              >
                <option value="relevant">Most Relevant</option>
                <option value="recent">Recently Added</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/10 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-[#0F172A] dark:text-white tabular-nums">
                Showing {resultCount} of {totalCount} tools
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 text-[#0F172A] dark:text-white hover:border-[#FF1744] transition-colors"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!hideCountrySelect && onToggleRememberCountry && (
                <label className="inline-flex items-center gap-1.5 font-medium text-[#475569] dark:text-[#CBD5E1] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberCountry}
                    onChange={onToggleRememberCountry}
                    className="w-3.5 h-3.5 accent-[#FF0033] rounded"
                  />
                  <span>Remember My Country</span>
                </label>
              )}
              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="font-bold text-[#FF0033] dark:text-[#FF5E7E] hover:underline"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Compact Result Summary when collapsed and filtering */}
      {!filtersOpen && activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-1 text-xs">
          <span className="font-bold text-[#0F172A] dark:text-white tabular-nums">
            {resultCount} of {totalCount} results:
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-[#080D24] border border-slate-200 dark:border-white/20 text-[#0F172A] dark:text-white hover:border-[#FF1744]"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAll}
            className="font-bold text-[#FF0033] dark:text-[#FF5E7E] hover:underline ml-1"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};
