import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Globe } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { RAJTOOLBOX_NETWORK_INFO, RAJTOOLBOX_SITES } from '../data/network';
import { SITE_CONFIG } from '../config/site';
import { NetworkSection } from '../components/NetworkSection';

export const NetworkPage: React.FC = () => {
  useSEO({
    title: 'RajToolBox Network — All 26 Specialized Digital Platforms',
    description:
      'Explore all 26 specialized platforms inside the RajToolBox Network, founded by Raj Singh Sengar, covering developer tools, creator utilities, education, calculators, and productivity.',
    path: '/network',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'RajToolBox Network', path: '/network' },
    ],
    extraSchemas: [
      {
        id: 'network-itemlist-schema',
        data: {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'RajToolBox Network — 26 Specialized Digital Platforms',
          description: RAJTOOLBOX_NETWORK_INFO.intro,
          numberOfItems: RAJTOOLBOX_SITES.length,
          itemListElement: RAJTOOLBOX_SITES.map((site) => ({
            '@type': 'ListItem',
            position: site.id,
            name: site.name,
            url: site.url,
            description: site.description,
          })),
        },
      },
    ],
  });

  return (
    <div className="w-full max-w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-8 sm:pt-12">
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
            <li aria-current="page" className="font-semibold text-[#0F172A] dark:text-white">
              RajToolBox Network
            </li>
          </ol>
        </nav>

        <header className="glass-panel rounded-3xl p-6 sm:p-10 mb-4 border border-slate-200 dark:border-[#00C8FF]/30">
          <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF]">
            <Globe className="w-4 h-4 shrink-0" />
            <span>Official Parent Ecosystem</span>
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white">
            {RAJTOOLBOX_NETWORK_INFO.heading}
          </h1>
          <p className="mt-3 text-base sm:text-lg font-bold text-[#0284C7] dark:text-[#38BDF8]">
            {RAJTOOLBOX_NETWORK_INFO.subtitle}
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 max-w-3xl leading-relaxed">
            {RAJTOOLBOX_NETWORK_INFO.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.parentNetworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-neon-red text-xs sm:text-sm font-extrabold"
            >
              <span>Visit Main Network (RajToolBox.com)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00C8FF] transition-all"
            >
              <span>Meet the Founder</span>
            </Link>
          </div>
        </header>
      </div>

      <NetworkSection showHeading={false} compact />
    </div>
  );
};
