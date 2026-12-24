import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock, Search, Wrench } from 'lucide-react';
import {
  GUIDES,
  GUIDE_CATEGORIES,
  getGuideCategoryById,
  type GuideCategoryId,
} from '../data/guides';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const GuidesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as GuideCategoryId | 'all') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<GuideCategoryId | 'all'>(initialCat);
  const [query, setQuery] = useState('');

  useSEO({
    title: 'YouTube Creator Guides & Tutorials',
    description:
      'Practical YouTube creator guides covering SEO, channel setup, thumbnails, titles & descriptions, analytics, Shorts, publishing schedules, scripting, and sustainable channel growth.',
    path: '/guides',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ],
  });

  const handleCategoryChange = (cat: GuideCategoryId | 'all') => {
    setSelectedCategory(cat);
    const params = new URLSearchParams();
    if (cat !== 'all') params.set('category', cat);
    setSearchParams(params, { replace: true });
  };

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES.filter((g) => {
      if (selectedCategory !== 'all' && g.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        getGuideCategoryById(g.category)?.name.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#CBD5E1]/70">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-semibold text-[#0F172A] dark:text-white">
            Guides
          </li>
        </ol>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF]">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>Creator Education · {GUIDE_CATEGORIES.length} Topics</span>
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white">
          YouTube Creator Guides
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
          Clear, actionable tutorials across YouTube SEO, channel branding, thumbnails, video
          optimization, analytics, Shorts, publishing workflows, and steady channel growth—paired
          directly with free RajYouTubeBox tools.
        </p>
      </header>

      {/* Search & Category Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#FF0033] dark:text-[#FF5E7E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (SEO, thumbnails, CTR, Shorts...)"
            aria-label="Search YouTube guides"
            className="w-full pl-11 pr-4 py-3 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:border-[#00C8FF] outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#FF0033] text-white border-[#FF1744] shadow-[0_0_16px_rgba(255,0,51,0.4)]'
                : 'bg-white dark:bg-[#080D24] text-[#0F172A] dark:text-[#CBD5E1] border-slate-200 dark:border-white/15 hover:border-[#00C8FF]'
            }`}
          >
            All Guides ({GUIDES.length})
          </button>
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#FF0033] text-white border-[#FF1744] shadow-[0_0_16px_rgba(255,0,51,0.4)]'
                  : 'bg-white dark:bg-[#080D24] text-[#0F172A] dark:text-[#CBD5E1] border-slate-200 dark:border-white/15 hover:border-[#00C8FF]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Guide Cards Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredGuides.map((guide) => {
            const cat = getGuideCategoryById(guide.category);
            return (
              <article
                key={guide.slug}
                className="group glass-panel rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-white/12 hover:border-[#00C8FF]/65 transition-all flex flex-col justify-between gap-4 hover:-translate-y-0.5 min-w-0"
              >
                <div className="space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-[#FF0033] dark:text-[#00F5FF] truncate">
                      {cat?.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8] shrink-0">
                      <Clock className="w-3 h-3" />
                      {guide.readingTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white leading-snug group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors">
                    <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">
                    <Wrench className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
                    <span>{guide.relatedToolPaths.length} linked tools</span>
                  </div>
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
                  >
                    <span>Read Complete Guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-10 text-center mb-12">
          <p className="text-base font-bold text-[#0F172A] dark:text-white">
            No guides matched your search
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('all');
            }}
            className="mt-4 px-5 py-2 rounded-full btn-neon-red text-xs font-bold"
          >
            Show All Guides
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
