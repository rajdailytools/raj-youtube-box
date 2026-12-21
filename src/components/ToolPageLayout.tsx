import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Heart } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { getCategoryById, getRelatedTools, TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolIcon } from './ToolIcon';
import { CircularOrb } from './CircularOrb';
import { ToolCard } from './ToolCard';
import { FaqAccordion, type FaqEntry } from './FaqAccordion';
import { AdsterraBanner, AdsterraNativeBanner } from './AdUnit';

interface ToolPageLayoutProps {
  tool: ToolItem;
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  exampleCalculation: {
    inputs: string[];
    steps: string[];
    outcome: string;
  };
  howToUse: string[];
  faqs: FaqEntry[];
  children: React.ReactNode;
}

export const ToolPageLayout: React.FC<ToolPageLayoutProps> = ({
  tool,
  formulaTitle,
  formulaExpression,
  formulaExplanation,
  exampleCalculation,
  howToUse,
  faqs,
  children,
}) => {
  const relatedTools = getRelatedTools(tool);
  const { isSaved, toggleSaveTool } = useSavedTools();
  const saved = isSaved(tool.id);
  const category = getCategoryById(tool.category);
  const accent = tool.accent || category?.accent || 'red';

  useSEO({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: tool.path,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
      { name: tool.name, path: tool.path },
    ],
    softwareApplication: {
      name: tool.name,
      description: tool.seoDescription,
      category: tool.categoryName,
    },
    faqs,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#475569] dark:text-[#CBD5E1]/75">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/tools" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
              All Tools
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to={`/categories/${tool.category}`}
              className="hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors"
            >
              {tool.categoryName}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-bold text-[#0F172A] dark:text-white">
            {tool.shortName}
          </li>
        </ol>
      </nav>

      {/* Tool Page Header */}
      <header className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 min-w-0">
        <div className="flex items-start gap-3 sm:gap-5 min-w-0">
          <CircularOrb accent={accent} size="md">
            <ToolIcon name={tool.iconName} className="w-7 h-7 sm:w-8 sm:h-8" />
          </CircularOrb>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#FF0033] dark:text-[#00F5FF] break-words">
              {tool.categoryName} · Free · Instant Browser Utility
            </p>
            <h1 className="mt-1 text-xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white break-words">
              {tool.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 max-w-3xl leading-relaxed break-words">
              {tool.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSaveTool(tool.id)}
          className={`self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
            saved
              ? 'border-[#FF1744] bg-[#FF0033]/20 text-[#FF0033] dark:text-[#FF5E7E] shadow-[0_0_18px_rgba(255,23,68,0.45)]'
              : 'border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-[#0F172A] dark:text-white hover:border-[#FF1744]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          <span>{saved ? 'Saved' : 'Save Tool'}</span>
        </button>
      </header>

      {/* Interactive Calculator Workspace (Protected — No Ad Overlap) */}
      <section aria-label={`${tool.name} Workspace`} className="mb-12">
        {children}
      </section>

      {/* Mobile 320x50 Banner below calculator workspace */}
      <div className="md:hidden mb-10 flex justify-center">
        <AdsterraBanner slot="320x50" mediaQuery="(max-width: 767px)" />
      </div>

      {/* Informational Guide + FAQs with Tall Desktop Sidebar (160x600) */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-8 items-start mb-12">
        <div className="min-w-0">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">{formulaTitle}</h2>
                <div className="mt-4 px-4 py-3.5 rounded-xl bg-[#FF0033]/8 dark:bg-[#FF0033]/15 border border-[#FF1744]/25 font-mono text-sm font-bold text-[#FF0033] dark:text-[#FF5E7E] overflow-x-auto">
                  {formulaExpression}
                </div>
                <p className="mt-4 text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
                  {formulaExplanation}
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">Example Calculation</h2>
                <div className="mt-4 space-y-4 text-sm">
                  <div>
                    <p className="font-bold text-[#0F172A] dark:text-white mb-1.5">Inputs</p>
                    <ul className="space-y-1 text-[#475569] dark:text-[#CBD5E1]/80">
                      {exampleCalculation.inputs.map((inp) => (
                        <li key={inp} className="font-mono text-xs sm:text-sm">
                          • {inp}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A] dark:text-white mb-1.5">Steps</p>
                    <ul className="space-y-1 text-[#475569] dark:text-[#CBD5E1]/80">
                      {exampleCalculation.steps.map((step) => (
                        <li key={step} className="font-mono text-xs sm:text-sm">
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-slate-200 dark:border-white/10">
                    <p className="font-bold text-[#0F172A] dark:text-white">
                      Result:{' '}
                      <span className="font-mono text-[#FF0033] dark:text-[#00F5FF]">
                        {exampleCalculation.outcome}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6 sm:p-7 h-full">
                <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">How to Use</h2>
                <ol className="mt-5 space-y-4">
                  {howToUse.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 text-sm">
                      <span className="w-6 h-6 rounded-lg bg-[#FF0033]/12 dark:bg-[#00C8FF]/18 border border-[#FF1744]/30 dark:border-[#00C8FF]/40 text-xs font-mono font-bold text-[#FF0033] dark:text-[#00F5FF] flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* 300x250 Banner between Educational Guide and FAQs */}
          <div className="my-10 flex justify-center">
            <AdsterraBanner slot="300x250" />
          </div>

          {/* FAQs */}
          <section aria-labelledby="tool-faq-heading">
            <h2
              id="tool-faq-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white mb-5"
            >
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={faqs} />
          </section>
        </div>

        {/* Desktop-only Tall Sidebar (160x600) */}
        <div className="hidden xl:block sticky top-24">
          <AdsterraBanner slot="160x600" mediaQuery="(min-width: 1280px)" />
        </div>
      </div>

      {/* Native Banner between informational FAQs and Related Tools */}
      <div className="mb-14">
        <AdsterraNativeBanner />
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2
              id="related-tools-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
            >
              Related YouTube Tools
            </h2>
            <Link
              to="/tools"
              className="text-sm font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline whitespace-nowrap"
            >
              View all {TOOLS.length} tools
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
