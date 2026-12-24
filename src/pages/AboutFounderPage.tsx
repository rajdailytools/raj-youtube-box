import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  Mail,
  PlaySquare,
  Rocket,
  Target,
  Wrench,
} from 'lucide-react';
import { buildCanonicalUrl, SITE_CONFIG } from '../config/site';
import { RAJTOOLBOX_SITES } from '../data/network';
import { useSEO } from '../hooks/useSEO';

const INTERESTS = [
  {
    title: 'Website Development',
    desc: 'Building responsive, reliable, and accessible web platforms for everyday users.',
    icon: Code2,
    color: 'text-[#0284C7] dark:text-[#00F5FF]',
  },
  {
    title: 'Web Technologies',
    desc: 'Exploring modern frontend architectures, standards, performance, and SEO foundations.',
    icon: Globe,
    color: 'text-[#9333EA] dark:text-[#E879F9]',
  },
  {
    title: 'YouTube Creator Tools',
    desc: 'Designing practical browser utilities that streamline creator planning and optimization.',
    icon: PlaySquare,
    color: 'text-[#FF0033] dark:text-[#FF5E7E]',
  },
  {
    title: 'Digital Platform Development',
    desc: 'Growing focused, interconnected web platforms under the RajToolBox Network.',
    icon: Layers,
    color: 'text-[#059669] dark:text-[#34D399]',
  },
  {
    title: 'User Experience Design',
    desc: 'Structuring intuitive layouts and clear workflows across mobile and desktop screens.',
    icon: Layout,
    color: 'text-[#EA580C] dark:text-[#FB923C]',
  },
  {
    title: 'Technology Innovation',
    desc: 'Continuously learning and applying practical tools to solve real-world digital problems.',
    icon: Lightbulb,
    color: 'text-[#D97706] dark:text-[#FFD166]',
  },
  {
    title: 'Online Productivity Tools',
    desc: 'Creating straightforward calculators, planners, and checklists with zero friction.',
    icon: Wrench,
    color: 'text-[#2563EB] dark:text-[#60A5FA]',
  },
];

export const AboutFounderPage: React.FC = () => {
  const canonicalUrl = buildCanonicalUrl('/about-founder');
  const photoUrl = buildCanonicalUrl(SITE_CONFIG.founderPhoto);

  const extraSchemas = useMemo(
    () => [
      {
        id: 'founder-person-schema',
        data: {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE_CONFIG.founder,
          jobTitle: 'Founder of RajToolBox Network',
          description:
            'Raj Singh Sengar is the founder of RajToolBox Network, a digital ecosystem of 26 specialized online platforms including RajYouTubeBox. He holds a B.Sc. in Physics and focuses on website development, web technologies, and practical creator tools.',
          image: photoUrl,
          url: canonicalUrl,
          email: `mailto:${SITE_CONFIG.contactEmail}`,
          alumniOf: {
            '@type': 'EducationalOrganization',
            name: 'Bachelor of Science (B.Sc.) in Physics',
          },
          knowsAbout: [
            'Website Development',
            'Web Technologies',
            'YouTube Creator Tools',
            'Digital Platform Development',
            'User Experience Design',
            'Technology Innovation',
            'Online Productivity Tools',
          ],
          worksFor: {
            '@type': 'Organization',
            name: SITE_CONFIG.networkName,
            url: SITE_CONFIG.parentNetworkUrl,
          },
          sameAs: [SITE_CONFIG.parentNetworkUrl, `${SITE_CONFIG.url.replace(/\/+$/, '')}/`],
        },
      },
      {
        id: 'founder-profilepage-schema',
        data: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
          url: canonicalUrl,
          mainEntity: {
            '@type': 'Person',
            name: SITE_CONFIG.founder,
            jobTitle: 'Founder of RajToolBox Network',
            image: photoUrl,
            url: canonicalUrl,
          },
        },
      },
      {
        id: 'founder-organization-schema',
        data: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_CONFIG.networkName,
          url: SITE_CONFIG.parentNetworkUrl,
          founder: {
            '@type': 'Person',
            name: SITE_CONFIG.founder,
            url: canonicalUrl,
          },
          email: SITE_CONFIG.contactEmail,
          sameAs: [`${SITE_CONFIG.url.replace(/\/+$/, '')}/`],
        },
      },
    ],
    [canonicalUrl, photoUrl]
  );

  useSEO({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    rawTitle: true,
    description:
      'Meet Raj Singh Sengar, Founder of RajToolBox Network. Explore his educational background, interest in website development, technology, digital platforms, and YouTube creator tools.',
    path: '/about-founder',
    type: 'profile',
    image: SITE_CONFIG.founderPhoto,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'Raj Singh Sengar', path: '/about-founder' },
    ],
    extraSchemas,
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <nav aria-label="Breadcrumb">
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
            <Link to="/about" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
              About
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-semibold text-[#0F172A] dark:text-white">
            Raj Singh Sengar
          </li>
        </ol>
      </nav>

      {/* Hero Profile Card with Actual Uploaded Founder Photo */}
      <header className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-[#FF1744]/35">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Uploaded Founder Photograph */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-52 sm:w-60 aspect-[3/4] rounded-3xl p-[3px] bg-gradient-to-br from-[#FF0033] via-[#A020F0] to-[#00C8FF] shadow-[0_18px_45px_-12px_rgba(255,0,51,0.45)]">
              <div className="w-full h-full rounded-[21px] overflow-hidden bg-[#080D24]">
                <img
                  src={SITE_CONFIG.founderPhoto}
                  alt="Raj Singh Sengar – Founder of RajToolBox Network"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* Identity Summary */}
          <div className="md:col-span-8 space-y-4 text-center md:text-left min-w-0">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF]">
              Founder Profile · {SITE_CONFIG.networkName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight text-[#0F172A] dark:text-white">
              Raj Singh Sengar – Founder of RajToolBox Network
            </h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-xs sm:text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF0033]/10 dark:bg-[#FF0033]/20 text-[#FF0033] dark:text-[#FF5E7E] border border-[#FF0033]/30">
                <Cpu className="w-3.5 h-3.5" />
                Founder of RajToolBox Network
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00C8FF]/10 dark:bg-[#00C8FF]/15 text-[#0284C7] dark:text-[#00F5FF] border border-[#00C8FF]/30">
                <GraduationCap className="w-3.5 h-3.5" />
                B.Sc. Physics
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-2xl">
              Creator of the RajToolBox Network ecosystem—26 specialized online platforms built to
              simplify technology, education, productivity, creativity, and everyday digital tasks.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href={SITE_CONFIG.parentNetworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-neon-red text-xs sm:text-sm font-extrabold"
              >
                <span>Visit RajToolBox.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00C8FF] transition-all"
              >
                <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#00F5FF]" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Who Is Raj Singh Sengar? */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-3">
        <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
          Who Is Raj Singh Sengar?
        </h2>
        <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-4xl">
          Raj Singh Sengar is the founder of RajToolBox Network, a growing digital ecosystem
          consisting of specialized online platforms designed to make technology, education,
          productivity, creativity, and everyday digital tasks more accessible.
        </p>
      </section>

      {/* About the Founder */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
          About the Founder
        </h2>
        <div className="space-y-4 text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-4xl">
          <p>
            With an academic background in B.Sc. Physics and a strong interest in website
            development and technology, Raj is passionate about exploring modern web technologies,
            building useful online tools, and developing practical digital solutions.
          </p>
          <p>
            He has a particular interest in creating technology-focused platforms that simplify
            everyday tasks and provide valuable resources to users.
          </p>
          <p>
            Through RajToolBox Network, he aims to build a connected ecosystem of specialized
            websites, with each platform serving a distinct purpose and helping users access useful
            digital resources.
          </p>
          <p>
            His long-term vision is to continue learning, developing, innovating, and expanding the
            network into a trusted international digital platform ecosystem.
          </p>
        </div>
      </section>

      {/* Educational Background & Interest in Website Development */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#00C8FF]/15 text-[#0284C7] dark:text-[#00F5FF]">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Educational Background
          </h2>
          <p className="text-sm sm:text-[15px] font-bold text-[#0F172A] dark:text-white">
            Bachelor of Science (B.Sc.) in Physics
          </p>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            An academic foundation in physics supports structured thinking, problem decomposition,
            and analytical precision—qualities that carry directly into building transparent
            calculators, structured utilities, and practical web platforms.
          </p>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF0033]/15 text-[#FF0033] dark:text-[#FF5E7E]">
            <Code2 className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Interest in Website Development
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            Focused on exploring modern web technologies, clean interface structure, browser-based
            utilities, search engine fundamentals, and digital entrepreneurship—turning focused
            ideas into accessible, fast-loading web resources.
          </p>
        </section>
      </div>

      {/* Areas of Interest Icon Cards */}
      <section aria-label="Areas of Interest" className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {INTERESTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-panel rounded-2xl p-5 border border-slate-200 dark:border-white/12 hover:border-[#00C8FF]/60 transition-all space-y-2.5"
              >
                <Icon className={`w-6 h-6 ${item.color}`} />
                <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* RajToolBox Network */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
          RajToolBox Network
        </h2>
        <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1]/90 leading-relaxed max-w-4xl">
          RajToolBox Network serves as the parent digital ecosystem connecting specialized online
          platforms across developer utilities, career tools, education, health, finance, creator
          workflows, media utilities, and everyday calculators—centered at{' '}
          <a
            href={SITE_CONFIG.parentNetworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
          >
            rajtoolbox.com
          </a>
          .
        </p>
      </section>

      {/* 26 Specialized Digital Platforms */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
            26 Specialized Digital Platforms
          </h2>
          <Link
            to="/network"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
          >
            <span>Explore Full Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {RAJTOOLBOX_SITES.map((site) =>
            site.isCurrent ? (
              <Link
                key={site.id}
                to="/"
                className="px-3 py-1.5 rounded-full text-xs font-bold border border-[#FF0033]/60 bg-[#FF0033]/10 text-[#FF0033] dark:text-[#FF5E7E]"
              >
                {site.name}
              </Link>
            ) : (
              <a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-[#050711]/70 text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#00C8FF] hover:text-[#0284C7] dark:hover:text-[#00F5FF] transition-colors"
              >
                {site.name}
              </a>
            )
          )}
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="space-y-5">
        <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
          Vision and Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-[#00C8FF]/35 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#0284C7] dark:text-[#00F5FF]">
              <Compass className="w-4 h-4" />
              <span>Founder Vision</span>
            </div>
            <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#E2E8F0] leading-relaxed">
              &ldquo;To build an interconnected ecosystem of useful digital platforms that empowers
              people through technology, creativity, learning, and accessible online
              resources.&rdquo;
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-[#FF1744]/35 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#FF0033] dark:text-[#FF5E7E]">
              <Target className="w-4 h-4" />
              <span>Founder Mission</span>
            </div>
            <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#E2E8F0] leading-relaxed">
              &ldquo;To continuously explore web technologies, develop practical online tools, and
              create specialized digital platforms that deliver meaningful value to users around the
              world.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Contact Raj Singh Sengar */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Contact Raj Singh Sengar
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
            For questions, feedback, suggestions, or collaboration ideas regarding RajYouTubeBox or
            the RajToolBox Network, reach out via email or the platform contact form.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-2 text-sm font-mono font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline break-all"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{SITE_CONFIG.contactEmail}</span>
          </a>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-neon-red text-xs sm:text-sm font-extrabold whitespace-nowrap self-start sm:self-center shrink-0"
        >
          <Rocket className="w-4 h-4" />
          <span>Go to Contact Page</span>
        </Link>
      </section>
    </div>
  );
};
