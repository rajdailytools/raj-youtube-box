import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  TOOLS,
  getCategoryById,
  getToolsInCategory,
} from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { CircularOrb } from '../components/CircularOrb';
import { CircularToolCard } from '../components/CircularToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const CategoriesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = slug ? getCategoryById(slug) : undefined;

  useSEO({
    title: activeCategory
      ? `${activeCategory.name} — Free YouTube Creator Tools`
      : `All 15 YouTube Tool Categories — RajYouTubeBox`,
    description: activeCategory
      ? activeCategory.description
      : `Browse ${TOOLS.length} free YouTube creator tools across 15 specialized categories including Growth, SEO, Video Editing, Thumbnails, Monetization, Shorts, and Branding.`,
    path: activeCategory ? `/categories/${activeCategory.id}` : '/categories',
    breadcrumbs: activeCategory
      ? [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: activeCategory.name, path: `/categories/${activeCategory.id}` },
        ]
      : [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ],
  });

  const categoryTools = useMemo(() => {
    if (!activeCategory) return [];
    const base = getToolsInCategory(activeCategory.id);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((t) =>
      `${t.name} ${t.shortName} ${t.description} ${t.keywords.join(' ')}`
        .toLowerCase()
        .includes(q)
    );
  }, [activeCategory, searchQuery]);

  /* ===== SINGLE CATEGORY OPENING VIEW: TOOLS AS CIRCULAR 3D NEON ORBS ===== */
  if (activeCategory) {
    const allCount = getToolsInCategory(activeCategory.id).length;
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6">
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] dark:text-[#00F5FF] hover:text-[#FF0033] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All 15 Categories</span>
          </Link>
        </div>

        {/* Large Circular 3D Category Hero */}
        <header className="glass-panel rounded-3xl p-7 sm:p-10 mb-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8 text-center md:text-left">
          <CircularOrb accent={activeCategory.accent} size="xl">
            <CategoryIcon name={activeCategory.iconName} className="w-12 h-12" />
          </CircularOrb>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-black uppercase tracking-widest text-[#FF0033] dark:text-[#00F5FF]">
              {allCount} {allCount === 1 ? 'Tool' : 'Tools'} Available · Browser-Based &amp; Free
            </p>
            <h1 className="mt-1.5 text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white">
              {activeCategory.name}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 max-w-2xl leading-relaxed mx-auto md:mx-0">
              {activeCategory.description}
            </p>

            {/* Category Search Filter */}
            <div className="mt-5 relative max-w-md mx-auto md:mx-0">
              <Search className="w-4 h-4 text-[#FF0033] dark:text-[#FF5E7E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search within ${activeCategory.name}...`}
                className="w-full pl-11 pr-10 py-2.5 rounded-full border border-slate-300 dark:border-[#FF1744]/55 bg-white dark:bg-[#050711]/85 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:border-[#00C8FF] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#FF1744]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Circular 3D Tool Icons Grid */}
        {categoryTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
            {categoryTools.map((tool) => (
              <CircularToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-2xl p-10 text-center mb-12">
            <p className="text-base font-bold text-[#0F172A] dark:text-white">
              No tools matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 px-5 py-2 rounded-full btn-neon-red text-xs font-bold"
            >
              Show All {allCount} Tools
            </button>
          </div>
        )}

        {/* Quick Category Switcher */}
        <section className="pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white mb-4">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.id !== activeCategory.id).map((c) => (
              <Link
                key={c.id}
                to={`/categories/${c.id}`}
                className="px-3.5 py-2 rounded-full text-xs font-bold border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080D24] text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#00C8FF] hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>

        <div className="my-10 flex justify-center">
          <AdsterraBanner slot="300x250" />
        </div>
        <AdsterraNativeBanner />
      </div>
    );
  }

  /* ===== ALL 15 CATEGORIES OVERVIEW (CIRCULAR 3D ORBS) ===== */
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <header className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-[#FF0033] dark:text-[#00F5FF]">
          15 Specialized Categories · {TOOLS.length} Live Tools
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white">
          All YouTube Tool Categories
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85">
          Tap any circular 3D category orb below to open its interactive creator tools.
        </p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6 lg:gap-8 mb-12">
        {CATEGORIES.map((category, idx) => {
          const count = getToolsInCategory(category.id).length;
          return (
            <Link
              key={category.id}
              to={`/categories/${category.id}`}
              className="group glass-panel rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex flex-col items-center text-center min-w-0 hover:-translate-y-1 transition-all"
            >
              <CircularOrb accent={category.accent} size="lg" crown={idx === 2}>
                <CategoryIcon name={category.iconName} className="w-7 h-7 sm:w-9 sm:h-9" />
              </CircularOrb>
              <h2 className="mt-3 sm:mt-4 text-xs sm:text-sm font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors leading-snug break-words w-full">
                {category.name}
              </h2>
              <p className="mt-1 text-[10px] sm:text-[11px] font-mono font-bold text-[#FF0033] dark:text-[#00F5FF]">
                {count} {count === 1 ? 'Tool' : 'Tools'}
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] text-[#475569] dark:text-[#CBD5E1]/75 line-clamp-2 leading-tight">
                {category.shortDesc}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="my-10 flex justify-center">
        <AdsterraBanner slot="300x250" />
      </div>
      <AdsterraNativeBanner />
    </div>
  );
};
