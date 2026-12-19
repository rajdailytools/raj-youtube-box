import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Clock, Globe, Languages, Wallet } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { filterAndSortTools, getToolsForCountry } from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSEO } from '../hooks/useSEO';
import { ToolCard } from '../components/ToolCard';
import {
  ToolDiscoveryFilterBar,
  type DiscoveryFilterState,
} from '../components/ToolDiscoveryFilterBar';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';
import { NotFoundPage } from './NotFoundPage';

const DEFAULT_FILTERS: DiscoveryFilterState = {
  query: '',
  country: 'all',
  filterCategory: 'all',
  toolType: 'all',
  contentType: 'all',
  sort: 'relevant',
};

export const CountryPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const country = getCountryBySlug(slug);
  const { preferredCountry, remember, setPreferredCountry, toggleRemember } =
    useCountryPreference();

  const [filters, setFilters] = useState<DiscoveryFilterState>(DEFAULT_FILTERS);

  useSEO(
    country
      ? {
          title: country.seoTitle,
          description: country.seoDescription,
          path: country.path,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/#countries' },
            { name: country.name, path: country.path },
          ],
        }
      : {
          title: 'Country Not Found — RajYouTubeBox',
          description: 'The requested country page could not be found.',
          path: `/country/${slug}`,
        }
  );

  const countryTotalTools = useMemo(
    () => (country ? getToolsForCountry(country.slug).length : 0),
    [country]
  );

  const filteredTools = useMemo(() => {
    if (!country) return [];
    return filterAndSortTools({
      ...filters,
      country: country.slug,
    });
  }, [country, filters]);

  if (!country) {
    return <NotFoundPage />;
  }

  const isSavedCountry = remember && preferredCountry === country.slug;

  const handleRememberThisCountry = () => {
    if (isSavedCountry) {
      toggleRemember(false);
    } else {
      toggleRemember(true);
      setPreferredCountry(country.slug);
    }
  };

  const localizedQuickLinks = [
    {
      label: `Earnings Calculator (${country.currency})`,
      to: `/tools/youtube-earnings-calculator?currency=${country.currency}`,
    },
    {
      label: `RPM & CPM Calculator (${country.currency})`,
      to: `/tools/youtube-rpm-cpm-calculator?currency=${country.currency}`,
    },
    {
      label: `Revenue Goal Calculator (${country.currency})`,
      to: `/tools/youtube-revenue-goal-calculator?currency=${country.currency}`,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#FF4D6A] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/#countries" className="hover:text-[#FF0033] dark:hover:text-[#FF4D6A] transition-colors">
              Countries
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#171717] dark:text-[#F5F5F5]">
            {country.name}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="text-4xl sm:text-5xl leading-none shrink-0" aria-hidden="true">
              {country.flag}
            </span>
            <div>
              <p className="text-xs font-semibold text-[#FF0033] dark:text-[#FF4D6A]">
                Regional Presets · {country.currency} ({country.code})
              </p>
              <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F5]">
                YouTube Creator Tools for {country.name}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] max-w-3xl leading-relaxed">
                {country.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRememberThisCountry}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors shrink-0 ${
              isSavedCountry
                ? 'bg-[#FF0033] border-[#FF0033] text-white'
                : 'border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5] dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]'
            }`}
          >
            {isSavedCountry ? <Check className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
            <span>{isSavedCountry ? `Saved: ${country.shortName}` : 'Remember My Country'}</span>
          </button>
        </div>

        {/* Honest Localization Metadata */}
        <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-[#262626] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start gap-2.5">
            <Wallet className="w-4 h-4 text-[#FF0033] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Default Currency</p>
              <p className="font-semibold text-[#171717] dark:text-[#F5F5F5] font-mono">
                {country.currency} ({country.currencySymbol.trim()})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Languages className="w-4 h-4 text-[#FF0033] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Common Languages</p>
              <p className="font-semibold text-[#171717] dark:text-[#F5F5F5]">{country.language}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#FF0033] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Reference Time Zone</p>
              <p className="font-semibold text-[#171717] dark:text-[#F5F5F5]">{country.timezone}</p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          {country.localizationNote}
        </p>

        {/* Localized Calculator Launch Links */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {localizedQuickLinks.map((lnk) => (
            <Link
              key={lnk.to}
              to={lnk.to}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
            >
              <span>{lnk.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="mb-8">
        <ToolDiscoveryFilterBar
          filters={{ ...filters, country: country.slug }}
          resultCount={filteredTools.length}
          totalCount={countryTotalTools}
          onChange={(next) => setFilters((prev) => ({ ...prev, ...next }))}
          onClearAll={() => setFilters(DEFAULT_FILTERS)}
          hideCountrySelect
        />
      </div>

      {/* Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl bg-[#F5F5F5] dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-10 text-center mb-12">
          <p className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">No matching tools found</p>
          <p className="mt-1.5 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            Try clearing your search or selecting a broader category.
          </p>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="mt-4 px-4 py-2 rounded-xl bg-[#FF0033] text-white text-sm font-semibold hover:bg-[#B91C1C] transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} currency={country.currency} />
          ))}
        </div>
      )}

      {/* Existing Ad Placement (Outside Inputs & Workspaces) */}
      <div className="my-10 flex justify-center">
        <AdsterraBanner slot="300x250" />
      </div>
      <div className="mb-12">
        <AdsterraNativeBanner />
      </div>

      {/* Browse Other Countries */}
      <section aria-labelledby="other-countries-heading" className="pt-8 border-t border-[#E5E7EB] dark:border-[#262626]">
        <h2
          id="other-countries-heading"
          className="text-lg sm:text-xl font-bold text-[#171717] dark:text-[#F5F5F5] mb-4"
        >
          Switch to Another Country
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {COUNTRIES.filter((c) => c.slug !== country.slug).map((other) => (
            <Link
              key={other.slug}
              to={other.path}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] hover:text-[#FF0033] transition-colors"
            >
              <span aria-hidden="true">{other.flag}</span>
              <span className="truncate">{other.shortName}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
