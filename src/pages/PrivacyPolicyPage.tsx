import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';

export const PrivacyPolicyPage: React.FC = () => {
  useSEO({
    title: 'Privacy Policy — RajYouTubeBox',
    description:
      'Read the Privacy Policy for RajYouTubeBox covering local browser processing, cookies, analytics, advertising where enabled, and third-party services.',
    path: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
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
            Privacy Policy
          </li>
        </ol>
      </nav>

      <header className="mb-8 pb-6 border-b border-[#E9EAEE] dark:border-[#242A36]">
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          Legal · {SITE_CONFIG.name}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#69717C] dark:text-[#9BA3B0]">
          Applies to {SITE_CONFIG.domain} ({SITE_CONFIG.networkName})
        </p>
      </header>

      <div className="space-y-8 text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            1. Overview &amp; Local Browser Data Processing
          </h2>
          <p>
            RajYouTubeBox is designed to be privacy-conscious. All 10 creator calculators and
            planning tools—including the YouTube Thumbnail Size Checker—run directly inside your
            web browser. Numeric inputs, schedules, and uploaded thumbnail images are processed
            locally on your device and are not transmitted to or stored on RajYouTubeBox servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            2. Local Storage &amp; Preferences
          </h2>
          <p>
            We use browser <code className="font-mono text-xs">localStorage</code> solely to save
            essential interface preferences such as your selected Light or Dark appearance mode. You
            can clear this data at any time through your browser settings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            3. Cookies &amp; Analytics (Where Enabled)
          </h2>
          <p>
            If website analytics tools are enabled on the production deployment, those services may
            use cookies or anonymized technical metrics (such as page views, device type, browser
            family, and referring URLs) to help us understand traffic patterns and improve tool
            performance. You can manage or disable cookies through your browser preferences.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            4. Advertising (Where Enabled)
          </h2>
          <p>
            To keep RajYouTubeBox tools free to access, third-party advertising networks may be
            enabled on certain pages. Where advertising is active, ad partners may use cookies or
            similar technologies in accordance with their own privacy policies and applicable
            regional consent rules to serve relevant or non-personalized ads.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            5. Third-Party Services &amp; External Links
          </h2>
          <p>
            Our website may load fonts or link to external resources (such as official YouTube Help
            documentation). Third-party websites operate under their own privacy policies, and
            RajYouTubeBox is not responsible for their data practices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            6. Independent Platform Notice
          </h2>
          <p>
            RajYouTubeBox is an independent creator tools website within the{' '}
            {SITE_CONFIG.networkName} and is not affiliated with, endorsed by, or officially
            operated by YouTube or Google.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            7. Policy Updates &amp; Contact
          </h2>
          <p>
            We may update this Privacy Policy as features, analytics, or legal requirements evolve.
            If you have privacy questions, please visit our{' '}
            <Link to="/contact" className="text-[#E62117] dark:text-[#FF7770] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
};
