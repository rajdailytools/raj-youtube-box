import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Heart,
  Home,
  Info,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import type { ThemeMode } from '../hooks/useTheme';
import { useSavedTools } from '../hooks/useSavedTools';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const DRAWER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Tools', to: '/tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'Guides', to: '/guides' },
  { label: 'About', to: '/about' },
  { label: 'Founder', to: '/about-founder' },
  { label: 'Network', to: '/network' },
  { label: 'Saved Tools', to: '/saved' },
  { label: 'Contact', to: '/contact' },
];

const SHORTCUTS = [
  {
    label: 'Home',
    to: '/',
    icon: Home,
    color: 'text-[#FF1744]',
  },
  {
    label: 'Tools',
    to: '/tools',
    icon: Wrench,
    color: 'text-[#00C8FF]',
  },
  {
    label: 'Categories',
    to: '/categories',
    icon: LayoutGrid,
    color: 'text-[#38BDF8]',
  },
  {
    label: 'Guides',
    to: '/guides',
    icon: BookOpen,
    color: 'text-[#A020F0] dark:text-[#E879F9]',
  },
  {
    label: 'About',
    to: '/about',
    icon: Info,
    color: 'text-[#00F5FF]',
  },
  {
    label: 'Saved Tools',
    to: '/saved',
    icon: Bookmark,
    color: 'text-[#FF4D6A]',
  },
];

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onOpenSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedIds } = useSavedTools();

  return (
    <header className="sticky top-0 z-40 w-full max-w-full glass-header border-b border-slate-200/80 dark:border-[#FF0033]/30 shadow-[0_6px_30px_-14px_rgba(0,200,255,0.22)]">
      {/* Main Header Row (mobile-safe sizing down to 320px) */}
      <div className="w-full max-w-7xl mx-auto px-2 min-[390px]:px-3 sm:px-6 lg:px-8 h-14 min-[390px]:h-16 sm:h-[72px] flex items-center justify-between gap-1.5 min-[390px]:gap-2 sm:gap-3 min-w-0">
        {/* Left: Hamburger Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-11 sm:h-11 rounded-full border border-slate-300 dark:border-white/25 bg-white/80 dark:bg-[#080D24]/85 text-[#0F172A] dark:text-white hover:border-[#FF0033] dark:hover:border-[#00C8FF] hover:shadow-[0_0_16px_rgba(255,0,51,0.35)] transition-all shrink-0"
        >
          {menuOpen ? (
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
        </button>

        {/* Center: Glossy 3D RajYouTubeBox Brand Lockup */}
        <div className="min-w-0 flex-1 flex items-center justify-center">
          <Link
            to="/"
            aria-label="RajYouTubeBox Home"
            className="inline-flex items-center max-w-full min-w-0 rounded-xl px-0.5 sm:px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
            onClick={() => setMenuOpen(false)}
          >
            <Logo showSubtitle compactMobile />
          </Link>
        </div>

        {/* Right: Search, Saved Heart, Theme Toggle */}
        <div className="flex items-center gap-1 min-[390px]:gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search tools"
            title="Search tools (Ctrl+K)"
            className="inline-flex items-center justify-center w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-[#080D24]/85 text-[#0F172A] dark:text-white hover:border-[#FF0033] dark:hover:border-[#00C8FF] transition-all shrink-0"
          >
            <Search className="w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          <Link
            to="/saved"
            aria-label={`Saved tools (${savedIds.length})`}
            title="Saved tools"
            className="relative inline-flex items-center justify-center w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-[#080D24]/85 text-[#0F172A] dark:text-white hover:border-[#FF0033] transition-all shrink-0"
          >
            <Heart
              className={`w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-[18px] sm:h-[18px] ${
                savedIds.length > 0 ? 'fill-[#FF0033] text-[#FF0033]' : ''
              }`}
            />
            {savedIds.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FF0033] text-white text-[9px] font-mono font-bold flex items-center justify-center tabular-nums">
                {savedIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-10 sm:h-10 rounded-full border border-amber-400/50 dark:border-amber-400/60 bg-amber-50 dark:bg-[#19150A]/90 text-amber-600 dark:text-amber-300 hover:shadow-[0_0_16px_rgba(251,191,36,0.45)] transition-all shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-[18px] sm:h-[18px]" />
            ) : (
              <Moon className="w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-[18px] sm:h-[18px]" />
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Bar (Home, Tools, Categories, Guides, About, Saved Tools) */}
      <div className="w-full max-w-full border-t border-slate-200/70 dark:border-[#00C8FF]/20 bg-slate-50/90 dark:bg-[#060917]/90">
        <nav
          aria-label="Primary navigation"
          className="w-full max-w-7xl mx-auto px-2 min-[390px]:px-3 sm:px-6 lg:px-8 h-10 sm:h-11 flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar"
        >
          {SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 border transition-all ${
                    isActive
                      ? 'bg-[#FF0033] text-white border-[#FF1744] shadow-[0_0_14px_rgba(255,0,51,0.45)]'
                      : 'text-[#0F172A] dark:text-[#CBD5E1] hover:text-[#FF0033] dark:hover:text-white bg-white/80 dark:bg-[#080D24]/80 border-slate-200 dark:border-white/12 hover:border-[#FF0033]/60 dark:hover:border-[#00C8FF]/60'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : item.color}`} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}

          <Link
            to="/about-founder"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ml-auto text-[#475569] dark:text-[#00F5FF] hover:text-[#FF0033] dark:hover:text-white transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            <span>Founder</span>
          </Link>
        </nav>
      </div>

      {/* Slide-down Navigation Drawer */}
      {menuOpen && (
        <div
          className="border-t border-slate-200 dark:border-[#FF0033]/25 bg-white/98 dark:bg-[#050711]/98 backdrop-blur-xl shadow-2xl"
          role="dialog"
          aria-label="Site navigation menu"
        >
          <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
            {DRAWER_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-2.5 sm:px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-center whitespace-nowrap truncate transition-all border ${
                    isActive
                      ? 'bg-[#FF0033] text-white border-[#FF1744] shadow-[0_0_18px_rgba(255,0,51,0.45)]'
                      : 'text-[#0F172A] dark:text-[#CBD5E1] border-slate-200 dark:border-white/10 hover:border-[#00C8FF]/60 hover:text-[#FF0033] dark:hover:text-white bg-slate-50 dark:bg-[#080D24]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
