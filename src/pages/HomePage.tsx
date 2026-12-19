import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  HOMEPAGE_FAQS,
  TOOLS,
  filterAndSortTools,
  getFeaturedTools,
  getRecentlyAddedTools,
} from '../data/tools';
import { getCountryBySlug } from '../data/countries';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { HeroIllustration } from '../components/HeroIllustration';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon, ToolIcon } from '../components/ToolIcon';
import { CreatorDashboardPreview } from '../components/CreatorDashboardPreview';
import { FaqAccordion } from '../components/FaqAccordion';
import { CountryGrid } from '../components/CountryGrid';
import {
  ToolDiscoveryFilterBar,
  type DiscoveryFilterState,
} from '../components/ToolDiscoveryFilterBar';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

const POPULAR_TOOL_IDS = [
  'title-generator',
  'earnings',
  'watch-time',
  'thumbnail-preview',
  'tag-generator',
];

const WHY_ITEMS = [
  {
    number: '01',
    title: 'Free creator utilities',
    description:
      'Every calculator, generator, and workflow planner on RajYouTubeBox is free to access with no paywalls or subscriptions.',
  },
  {
    number: '02',
    title: 'Easy calculations',
    description:
      'Transparent formulas, plain-language inputs, and step-by-step worked examples take the guesswork out of creator math.',
  },
  {
    number: '03',
    title: 'Mobile-friendly',
    description:
      'Responsive interfaces work comfortably whether you are editing at a desktop workstation or checking metrics on your phone.',
  },
  {
    number: '04',
    title: 'No installation',
    description:
      'Run every tool instantly inside your web browser without downloading desktop software, extensions, or spreadsheets.',
  },
  {
    number: '05',
    title: 'Fast results',
    description:
      'Client-side computation delivers immediate answers, instant schedule generation, and one-click result copying.',
  },
  {
    number: '06',
    title: 'Privacy-conscious tools',
    description:
      'Calculations and thumbnail image checks run locally in your browser. Your numbers and thumbnails stay on your device.',
  },
];

export const HomePage: React.FC = () => {
  const { preferredCountry, remember, setPreferredCountry, toggleRemember, clearPreference } =
    useCountryPreference();

  const [filters, setFilters] = useState<DiscoveryFilterState>(() => ({
    query: '',
    country: remember ? preferredCountry : 'all',
    filterCategory: 'all',
    toolType: 'all',
    contentType: 'all',
    sort: 'relevant',
  }));

  useSEO({
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.defaultDescription,
    path: '/',
    faqs: HOMEPAGE_FAQS,
  });

  const popularShortcuts = useMemo(
    () =>
      POPULAR_TOOL_IDS.map((id) => TOOLS.find((t) => t.id === id)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const featuredTools = useMemo(() => getFeaturedTools().slice(0, 6), []);
  const recentlyAddedTools = useMemo(() => getRecentlyAddedTools(6), []);

  const filteredTools = useMemo(() => filterAndSortTools(filters), [filters]);
  const activeCountry = useMemo(
    () => (filters.country !== 'all' ? getCountryBySlug(filters.country) : undefined),
    [filters.country]
  );

  const handleFilterChange = (next: Partial<DiscoveryFilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
    if (next.country !== undefined) {
      setPreferredCountry(next.country);
    }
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
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0B0B0F] pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#FF0033] dark:text-[#FF4D6A]">
                RajYouTubeBox — International YouTube Creator Toolkit
              </p>

              <h1 className="text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-[#171717] dark:text-[#F5F5F5]">
                Free YouTube Tools for Creators
              </h1>

              <p className="text-base sm:text-[17px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed max-w-xl">
                Explore {TOOLS.length} free browser utilities for YouTube creators, channel owners,
                editors, and digital marketers across 10 countries. Calculate earnings, optimize
                titles &amp; tags, preview thumbnails, and plan uploads cleanly.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All {TOOLS.length} Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#countries"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Browse 10 Countries</span>
                </a>
              </div>

              {/* Popular Tools Quick Shortcuts */}
              <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#262626]">
                <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-3">
                  Popular Shortcuts
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularShortcuts.map((tool) => (
                    <Link
                      key={tool.id}
                      to={
                        activeCountry && ['earnings', 'revenue-goal', 'rpm-cpm'].includes(tool.id)
                          ? `${tool.path}?currency=${activeCountry.currency}`
                          : tool.path
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F5F5F5] dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] text-xs font-medium text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] hover:bg-[#FFF4F2] dark:hover:bg-[#2B1719] hover:text-[#FF0033] dark:hover:text-[#FF4D6A] transition-colors whitespace-nowrap"
                    >
                      <ToolIcon name={tool.iconName} className="w-3.5 h-3.5 text-[#FF0033] dark:text-[#FF4D6A]" />
                      <span>{tool.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Original Desktop Illustration */}
            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile 320x50 Banner between Hero and Country Selector */}
      <div className="md:hidden py-5 px-4 flex justify-center border-t border-[#E5E7EB] dark:border-[#262626]">
        <AdsterraBanner slot="320x50" mediaQuery="(max-width: 767px)" />
      </div>

      {/* 10-COUNTRY INTERNATIONAL SELECTOR (VISIBLE ON HOMEPAGE) */}
      <CountryGrid
        selectedCountry={filters.country}
        remember={remember}
        onToggleRemember={() => toggleRemember()}
        onSelectCountry={(slug) => setPreferredCountry(slug)}
        onResetCountry={() => {
          clearPreference();
          handleFilterChange({ country: 'all' });
        }}
      />

      {/* FEATURED TOOLS ROW */}
      {featuredTools.length > 0 && (
        <section
          aria-labelledby="featured-tools-heading"
          className="py-14 sm:py-16 border-b border-[#E5E7EB] dark:border-[#262626]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A] mb-1.5">
                  Most Used Creator Utilities
                </p>
                <h2
                  id="featured-tools-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F5]"
                >
                  Featured YouTube Tools
                </h2>
              </div>
              <a
                href="#tools-directory"
                className="text-sm font-semibold text-[#FF0033] dark:text-[#FF4D6A] hover:underline whitespace-nowrap"
              >
                Jump to full directory ↓
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} currency={activeCountry?.currency} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ADVANCED SEARCH + COMBINED FILTERS + ALL 22 TOOLS DIRECTORY */}
      <section
        id="tools-directory"
        aria-labelledby="tools-directory-heading"
        className="py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A] mb-2">
              Creator Toolkit · {TOOLS.length} Free Published Utilities
            </p>
            <h2
              id="tools-directory-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F5]"
            >
              All YouTube Creator Tools
            </h2>
          </div>

          <div className="mb-8">
            <ToolDiscoveryFilterBar
              filters={filters}
              resultCount={filteredTools.length}
              totalCount={TOOLS.length}
              onChange={handleFilterChange}
              onClearAll={handleClearAll}
              rememberCountry={remember}
              onToggleRememberCountry={() => toggleRemember()}
            />
          </div>

          {/* Tools Grid */}
          {filteredTools.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5] dark:bg-[#171717] p-10 text-center">
              <p className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                No tools found matching your filters.
              </p>
              <p className="mt-1.5 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                Try clearing your search term or relaxing one of the selected filters.
              </p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-4 px-4 py-2 rounded-xl bg-[#FF0033] text-white text-xs font-semibold hover:bg-[#B91C1C] transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} currency={activeCountry?.currency} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* RECENTLY ADDED TOOLS */}
      {recentlyAddedTools.length > 0 && (
        <section
          aria-labelledby="recent-tools-heading"
          className="py-14 sm:py-16 bg-[#F5F5F5]/60 dark:bg-[#111116] border-y border-[#E5E7EB] dark:border-[#262626]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A] mb-1.5">
                  Latest Additions
                </p>
                <h2
                  id="recent-tools-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F5]"
                >
                  Recently Added Tools
                </h2>
              </div>
              <Link
                to="/tools"
                className="text-sm font-semibold text-[#FF0033] dark:text-[#FF4D6A] hover:underline whitespace-nowrap"
              >
                Browse all {TOOLS.length} tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentlyAddedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} currency={activeCountry?.currency} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED CREATOR DASHBOARD PREVIEW (DEMO DATA) */}
      <CreatorDashboardPreview />

      {/* BROWSE BY CATEGORIES */}
      <section
        id="categories-section"
        aria-labelledby="categories-heading"
        className="py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
                Organized by Creator Workflow
              </p>
              <h2
                id="categories-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
              >
                Explore Tool Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="text-sm font-semibold text-[#E62117] dark:text-[#FF7770] hover:underline whitespace-nowrap"
            >
              View all categories
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CATEGORIES.map((category) => {
              const count = TOOLS.filter((t) => t.category === category.id).length;
              return (
                <Link
                  key={category.id}
                  to={`/categories/${category.id}`}
                  className="group rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-5 hover:border-[#FF7770] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center mb-4">
                      <CategoryIcon name={category.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-[15px] font-bold text-[#20242B] dark:text-[#F3F5F8] group-hover:text-[#E62117] dark:group-hover:text-[#FF7770] transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#E9EAEE] dark:border-[#242A36] text-xs font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                    {count} {count === 1 ? 'Tool' : 'Tools'} →
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <AdsterraBanner slot="300x250" />
          </div>
        </div>
      </section>

      {/* WHY RAJYOUTUBEBOX */}
      <section
        aria-labelledby="why-heading"
        className="py-16 sm:py-20 bg-[#F8F9FB] dark:bg-[#141820] border-y border-[#E9EAEE] dark:border-[#242A36]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
              Built for Practical Creator Workflows
            </p>
            <h2
              id="why-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
            >
              Why RajYouTubeBox?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_ITEMS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6"
              >
                <p className="text-xs font-mono font-bold text-[#E62117] dark:text-[#FF7770] mb-2">
                  {item.number}.
                </p>
                <h3 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NATIVE BANNER BETWEEN INFORMATIONAL SECTIONS */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AdsterraNativeBanner />
      </div>

      {/* FAQ SECTION WITH DESKTOP SIDEBAR (160x300) */}
      <section aria-labelledby="home-faq-heading" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-10 items-start">
            <div className="min-w-0">
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
                  Common Questions
                </p>
                <h2
                  id="home-faq-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
                >
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion items={HOMEPAGE_FAQS} />
            </div>

            <div className="hidden xl:block sticky top-24 pt-12">
              <AdsterraBanner slot="160x300" mediaQuery="(min-width: 1280px)" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
