import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { TOOLS, getRelatedTools } from '../data/tools';
import { useSEO } from '../hooks/useSEO';
import { ToolIcon } from './ToolIcon';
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
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <li>
            <Link to="/" className="hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to="/tools"
              className="hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
            >
              All Tools
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to={`/categories/${tool.category}`}
              className="hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
            >
              {tool.categoryName}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
            {tool.shortName}
          </li>
        </ol>
      </nav>

      {/* Tool Page Header */}
      <header className="mb-8 sm:mb-10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center shrink-0 mt-0.5">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#E62117] dark:text-[#FF7770]">
              {tool.categoryName} · Free · Instant
            </p>
            <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
              {tool.name}
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-base text-[#69717C] dark:text-[#9BA3B0] max-w-3xl leading-relaxed">
              {tool.description}
            </p>
          </div>
        </div>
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
          {/* Educational Content Grid: Formula, Example, How to Use */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <div className="lg:col-span-7 space-y-8">
              {/* Formula Explanation */}
              <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">{formulaTitle}</h2>
                <div className="mt-4 px-4 py-3.5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] font-mono text-sm font-semibold text-[#E62117] dark:text-[#FF7770] overflow-x-auto">
                  {formulaExpression}
                </div>
                <p className="mt-4 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                  {formulaExplanation}
                </p>
              </div>

              {/* Example Calculation */}
              <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  Example Calculation
                </h2>
                <div className="mt-4 space-y-4 text-sm">
                  <div>
                    <p className="font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-1.5">Inputs</p>
                    <ul className="space-y-1 text-[#69717C] dark:text-[#9BA3B0]">
                      {exampleCalculation.inputs.map((inp) => (
                        <li key={inp} className="font-mono text-xs sm:text-sm">
                          • {inp}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-1.5">Steps</p>
                    <ul className="space-y-1 text-[#69717C] dark:text-[#9BA3B0]">
                      {exampleCalculation.steps.map((step) => (
                        <li key={step} className="font-mono text-xs sm:text-sm">
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                      Result:{' '}
                      <span className="font-mono text-[#E62117] dark:text-[#FF7770]">
                        {exampleCalculation.outcome}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* How to Use */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7 h-full">
                <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">How to Use</h2>
                <ol className="mt-5 space-y-4">
                  {howToUse.map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 text-sm">
                      <span className="w-6 h-6 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-xs font-mono font-bold text-[#E62117] dark:text-[#FF7770] flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">{step}</span>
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
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8] mb-5"
            >
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={faqs} />
          </section>
        </div>

        {/* Desktop-only Tall Sidebar (160x600) alongside ample guide + FAQ height */}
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
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
            >
              Related YouTube Tools
            </h2>
            <Link
              to="/tools"
              className="text-sm font-semibold text-[#E62117] dark:text-[#FF7770] hover:underline whitespace-nowrap"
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
