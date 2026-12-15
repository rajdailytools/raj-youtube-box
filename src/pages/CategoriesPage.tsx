import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES, TOOLS, type CategoryId } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const CategoriesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeCategory = slug ? CATEGORIES.find((c) => c.id === (slug as CategoryId)) : undefined;

  useSEO({
    title: activeCategory
      ? `${activeCategory.name} Tools for YouTube Creators`
      : 'YouTube Tool Categories — Analytics, Planning, Thumbnails & Growth',
    description: activeCategory
      ? `${activeCategory.description} Explore free ${activeCategory.name} calculators and utilities on RajYouTubeBox.`
      : 'Browse RajYouTubeBox creator tools organized into YouTube Analytics, Video Planning, Thumbnail & Design, Channel Growth, and Creator Utilities.',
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

  const categoriesToRender = activeCategory ? [activeCategory] : CATEGORIES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <li>
            <Link to="/" className="hover:text-[#E62117] dark:hover:text-[#FF7770]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          {activeCategory ? (
            <>
              <li>
                <Link to="/categories" className="hover:text-[#E62117] dark:hover:text-[#FF7770]">
                  Categories
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
                {activeCategory.name}
              </li>
            </>
          ) : (
            <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
              Categories
            </li>
          )}
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          {activeCategory ? 'Category Collection' : '5 Creator Workflow Categories'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
          {activeCategory ? activeCategory.name : 'Tool Categories'}
        </h1>
        <p className="mt-2.5 text-[15px] text-[#69717C] dark:text-[#9BA3B0] max-w-2xl leading-relaxed">
          {activeCategory
            ? activeCategory.description
            : 'Explore every RajYouTubeBox calculator grouped by the creator task it supports.'}
        </p>
      </header>

      {/* Category Navigation Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        <Link
          to="/categories"
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
            !activeCategory
              ? 'bg-[#20242B] dark:bg-[#F3F5F8] text-white dark:text-[#0E1116]'
              : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140]'
          }`}
        >
          All Categories ({CATEGORIES.length})
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/categories/${cat.id}`}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
              activeCategory?.id === cat.id
                ? 'bg-[#E62117] text-white'
                : 'bg-[#F8F9FB] dark:bg-[#1A1F29] text-[#69717C] dark:text-[#9BA3B0] border border-[#E9EAEE] dark:border-[#2A3140]'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Category Sections with Desktop Sidebar (160x300) */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:gap-8 items-start">
        <div className="min-w-0 space-y-14">
          {categoriesToRender.map((category) => {
            const catTools = TOOLS.filter((t) => t.category === category.id);
            return (
              <section key={category.id} aria-labelledby={`cat-heading-${category.id}`}>
                <div className="flex items-start gap-3.5 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center shrink-0 mt-0.5">
                    <CategoryIcon name={category.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <h2
                      id={`cat-heading-${category.id}`}
                      className="text-xl font-bold text-[#20242B] dark:text-[#F3F5F8]"
                    >
                      {category.name}
                    </h2>
                    <p className="text-sm text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="hidden xl:block sticky top-24">
          <AdsterraBanner slot="160x300" mediaQuery="(min-width: 1280px)" />
        </div>
      </div>

      {/* Mobile 320x50 Banner */}
      <div className="md:hidden mt-10 flex justify-center">
        <AdsterraBanner slot="320x50" mediaQuery="(max-width: 767px)" />
      </div>

      {/* Native Banner below category listings */}
      <div className="mt-12">
        <AdsterraNativeBanner />
      </div>
    </div>
  );
};
