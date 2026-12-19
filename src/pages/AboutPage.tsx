import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';
import { TOOLS } from '../data/tools';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const AboutPage: React.FC = () => {
  useSEO({
    title: 'About RajYouTubeBox & Founder Raj Singh Sengar',
    description:
      'Learn about RajYouTubeBox, our mission and vision, and founder Raj Singh Sengar, creator of the RajToolBox Network.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <li>
            <Link to="/" className="hover:text-[#E62117] dark:hover:text-[#FF7770]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
            About
          </li>
        </ol>
      </nav>

      {/* Main Heading */}
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          {SITE_CONFIG.networkName} · {SITE_CONFIG.tagline}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
          About RajYouTubeBox
        </h1>
        <p className="mt-4 text-base text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
          RajYouTubeBox is a creator-focused online tools platform designed to simplify YouTube
          planning, calculations, and everyday creator workflows. Whether you run a new channel,
          edit long-form series, or manage content calendars, RajYouTubeBox brings clear,
          browser-based utilities together in one distraction-free place.
        </p>
      </header>

      {/* Mission & Vision Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7">
          <p className="text-xs font-mono font-bold text-[#E62117] dark:text-[#FF7770] mb-2">
            01. Mission
          </p>
          <h2 className="text-xl font-bold text-[#20242B] dark:text-[#F3F5F8]">
            Make useful creator tools accessible to everyone
          </h2>
          <p className="mt-3 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
            Our mission is to make useful creator tools accessible to everyone—free to open,
            straightforward to understand, and fast to run directly in any modern browser with clear
            formulas and honest explanations.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7">
          <p className="text-xs font-mono font-bold text-[#E62117] dark:text-[#FF7770] mb-2">
            02. Vision
          </p>
          <h2 className="text-xl font-bold text-[#20242B] dark:text-[#F3F5F8]">
            A trusted destination for practical YouTube utilities
          </h2>
          <p className="mt-3 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
            Our vision is to build a trusted destination for free and practical YouTube creator
            utilities that help video creators, editors, channel owners, and digital marketers make
            informed planning decisions worldwide.
          </p>
        </div>
      </section>

      {/* 300x250 Banner between informational sections */}
      <div className="my-10 flex justify-center">
        <AdsterraBanner slot="300x250" />
      </div>

      {/* About the Founder */}
      <section
        aria-labelledby="founder-heading"
        className="rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-8 mb-10"
      >
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          About the Founder
        </p>
        <h2
          id="founder-heading"
          className="text-2xl font-bold text-[#20242B] dark:text-[#F3F5F8]"
        >
          Raj Singh Sengar
        </h2>
        <div className="mt-4 space-y-4 text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed max-w-3xl">
          <p>
            <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
              Raj Singh Sengar
            </strong>{' '}
            is the founder of RajYouTubeBox and creator of the{' '}
            <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
              RajToolBox Network
            </strong>
            .
          </p>
          <p>
            His vision is to develop useful, accessible online tools that help creators and everyday
            users complete digital tasks more easily without unnecessary complexity, paywalls, or
            heavy software installations.
          </p>
          <p>
            RajYouTubeBox is a specialised platform within the RajToolBox Network focused
            specifically on calculators, planners, and workflow utilities for YouTube creators.
          </p>
        </div>
        <p className="mt-6 pt-5 border-t border-[#E9EAEE] dark:border-[#242A36] text-xs font-medium text-[#20242B] dark:text-[#F3F5F8]">
          {SITE_CONFIG.founderCredit} · Part of the {SITE_CONFIG.networkName}.
        </p>
      </section>

      {/* Native Banner between Founder info and CTA */}
      <div className="mb-10">
        <AdsterraNativeBanner />
      </div>

      {/* Independent Notice + CTA */}
      <section className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            Independent Creator Platform
          </h2>
          <p className="mt-2 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
            RajYouTubeBox is an independent web utility platform and is not affiliated with,
            endorsed by, or officially operated by YouTube or Google.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap self-start sm:self-center"
        >
          <span>Explore All {TOOLS.length} Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
