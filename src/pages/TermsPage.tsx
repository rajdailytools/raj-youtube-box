import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';

export const TermsPage: React.FC = () => {
  useSEO({
    title: 'Terms and Conditions — RajYouTubeBox',
    description:
      'Review the Terms and Conditions governing use of RajYouTubeBox calculators, user responsibilities, calculation limitations, and independent platform status.',
    path: '/terms-and-conditions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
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
            Terms &amp; Conditions
          </li>
        </ol>
      </nav>

      <header className="mb-8 pb-6 border-b border-[#E9EAEE] dark:border-[#242A36]">
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          Legal · {SITE_CONFIG.name}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-[#69717C] dark:text-[#9BA3B0]">
          Governing access to {SITE_CONFIG.domain}
        </p>
      </header>

      <div className="space-y-8 text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using RajYouTubeBox, you agree to be bound by these Terms and
            Conditions. If you do not agree with any part of these terms, please discontinue use of
            the website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            2. Permitted Use &amp; User Responsibilities
          </h2>
          <p>
            RajYouTubeBox provides free online calculators, planners, and browser-based inspection
            tools for lawful creator planning and educational purposes. You are responsible for
            verifying any outputs before making financial, publishing, sponsorship, or business
            decisions. You agree not to misuse the site, attempt unauthorized access, or disrupt
            normal operation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            3. Calculation Limitations &amp; Accuracy
          </h2>
          <p>
            All calculators on RajYouTubeBox are provided &ldquo;as is&rdquo; for informational
            estimates. Revenue, RPM, engagement rates, subscriber timelines, monetization targets,
            and file size projections depend on user-supplied values and simplified mathematical
            models. Actual outcomes on YouTube or in video editing software may vary substantially.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            4. Third-Party Services &amp; Trademarks
          </h2>
          <p>
            RajYouTubeBox is an independent tools website built as part of the{' '}
            {SITE_CONFIG.networkName} and is not affiliated with, endorsed by, sponsored by, or
            officially operated by YouTube or Google. YouTube is a trademark of Google LLC, used on
            this site strictly in a descriptive manner to identify the creator ecosystem supported
            by these utilities.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            5. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by law, RajYouTubeBox and its founder shall not be
            liable for any direct, indirect, incidental, or consequential damages resulting from
            your use of—or reliance on—any calculator output, estimate, or information provided on
            this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#20242B] dark:text-[#F3F5F8]">
            6. Modifications to Tools &amp; Terms
          </h2>
          <p>
            We may modify, update, or retire tools and revise these Terms and Conditions at any time
            without prior notice. Continued use of RajYouTubeBox after changes constitutes
            acceptance of the updated terms.
          </p>
        </section>
      </div>
    </article>
  );
};
