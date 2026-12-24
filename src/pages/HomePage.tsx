import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Globe,
  Headphones,
  Layers,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  HOMEPAGE_FAQS,
  TOOLS,
  filterAndSortTools,
  getCategoryById,
  getFeaturedTools,
} from '../data/tools';
import { GUIDES, getGuideCategoryById } from '../data/guides';
import { useSEO } from '../hooks/useSEO';
import { HeroIllustration } from '../components/HeroIllustration';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { NetworkSection } from '../components/NetworkSection';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { NEON_ORB_STYLES } from '../components/CircularOrb';
import {
  ToolDiscoveryFilterBar,
  type DiscoveryFilterState,
} from '../components/ToolDiscoveryFilterBar';
import { FaqAccordion } from '../components/FaqAccordion';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const HomePage: React.FC = () => {
  const [filters, setFilters] = useState<DiscoveryFilterState>({
    query: '',
    country: 'all',
    filterCategory: 'all',
    toolType: 'all',
    contentType: 'all',
    sort: 'relevant',
  });

  useSEO({
    title: 'RajYouTubeBox — YouTube Creator Tools & Resources',
    description: `Create smarter, optimize better, and grow your channel with ${TOOLS.length} free browser-based YouTube creator tools, calculators, SEO generators, and practical creator guides. Part of RajToolBox Network.`,
    path: '/',
    faqs: HOMEPAGE_FAQS,
  });

  const isFiltering = Boolean(
    filters.query.trim() ||
      filters.country !== 'all' ||
      filters.filterCategory !== 'all' ||
      filters.toolType !== 'all' ||
      filters.contentType !== 'all' ||
      filters.sort !== 'relevant'
  );

  const directoryTools = useMemo(() => filterAndSortTools(filters), [filters]);
  const featuredTools = useMemo(() => getFeaturedTools(), []);

  const handleFilterChange = (next: Partial<DiscoveryFilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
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
    <div className="overflow-x-clip">
      {/* 1. Futuristic 3D Neon Hero Section */}
      <section className="relative pt-6 sm:pt-12 pb-8 sm:pb-12 w-full max-w-full">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left min-w-0">
              <p className="text-xs sm:text-sm font-black tracking-[0.28em] uppercase text-[#FF0033] dark:text-[#FF5E7E]">
                ALL-IN-ONE
              </p>
              <h1 className="text-3xl min-[360px]:text-4xl sm:text-5xl lg:text-[58px] font-black tracking-tight leading-[1.08] text-[#0F172A] dark:text-white">
                <span className="block">YouTube Tools</span>
                <span className="mt-1 inline-flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 bg-gradient-to-r from-[#FF0033] via-[#FF4D6D] to-[#FF1744] bg-clip-text text-transparent">
                  Platform
                  <svg
                    viewBox="0 0 28 28"
                    className="w-7 h-7 sm:w-10 sm:h-10 text-[#FF1744] drop-shadow-[0_0_16px_rgba(255,23,68,0.85)] shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 4L24 14L5 24V4Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Create, optimize, grow, and manage your YouTube channel with{' '}
                <strong className="text-[#0F172A] dark:text-white font-bold">
                  {TOOLS.length} free browser-based tools &amp; calculators
                </strong>{' '}
                across {CATEGORIES.length} creator categories.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-neon-red text-sm sm:text-[15px] font-extrabold tracking-wide whitespace-nowrap"
                >
                  <span>Explore YouTube Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 dark:border-[#00C8FF]/55 bg-white/80 dark:bg-[#080D24]/75 text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00F5FF] hover:shadow-[0_0_18px_rgba(0,200,255,0.4)] transition-all whitespace-nowrap"
                >
                  <span>Browse 15 Categories</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>

          {/* 2. 4-Column Feature Highlight Bar */}
          <div className="mt-8 sm:mt-10 glass-panel rounded-2xl lg:rounded-full px-3 sm:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x divide-slate-200 dark:divide-white/12">
            {[
              {
                icon: Users,
                title: `${TOOLS.length} Tools`,
                sub: 'Free Browser Utilities',
                color: 'text-[#EC4899]',
              },
              {
                icon: Rocket,
                title: 'Grow Faster',
                sub: 'Planning & Projections',
                color: 'text-[#FF1744]',
              },
              {
                icon: Layers,
                title: 'Optimize Smarter',
                sub: 'SEO, Thumbnails & SRT',
                color: 'text-[#A020F0] dark:text-[#E879F9]',
              },
              {
                icon: Wallet,
                title: 'Monetize Better',
                sub: 'RPM, CPM & Earnings',
                color: 'text-[#10B981] dark:text-[#34D399]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center justify-start lg:justify-center gap-2 sm:gap-3 px-1 sm:px-2 min-w-0">
                  <Icon className={`w-5 h-5 sm:w-7 sm:h-7 shrink-0 ${item.color}`} />
                  <div className="text-left min-w-0">
                    <p className="text-xs sm:text-[15px] font-extrabold text-[#0F172A] dark:text-white leading-tight break-words">
                      {item.title}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#475569] dark:text-[#CBD5E1]/75 leading-tight mt-0.5 break-words">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. Wide Red-Glowing Global Search Bar + Combined Filters */}
          <div className="mt-7 max-w-5xl mx-auto">
            <ToolDiscoveryFilterBar
              filters={filters}
              resultCount={directoryTools.length}
              totalCount={TOOLS.length}
              onChange={handleFilterChange}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Immediate Live Results when actively searching/filtering */}
          {isFiltering && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                  Matching Tools ({directoryTools.length})
                </h2>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-xs font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
                >
                  Clear Filters
                </button>
              </div>
              {directoryTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {directoryTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              ) : (
                <div className="glass-panel rounded-2xl p-10 text-center">
                  <p className="text-base font-bold text-[#0F172A] dark:text-white">
                    No matching YouTube tools found
                  </p>
                  <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/75 mt-1">
                    Try a shorter keyword like &ldquo;earnings&rdquo;, &ldquo;tags&rdquo;, &ldquo;thumbnail&rdquo;, &ldquo;CTR&rdquo;, or &ldquo;Shorts&rdquo;.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. Slow Auto-Scrolling Circular 3D Category Carousel (15 Categories) */}
      <CategoryCarousel />

      {/* 5. Practical YouTube Creator Guides Preview */}
      <section aria-labelledby="home-guides-heading" className="py-10 sm:py-12 w-full max-w-full">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#A020F0]/18 border border-[#A020F0]/50 text-[#9333EA] dark:text-[#E879F9] shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h2
                  id="home-guides-heading"
                  className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
                >
                  YouTube Creator Guides
                </h2>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/75">
                  Actionable tutorials paired with our free creator tools
                </p>
              </div>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-[#FF0033] dark:text-white border border-[#FF0033]/60 bg-white dark:bg-[#080D24] hover:bg-[#FF0033] hover:text-white transition-all whitespace-nowrap"
            >
              <span>View All Guides</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GUIDES.slice(0, 3).map((guide) => {
              const cat = getGuideCategoryById(guide.category);
              return (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}`}
                  className="group glass-panel rounded-2xl p-5 border border-slate-200 dark:border-white/12 hover:border-[#00C8FF]/65 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-[#FF0033] dark:text-[#00F5FF] truncate">{cat?.shortName}</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8] shrink-0">
                        <Clock className="w-3 h-3" />
                        {guide.readingTime}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0F172A] dark:text-white leading-snug group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors">
                      {guide.shortTitle}
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed line-clamp-2">
                      {guide.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8] group-hover:underline">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Two Promotional 3D Cards */}
      <section className="py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Grow Your YouTube Channel */}
          <div className="relative rounded-3xl overflow-hidden border border-[#FF1744]/55 bg-gradient-to-br from-[#FF0033]/25 via-[#2A0B2E] to-[#080D24] p-7 sm:p-9 shadow-[0_14px_45px_-12px_rgba(255,0,51,0.5)] flex items-center justify-between gap-4">
            <div className="relative z-10 max-w-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Grow Your YouTube Channel
              </h2>
              <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                Use structured calculators and generators for SEO, pacing, analytics, and audience planning.
              </p>
              <Link
                to="/categories/channel-growth"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#FF0033] text-xs sm:text-sm font-extrabold hover:bg-[#FFF1F2] shadow-lg transition-all whitespace-nowrap"
              >
                <span>Start Growing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="hidden sm:flex w-28 h-28 rounded-full bg-gradient-to-br from-[#FF1744] to-[#A020F0] items-center justify-center shadow-[0_0_40px_rgba(255,23,68,0.65)] shrink-0 animate-float-slow">
              <Rocket className="w-14 h-14 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
            </div>
          </div>

          {/* Monetize & Track Earnings */}
          <div className="relative rounded-3xl overflow-hidden border border-[#00C8FF]/55 bg-gradient-to-br from-[#005B8F]/35 via-[#07203A] to-[#080D24] p-7 sm:p-9 shadow-[0_14px_45px_-12px_rgba(0,200,255,0.45)] flex items-center justify-between gap-4">
            <div className="relative z-10 max-w-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Monetize &amp; Track Earnings
              </h2>
              <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                Estimate ad revenue, compare RPM vs. CPM, and model channel goals with currency presets inside each tool.
              </p>
              <Link
                to="/categories/monetization"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0284C7] text-xs sm:text-sm font-extrabold hover:bg-[#F0F9FF] shadow-lg transition-all whitespace-nowrap"
              >
                <span>Explore Monetization</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="hidden sm:flex w-28 h-28 rounded-full bg-gradient-to-br from-[#00C8FF] to-[#10B981] items-center justify-center shadow-[0_0_40px_rgba(0,200,255,0.65)] shrink-0 animate-float-slow">
              <TrendingUp className="w-14 h-14 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. 5-Item Value Strip */}
      <section className="py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-2xl px-5 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: Zap, label: 'Easy & Powerful Tools', color: 'text-[#FFB703]' },
              { icon: ShieldCheck, label: 'Transparent Formulas', color: 'text-[#00C8FF]' },
              { icon: Layers, label: 'For Creators & Editors', color: 'text-[#FF1744]' },
              { icon: Users, label: 'Growth & Optimization', color: 'text-[#A020F0] dark:text-[#E879F9]' },
              { icon: Headphones, label: 'Free Browser Utilities', color: 'text-[#00F5FF]' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <Icon className={`w-5 h-5 shrink-0 ${item.color}`} />
                  <span className="text-xs font-bold text-[#0F172A] dark:text-white leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Featured YouTube Tools (5 Glowing Horizontal Cards) */}
      <section aria-labelledby="featured-tools-heading" className="py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFB703]/18 border border-[#FFB703]/55 text-[#D97706] dark:text-[#FFD166] shadow-[0_0_16px_rgba(255,183,3,0.45)]">
                <Trophy className="w-5 h-5" />
              </span>
              <h2
                id="featured-tools-heading"
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
              >
                Featured YouTube Tools
              </h2>
            </div>

            <Link
              to="/tools"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-[#FF0033] dark:text-white border border-[#FF0033]/60 bg-white dark:bg-[#080D24] hover:bg-[#FF0033] hover:text-white hover:shadow-[0_0_16px_rgba(255,0,51,0.55)] transition-all whitespace-nowrap"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {featuredTools.map((tool) => {
              const cat = getCategoryById(tool.category);
              const accent = tool.accent || cat?.accent || 'red';
              const palette = NEON_ORB_STYLES[accent];
              return (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className={`group rounded-2xl p-4 glass-panel border transition-all flex items-center justify-between gap-3 ${palette.borderHover} hover:-translate-y-0.5`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${palette.ring} p-[1.5px] shrink-0 shadow-[0_0_16px_rgba(255,0,51,0.3)]`}
                    >
                      <span className={`w-full h-full rounded-[10px] ${palette.bg} flex items-center justify-center ${palette.iconColor}`}>
                        <ToolIcon name={tool.iconName} className="w-5 h-5" />
                      </span>
                    </span>
                    <span className="text-xs sm:text-[13px] font-extrabold text-[#0F172A] dark:text-white leading-snug group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors">
                      {tool.shortName}
                    </span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-[#FF0033]/15 text-[#FF0033] dark:text-white group-hover:bg-[#FF0033] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Preserved Adsterra Mid-Page Units (Outside tool workspaces) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
        <div className="flex justify-center">
          <AdsterraBanner slot="300x250" />
        </div>
      </div>

      {/* 9. Complete Filterable Tools Directory */}
      <section id="tools-directory" aria-labelledby="directory-heading" className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] dark:text-[#00F5FF]">
                <Globe className="w-3.5 h-3.5" />
                <span>Complete Tools Directory</span>
              </p>
              <h2
                id="directory-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
              >
                All {TOOLS.length} Free YouTube Creator Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="text-sm font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline whitespace-nowrap"
            >
              Open Full Directory →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOOLS.slice(0, 9).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-neon-red text-sm font-extrabold"
            >
              <span>Browse All {TOOLS.length} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Preserved Native Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdsterraNativeBanner />
      </div>

      {/* 10. Explore the RajToolBox Network — All 26 Specialized Platforms */}
      <NetworkSection />

      {/* 11. Homepage FAQs */}
      <section aria-labelledby="home-faq-heading" className="py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2
              id="home-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]/80">
              Honest answers about formulas, browser privacy, guides, and the RajToolBox Network.
            </p>
          </div>
          <FaqAccordion items={HOMEPAGE_FAQS} />
        </div>
      </section>
    </div>
  );
};
