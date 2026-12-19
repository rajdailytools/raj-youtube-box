import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { TOOLS, filterAndSortTools } from '../data/tools';
import { getCountryBySlug } from '../data/countries';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { ToolCard } from '../components/ToolCard';
import {
  ToolDiscoveryFilterBar,
  type DiscoveryFilterState,
} from '../components/ToolDiscoveryFilterBar';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const AllToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { preferredCountry, remember, setPreferredCountry, toggleRemember } =
    useCountryPreference();

  const initialQuery = searchParams.get('q') || '';
  const paramCountry = searchParams.get('country');
  const initialCountry =
    paramCountry && getCountryBySlug(paramCountry)
      ? paramCountry
      : remember
      ? preferredCountry
      : 'all';

  const [filters, setFilters] = useState<DiscoveryFilterState>({
    query: initialQuery,
    country: initialCountry,
    filterCategory: 'all',
    toolType: 'all',
    contentType: 'all',
    sort: 'relevant',
  });

  useSEO({
    title: `All YouTube Creator Tools — ${TOOLS.length} Free Online Calculators & Generators`,
    description: `Browse all ${TOOLS.length} free YouTube tools on RajYouTubeBox: SEO title, description, tag, hashtag, and chapter generators, thumbnail preview & checker, earnings, RPM/CPM, Shorts planner, and upload tools.`,
    path: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const handleFilterChange = (next: Partial<DiscoveryFilterState>) => {
    const merged = { ...filters, ...next };
    setFilters(merged);
    if (next.country !== undefined) {
      setPreferredCountry(next.country);
    }

    const params: Record<string, string> = {};
    if (merged.query.trim()) params.q = merged.query.trim();
    if (merged.country !== 'all') params.country = merged.country;
    setSearchParams(params, { replace: true });
  };

  const handleClearAll = () => {
    setFilters({
      query: '',
      country: 'all',
      filterCategory: 'all',
      toolType: 'all',
      contentType: 'all',
      sort: 'relevant',
    });
    setSearchParams({}, { replace: true });
  };

  const results = useMemo(() => filterAndSortTools(filters), [filters]);
  const activeCountry = useMemo(
    () => (filters.country !== 'all' ? getCountryBySlug(filters.country) : undefined),
    [filters.country]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#FF4D6A]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#171717] dark:text-[#F5F5F5]">
            All Tools
          </li>
        </ol>
      </nav>

      <div className="max-w-3xl mb-8">
        <p className="text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A] mb-2">
          Complete Creator Directory · {TOOLS.length} Free Published Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F5]">
          All YouTube Creator Tools
        </h1>
        <p className="mt-2.5 text-[15px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
          Filter across 10 countries, 12 categories, tool types, and video formats—or search
          instantly by keyword and creator workflow.
        </p>
      </div>

      <div className="mb-8">
        <ToolDiscoveryFilterBar
          filters={filters}
          resultCount={results.length}
          totalCount={TOOLS.length}
          onChange={handleFilterChange}
          onClearAll={handleClearAll}
          rememberCountry={remember}
          onToggleRememberCountry={() => toggleRemember()}
        />
      </div>

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-8 items-start">
        <div className="min-w-0">
          {results.length === 0 ? (
            <div className="rounded-2xl bg-[#F5F5F5] dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-12 text-center">
              <p className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                No matching tools found
              </p>
              <p className="mt-1.5 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                Try searching for title generator, tags, earnings, thumbnail, shorts, or upload
                time.
              </p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-4 px-4 py-2 rounded-xl bg-[#FF0033] text-white text-xs font-semibold hover:bg-[#B91C1C]"
              >
                Show All {TOOLS.length} Tools
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {results.map((tool) => (
                <ToolCard key={tool.id} tool={tool} currency={activeCountry?.currency} />
              ))}
            </div>
          )}
        </div>

        {/* Desktop Sidebar 160x300 */}
        <div className="hidden xl:block sticky top-24">
          <AdsterraBanner slot="160x300" mediaQuery="(min-width: 1280px)" />
        </div>
      </div>

      {/* Mobile 320x50 Banner below tools directory */}
      <div className="md:hidden mt-10 flex justify-center">
        <AdsterraBanner slot="320x50" mediaQuery="(max-width: 767px)" />
      </div>

      {/* Native Banner below directory */}
      <div className="mt-12">
        <AdsterraNativeBanner />
      </div>
    </div>
  );
};
