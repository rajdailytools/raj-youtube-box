import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CATEGORIES, TOOLS } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG } from '../config/site';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F8F9FB] dark:bg-[#141820] border-t border-[#E9EAEE] dark:border-[#242A36] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajYouTubeBox Home" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm font-medium text-[#20242B] dark:text-[#F3F5F8]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed max-w-sm">
              Free, fast browser utilities for YouTube creators, channel owners, video editors, and
              digital marketers worldwide. Part of the {SITE_CONFIG.networkName}.
            </p>
            <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
              Independent platform — not affiliated with, endorsed by, or operated by YouTube or
              Google.
            </p>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">
              Popular Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOOLS.slice(0, 5).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                  >
                    {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.id}`}
                    className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Legal Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/tools"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  All {TOOLS.length} Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  About &amp; Founder
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#69717C] dark:text-[#9BA3B0] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 10 Supported Country Pages */}
        <div className="mt-10 pt-6 border-t border-[#E5E7EB] dark:border-[#262626]">
          <p className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] mb-3">
            Explore by Country
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={country.path}
                className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#FF0033] dark:hover:text-[#FF4D6A] transition-colors whitespace-nowrap"
              >
                {country.flag} {country.shortName}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Founder Credit */}
        <div className="mt-8 pt-6 border-t border-[#E9EAEE] dark:border-[#242A36] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved. Part of the{' '}
            <span className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
              {SITE_CONFIG.networkName}
            </span>
            .
          </p>
          <p className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
            {SITE_CONFIG.founderCredit}
          </p>
        </div>
      </div>
    </footer>
  );
};
