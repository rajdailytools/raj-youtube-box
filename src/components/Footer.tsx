import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../config/site';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-100/90 dark:bg-[#050711]/95 border-t border-slate-200 dark:border-white/12 mt-16 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-6">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <Link to="/" aria-label="RajYouTubeBox Home" className="inline-block">
              <Logo showSubtitle />
            </Link>
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed max-w-xs">
              Free browser-based YouTube creator tools and practical educational guides for
              creators, editors, and channel owners.
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              Independent platform — not affiliated with, endorsed by, or operated by YouTube or
              Google.
            </p>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Platform</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  About RajYouTubeBox
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Founder</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/about-founder" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  Raj Singh Sengar
                </Link>
              </li>
              <li>
                <Link to="/about-founder" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link to="/network" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  RajToolBox Network
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Network */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Our Network</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/network" className="text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors">
                  View All 26 Websites
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.parentNetworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF] transition-colors"
                >
                  <span>Visit RajToolBox.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Contact</h3>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-[#FF0033] dark:text-[#00F5FF] hover:underline break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <div>
                <Link to="/contact" className="text-xs text-[#475569] dark:text-[#CBD5E1]/80 hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
                  Open Contact Form →
                </Link>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white">Legal</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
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
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#475569] dark:text-[#CBD5E1]/80">
          <p className="font-semibold text-[#0F172A] dark:text-white">
            © 2026 RajYouTubeBox. Part of RajToolBox Network. All Rights Reserved.
          </p>
          <p className="font-medium text-[#64748B] dark:text-[#94A3B8]">
            Founder:{' '}
            <Link
              to="/about-founder"
              className="font-semibold text-[#0F172A] dark:text-white hover:text-[#FF0033] dark:hover:text-[#00F5FF]"
            >
              Raj Singh Sengar
            </Link>{' '}
            · B.Sc. Physics
          </p>
        </div>
      </div>
    </footer>
  );
};
