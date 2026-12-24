import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Globe,
  Mail,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';
import { CATEGORIES, TOOLS } from '../data/tools';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/AdUnit';

export const AboutPage: React.FC = () => {
  useSEO({
    title: 'About RajYouTubeBox — YouTube Creator Tools & Resources',
    description:
      'Learn about RajYouTubeBox, our browser-based YouTube creator tools and guides, our relationship with the RajToolBox Network, and founder Raj Singh Sengar.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  });

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <nav aria-label="Breadcrumb">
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
            About
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-[#FF1744]/30">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF] mb-2">
          {SITE_CONFIG.networkName} · {SITE_CONFIG.tagline}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white">
          About RajYouTubeBox
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-3xl">
          RajYouTubeBox is a specialized digital platform focused on providing useful YouTube
          creator tools and resources. It aims to help creators simplify their workflows, optimize
          their content, and manage different aspects of their YouTube activities through practical
          online utilities.
        </p>
      </header>

      {/* Who Uses It & Types of Tools */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-white/12 space-y-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#00C8FF]/15 text-[#0284C7] dark:text-[#00F5FF]">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
            Who Can Use RajYouTubeBox?
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            Built for YouTube creators, video publishers, content creators, channel managers,
            digital marketers, video editors, and YouTube beginners who want fast, transparent
            browser utilities with zero sign-up barriers.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-white/12 space-y-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF0033]/15 text-[#FF0033] dark:text-[#FF5E7E]">
            <Wrench className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
            {TOOLS.length} Tools Across {CATEGORIES.length} Categories
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            Includes earnings and RPM/CPM calculators, watch-time and monetization trackers, SEO
            generators, thumbnail and banner checkers, SRT subtitle validators, Shorts utilities,
            and upload planners—paired with practical educational creator guides.
          </p>
        </div>
      </section>

      <div className="flex justify-center">
        <AdsterraBanner slot="300x250" />
      </div>

      {/* Purpose & RajToolBox Network */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[#0284C7] dark:text-[#00F5FF]">
          <Globe className="w-4 h-4" />
          <span>Creator Productivity &amp; Connected Ecosystem</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
          Part of the RajToolBox Network
        </h2>
        <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-3xl">
          Our focus is straightforward creator productivity: open a utility, enter your numbers or
          assets locally in your browser, and get clean, actionable outputs right away.
          RajYouTubeBox operates as a specialized platform inside the{' '}
          <a
            href={SITE_CONFIG.parentNetworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
          >
            RajToolBox Network
          </a>
          —an ecosystem of 26 specialized websites covering technology, development, education,
          career, finance, media, and everyday productivity.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/network"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00C8FF] transition-all"
          >
            <span>View All 26 Websites</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE_CONFIG.parentNetworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-neon-red text-xs sm:text-sm font-extrabold"
          >
            <span>Visit RajToolBox.com</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Founder Preview Card */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-28 h-36 rounded-2xl p-[2px] bg-gradient-to-br from-[#FF0033] via-[#A020F0] to-[#00C8FF] shrink-0">
            <img
              src={SITE_CONFIG.founderPhoto}
              alt="Raj Singh Sengar – Founder of RajToolBox Network"
              className="w-full h-full object-cover object-top rounded-[14px]"
            />
          </div>
          <div className="space-y-3 text-center sm:text-left min-w-0">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#FF0033] dark:text-[#00F5FF]">
              Founder Introduction
            </p>
            <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
              Raj Singh Sengar
            </h2>
            <p className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
              Founder of RajToolBox Network · B.Sc. Physics
            </p>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed max-w-2xl">
              Passionate about website development, modern web technologies, and building useful
              online tools that simplify digital workflows through the 26-platform RajToolBox
              Network.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
              <Link
                to="/about-founder"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
              >
                <span>Read Full Founder Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-[#475569] dark:text-[#CBD5E1] hover:text-[#FF0033] dark:hover:text-[#00F5FF]"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <AdsterraNativeBanner />

      {/* Trademark Disclaimer + CTA */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#00F5FF]">
            <ShieldCheck className="w-4 h-4" />
            <span>Independent Platform &amp; Trademark Disclaimer</span>
          </div>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            RajYouTubeBox is an independent creator tools platform and is not affiliated with,
            endorsed by, sponsored by, or officially operated by YouTube or Google. All trademarks
            belong to their respective owners.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-neon-red text-xs sm:text-sm font-extrabold whitespace-nowrap self-start sm:self-center shrink-0"
        >
          <span>Explore All {TOOLS.length} Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
