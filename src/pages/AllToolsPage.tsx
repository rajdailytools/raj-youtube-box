import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  TOOLS,
  filterAndSortTools,
  type ContentType,
  type FilterCategory,
  type SortOption,
  type ToolType,
} from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { ToolCard } from '../components/ToolCard';
import {
  ToolDiscoveryFilterBar,
  type DiscoveryFilterState,
} from '../components/ToolDiscoveryFilterBar';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const AllToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { remember, toggleRemember } = useCountryPreference();

  const filters: DiscoveryFilterState = {
    query: searchParams.get('q') || '',
    country: searchParams.get('country') || 'all',
    filterCategory: (searchParams.get('category') as FilterCategory) || 'all',
    toolType: (searchParams.get('type') as ToolType | 'all') || 'all',
    contentType: (searchParams.get('content') as ContentType | 'all') || 'all',
    sort: (searchParams.get('sort') as SortOption) || 'relevant',
  };

  useSEO({
    title: `All ${TOOLS.length} YouTube Creator Tools — Free Browser Directory`,
    description: `Browse, search, and filter all ${TOOLS.length} free browser-based YouTube creator tools across 15 categories and 10 global markets.`,
    path: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const handleChange = (next: Partial<DiscoveryFilterState>) => {
    const merged = { ...filters, ...next };
    const params = new URLSearchParams();
    if (merged.query.trim()) params.set('q', merged.query);
    if (merged.country !== 'all') params.set('country', merged.country);
    if (merged.filterCategory !== 'all') params.set('category', merged.filterCategory);
    if (merged.toolType !== 'all') params.set('type', merged.toolType);
    if (merged.contentType !== 'all') params.set('content', merged.contentType);
    if (merged.sort !== 'relevant') params.set('sort', merged.sort);
    setSearchParams(params, { replace: true });
  };

  const handleClearAll = () => setSearchParams({}, { replace: true });

  const filteredTools = useMemo(() => filterAndSortTools(filters), [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <header className="mb-8">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF]">
          Complete Creator Directory · {TOOLS.length} Live Utilities
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white">
          All YouTube Creator Tools
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 max-w-2xl">
          Every calculator, generator, analyzer, planner, and checker runs directly in your browser with zero sign-up required.
        </p>
      </header>

      <div className="mb-8">
        <ToolDiscoveryFilterBar
          filters={filters}
          resultCount={filteredTools.length}
          totalCount={TOOLS.length}
          onChange={handleChange}
          onClearAll={handleClearAll}
          rememberCountry={remember}
          onToggleRememberCountry={() => toggleRemember(!remember)}
          defaultExpanded
        />
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center mb-12">
          <p className="text-lg font-extrabold text-[#0F172A] dark:text-white">
            No matching YouTube tools found
          </p>
          <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]/80">
            Try removing one or more filters or searching with a broader term.
          </p>
          <button
            type="button"
            onClick={handleClearAll}
            className="mt-5 px-6 py-2.5 rounded-full btn-neon-red text-xs font-bold"
          >
            Clear All Filters
          </button>
        </div>
      )}

      <div className="my-10 flex justify-center">
        <AdsterraBanner slot="300x250" />
      </div>
      <AdsterraNativeBanner />
    </div>
  );
};
