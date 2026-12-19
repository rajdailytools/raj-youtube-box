import React, { useMemo, useState } from 'react';
import { ChevronDown, Filter, Search, X } from 'lucide-react';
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
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
    'w-full px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-xs sm:text-sm text-[#171717] dark:text-[#F5F5F5] focus:border-[#FF0033] outline-none';

  return (
    <div className="rounded-2xl bg-[#F5F5F5]/80 dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-4 sm:p-5 space-y-4">
      {/* Global Search + Mobile Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6B7280] dark:text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.query}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onChange={(e) => {
              onChange({ query: e.target.value });
              setShowSuggestions(true);
            }}
            placeholder="Search YouTube tools, video SEO, thumbnails, channel growth..."
            aria-label="Search YouTube tools"
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-sm text-[#171717] dark:text-[#F5F5F5] placeholder:text-[#6B7280] dark:placeholder:text-[#9CA3AF] focus:border-[#FF0033] outline-none"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ query: '' })}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#6B7280] hover:text-[#FF0033]"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] shadow-lg p-1.5">
              <p className="px-2.5 py-1 text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF]">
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
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-sm text-[#171717] dark:text-[#F5F5F5] hover:bg-[#F5F5F5] dark:hover:bg-[#262626] transition-colors"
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
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]"
        >
          <Filter className="w-4 h-4 text-[#FF0033]" />
          <span>Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Combined Filters Grid */}
      <div
        className={`${mobileFiltersOpen ? 'grid' : 'hidden'} md:grid grid-cols-1 sm:grid-cols-2 ${
          hideCountrySelect ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
        } gap-3`}
      >
        {!hideCountrySelect && (
          <div>
            <label htmlFor="flt-country" className="block text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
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
          <label htmlFor="flt-cat" className="block text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
            Category
          </label>
          <select
            id="flt-cat"
            value={filters.filterCategory}
            onChange={(e) => onChange({ filterCategory: e.target.value as FilterCategory })}
            className={filterSelectClass}
          >
            <option value="all">All Categories (12)</option>
            {FILTER_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="flt-type" className="block text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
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
          <label htmlFor="flt-content" className="block text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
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
          <label htmlFor="flt-sort" className="block text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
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

      {/* Results Count, Remember Country, and Active Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB] dark:border-[#262626] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
            Showing {resultCount} of {totalCount} tools
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-[#6B7280]" />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {!hideCountrySelect && onToggleRememberCountry && (
            <label className="inline-flex items-center gap-1.5 font-medium text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer select-none">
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
              className="font-semibold text-[#FF0033] dark:text-[#FF4D6A] hover:underline"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
