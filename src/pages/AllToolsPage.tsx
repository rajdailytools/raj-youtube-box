import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import { CATEGORIES, TOOLS, searchTools, type CategoryId } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const AllToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  useSEO({
    title: 'All YouTube Creator Tools — 10 Free Online Calculators & Utilities',
    description:
      'Browse all 10 free YouTube tools on RajYouTubeBox: earnings, watch time, monetization progress, thumbnail size checker, video duration, upload planner, engagement, growth, file size, and revenue goal.',
    path: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const results = useMemo(
    () => searchTools(query, selectedCategory),
    [query, selectedCategory]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <li>
            <Link to="/" className="hover:text-[#E62117] dark:hover:text-[#FF7770]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
            All Tools
          </li>
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
            Complete Creator Directory · {TOOLS.length} Free Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
            All YouTube Creator Tools
          </h1>
          <p className="mt-2.5 text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
            Search by tool name, category, keyword, or creator task to launch the exact calculator
            or utility you need.
          </p>
        </div>

        <div className="w-full lg:max-w-md relative">
          <label htmlFor="all-tools-search" className="sr-only">
            Search all YouTube tools
          </label>
          <Search className="w-4.5 h-4.5 text-[#69717C] dark:text-[#9BA3B0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="all-tools-search"
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search tools, keywords, or creator tasks..."
            className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#F8F9FB] dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] placeholder:text-[#69717C] dark:placeholder:text-[#8E96A4] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#69717C] hover:text-[#20242B] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter tools by category"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-[#20242B] dark:bg-[#F3F5F8] text-white dark:text-[#0E1116]'
              : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140]'
          }`}
        >
          All Tools ({TOOLS.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = TOOLS.filter((t) => t.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#E62117] text-white'
                  : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140]'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-8 items-start">
        <div className="min-w-0">
          {results.length === 0 ? (
            <div className="rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] p-12 text-center">
              <p className="text-base font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                No matching tools found
              </p>
              <p className="mt-1.5 text-sm text-[#69717C] dark:text-[#9BA3B0]">
                Try searching for earnings, watch time, thumbnail, duration, upload schedule, or file
                size.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleQueryChange('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#E62117] text-white text-xs font-semibold hover:bg-[#CC1B12]"
              >
                Show All 10 Tools
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {results.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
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
