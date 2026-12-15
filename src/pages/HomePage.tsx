import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  HOMEPAGE_FAQS,
  TOOLS,
  searchTools,
  type CategoryId,
} from '../data/tools';
import { HeroIllustration } from '../components/HeroIllustration';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon, ToolIcon } from '../components/ToolIcon';
import { CreatorDashboardPreview } from '../components/CreatorDashboardPreview';
import { FaqAccordion } from '../components/FaqAccordion';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

const POPULAR_TOOL_IDS = [
  'earnings',
  'watch-time',
  'thumbnail-checker',
  'video-duration',
  'upload-schedule',
];

const WHY_ITEMS = [
  {
    number: '01',
    title: 'Free creator utilities',
    description:
      'Every calculator and workflow planner on RajYouTubeBox is free to access with no paywalls or subscriptions.',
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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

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

  const filteredTools = useMemo(
    () => searchTools(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0E1116] pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#E62117] dark:text-[#FF7770]">
                RajYouTubeBox — Smart Tools for YouTube Creators
              </p>

              <h1 className="text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-[#20242B] dark:text-[#F3F5F8]">
                Create Better Videos. Grow Smarter.
              </h1>

              <p className="text-base sm:text-[17px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed max-w-xl">
                Explore free YouTube tools for video creators, channel owners and digital marketers.
                Calculate video metrics, plan content, optimize your workflow and make smarter
                creator decisions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#categories-section"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#1A1F29] text-[#20242B] dark:text-[#F3F5F8] hover:border-[#E62117]/50 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Browse Categories</span>
                </a>
              </div>

              {/* Popular Tools Quick Shortcuts */}
              <div className="pt-4 border-t border-[#E9EAEE] dark:border-[#242A36]">
                <p className="text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-3">
                  Popular Shortcuts
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularShortcuts.map((tool) => (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8F9FB] dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] text-xs font-medium text-[#20242B] dark:text-[#F3F5F8] hover:border-[#FF7770] hover:bg-[#FFF4F2] dark:hover:bg-[#2B1719] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors whitespace-nowrap"
                    >
                      <ToolIcon name={tool.iconName} className="w-3.5 h-3.5 text-[#E62117] dark:text-[#FF7770]" />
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

      {/* Mobile 320x50 Banner between Hero and Tools Directory */}
      <div className="md:hidden py-5 px-4 flex justify-center border-t border-[#E9EAEE] dark:border-[#242A36]">
        <AdsterraBanner slot="320x50" mediaQuery="(max-width: 767px)" />
      </div>

      {/* INSTANT SEARCH + ALL 10 TOOLS GRID */}
      <section
        id="tools-directory"
        aria-labelledby="tools-directory-heading"
        className="py-16 sm:py-20 border-t border-[#E9EAEE] dark:border-[#242A36]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
                Creator Toolkit · 10 Free Utilities
              </p>
              <h2
                id="tools-directory-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
              >
                All YouTube Creator Tools
              </h2>
            </div>

            {/* Instant Search Input */}
            <div className="w-full lg:max-w-md relative">
              <label htmlFor="homepage-tool-search" className="sr-only">
                Search YouTube tools
              </label>
              <Search className="w-4.5 h-4.5 text-[#69717C] dark:text-[#9BA3B0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="homepage-tool-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tool name, category, keyword, or task..."
                className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#F8F9FB] dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] placeholder:text-[#69717C] dark:placeholder:text-[#8E96A4] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#69717C] hover:text-[#20242B] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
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
                  : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140] hover:text-[#20242B] dark:hover:text-[#F3F5F8]'
              }`}
            >
              All Tools ({TOOLS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = TOOLS.filter((t) => t.category === cat.id).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#E62117] text-white'
                      : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140] hover:text-[#20242B] dark:hover:text-[#F3F5F8]'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Tools Grid */}
          {filteredTools.length === 0 ? (
            <div className="rounded-2xl border border-[#E9EAEE] dark:border-[#242A36] bg-[#F8F9FB] dark:bg-[#141820] p-10 text-center">
              <p className="text-base font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                No tools found matching your filter.
              </p>
              <p className="mt-1.5 text-sm text-[#69717C] dark:text-[#9BA3B0]">
                Try clearing your search term or switching back to All Tools.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#E62117] text-white text-xs font-semibold hover:bg-[#CC1B12] transition-colors"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </section>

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
