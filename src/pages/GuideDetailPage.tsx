import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Wrench,
} from 'lucide-react';
import { GUIDES, getGuideBySlug, getGuideCategoryById } from '../data/guides';
import { buildCanonicalUrl, SITE_CONFIG } from '../config/site';
import { useSEO } from '../hooks/useSEO';
import { NotFoundPage } from './NotFoundPage';
import { AdsterraBanner } from '../components/AdUnit';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;
  const category = guide ? getGuideCategoryById(guide.category) : undefined;

  useSEO({
    title: guide ? `${guide.title}` : 'Guide Not Found',
    description:
      guide?.description ||
      'Educational YouTube creator guides and practical tutorials on RajYouTubeBox.',
    path: guide ? `/guides/${guide.slug}` : '/guides',
    type: 'article',
    breadcrumbs: guide
      ? [
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: guide.shortTitle, path: `/guides/${guide.slug}` },
        ]
      : undefined,
    extraSchemas: guide
      ? [
          {
            id: 'guide-article-schema',
            data: {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: guide.title,
              description: guide.description,
              dateModified: guide.updatedDate,
              author: {
                '@type': 'Person',
                name: SITE_CONFIG.founder,
                url: buildCanonicalUrl('/about-founder'),
              },
              publisher: {
                '@type': 'Organization',
                name: SITE_CONFIG.networkName,
                url: SITE_CONFIG.parentNetworkUrl,
              },
              mainEntityOfPage: buildCanonicalUrl(`/guides/${guide.slug}`),
            },
          },
        ]
      : undefined,
  });

  if (!guide) return <NotFoundPage />;

  const currentIdx = GUIDES.findIndex((g) => g.slug === guide.slug);
  const prevGuide = currentIdx > 0 ? GUIDES[currentIdx - 1] : undefined;
  const nextGuide = currentIdx < GUIDES.length - 1 ? GUIDES[currentIdx + 1] : undefined;

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B] dark:text-[#CBD5E1]/70">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/guides" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
              Guides
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-semibold text-[#0F172A] dark:text-white truncate max-w-[220px] sm:max-w-none">
            {guide.shortTitle}
          </li>
        </ol>
      </nav>

      <article className="space-y-8">
        <header className="glass-panel rounded-3xl p-6 sm:p-9 border border-slate-200 dark:border-white/12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold mb-3">
            <Link
              to={`/guides?category=${guide.category}`}
              className="text-[#FF0033] dark:text-[#00F5FF] hover:underline"
            >
              {category?.name}
            </Link>
            <span className="inline-flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8]">
              <Clock className="w-3.5 h-3.5" />
              {guide.readingTime}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white leading-tight">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            {guide.description}
          </p>
        </header>

        {/* Key Takeaways */}
        <section className="rounded-2xl p-5 sm:p-6 bg-[#00C8FF]/8 dark:bg-[#00C8FF]/10 border border-[#00C8FF]/30">
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#0284C7] dark:text-[#00F5FF] shrink-0" />
            <span>Key Takeaways</span>
          </h2>
          <ul className="space-y-2 text-sm text-[#334155] dark:text-[#E2E8F0]">
            {guide.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Sections */}
        <div className="space-y-6">
          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="glass-panel rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-white/12 space-y-3"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="pt-1 space-y-2 text-sm text-[#334155] dark:text-[#E2E8F0]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Common Mistakes */}
        <section className="rounded-2xl p-6 border border-[#FF1744]/35 bg-[#FF0033]/5 dark:bg-[#FF0033]/10">
          <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#FF0033] dark:text-[#FF5E7E] shrink-0" />
            <span>Common Mistakes to Avoid</span>
          </h2>
          <ul className="space-y-2 text-sm text-[#334155] dark:text-[#E2E8F0]">
            {guide.mistakes.map((m) => (
              <li key={m} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744] mt-2 shrink-0" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Free Tools */}
        <section className="glass-panel rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-white/12">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white mb-4 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#0284C7] dark:text-[#00F5FF] shrink-0" />
            <span>Try Related RajYouTubeBox Tools</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {guide.relatedToolPaths.map((tool) => (
              <Link
                key={tool.path}
                to={tool.path}
                className="group rounded-xl p-4 border border-slate-200 dark:border-white/12 bg-white/70 dark:bg-[#050711]/70 hover:border-[#00C8FF] transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF]">
                    {tool.name}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5 leading-snug">
                    {tool.note}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#FF0033] dark:text-[#00F5FF] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <AdsterraBanner slot="300x250" />
        </div>

        {/* Prev / Next Navigation */}
        <nav aria-label="Adjacent guides" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {prevGuide ? (
            <Link
              to={`/guides/${prevGuide.slug}`}
              className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-white/12 hover:border-[#00C8FF] transition-all flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4 text-[#00C8FF] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">Previous Guide</p>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{prevGuide.shortTitle}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextGuide && (
            <Link
              to={`/guides/${nextGuide.slug}`}
              className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-white/12 hover:border-[#00C8FF] transition-all flex items-center justify-end gap-3 text-right"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">Next Guide</p>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{nextGuide.shortTitle}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#00C8FF] shrink-0" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
};
