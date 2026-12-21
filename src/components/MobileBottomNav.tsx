import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';

const ITEMS = [
  { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
  { label: 'Tools', to: '/tools', icon: Wrench, match: (p: string) => p.startsWith('/tools') },
  { label: 'Categories', to: '/categories', icon: LayoutGrid, match: (p: string) => p.startsWith('/categories') },
  { label: 'Countries', to: '/#countries', icon: Globe, match: (p: string) => p.startsWith('/country') },
  { label: 'Saved', to: '/saved', icon: Bookmark, match: (p: string) => p === '/saved' },
];

export const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();
  const { savedIds } = useSavedTools();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-2 pb-1.5 pt-1 pointer-events-none safe-pb-bottom"
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-full border border-slate-300/80 dark:border-[#FF0033]/35 bg-white/95 dark:bg-[#060916]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] px-1.5 py-1.5 grid grid-cols-5 gap-1">
        {ITEMS.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-full text-[10px] font-semibold transition-all whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-b from-[#FF1744] to-[#B80024] text-white shadow-[0_0_20px_rgba(255,0,51,0.65)]'
                  : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span>{item.label}</span>
              {item.label === 'Saved' && savedIds.length > 0 && !active && (
                <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#FF0033]" aria-hidden="true" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
