import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0E1116]/95 backdrop-blur-md border-b border-[#E9EAEE] dark:border-[#242A36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="RajYouTubeBox Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E62117] rounded-lg"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Logo />
        </Link>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#E62117] dark:text-[#FF7770] border-[#E62117] dark:border-[#FF7770]'
                    : 'text-[#69717C] dark:text-[#9BA3B0] border-transparent hover:text-[#20242B] dark:hover:text-[#F3F5F8]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Search, Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search tools"
            className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-[#F8F9FB] dark:bg-[#1A1F29] text-sm text-[#69717C] dark:text-[#9BA3B0] hover:text-[#20242B] dark:hover:text-[#F3F5F8] hover:border-[#D5D8DF] dark:hover:border-[#3A4356] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden lg:inline">Search tools</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#1A1F29] text-[#20242B] dark:text-[#F3F5F8] hover:bg-[#F8F9FB] dark:hover:bg-[#242B39] transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#1A1F29] text-[#20242B] dark:text-[#F3F5F8] hover:bg-[#F8F9FB] dark:hover:bg-[#242B39] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E9EAEE] dark:border-[#242A36] bg-white dark:bg-[#0E1116] px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770]'
                    : 'text-[#20242B] dark:text-[#F3F5F8] hover:bg-[#F8F9FB] dark:hover:bg-[#1A1F29]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
