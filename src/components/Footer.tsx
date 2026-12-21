import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CATEGORIES, TOOLS } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG } from '../config/site';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-100/90 dark:bg-[#050711]/95 border-t border-slate-200 dark:border-white/12 mt-16 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajYouTubeBox Home" className="inline-block">
              <Logo showSubtitle />
            </Link>
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed max-w-sm">
              Free, fast browser utilities for YouTube creators, channel owners, video editors, and digital marketers worldwide.
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              Independent creator tools platform — not affiliated with, endorsed by, or operated by YouTube or Google.
            </p>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Featured Tools</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {TOOLS.filter((t) => t.popular).slice(0, 7).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors"
                  >
                    {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Top Categories</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.id}`}
                    className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories"
                  className="font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
                >
                  View all 15 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Legal Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Platform</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/tools" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Tools ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 10 Supported Country Pages */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
          <p className="text-xs font-extrabold text-[#0F172A] dark:text-white mb-3">
            Explore by Country (10 Markets)
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={country.path}
                className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors whitespace-nowrap"
              >
                {country.flag} {country.shortName}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Founder Credit */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#475569] dark:text-[#CBD5E1]/80">
          <p className="font-semibold text-[#0F172A] dark:text-white">
            © RajYouTubeBox | A RajToolBox Network Website
          </p>
          <p className="font-semibold text-[#0F172A] dark:text-white">
            Owner / Founder: Raj Singh Sengar.
          </p>
        </div>
      </div>
    </footer>
  );
};
