import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  FileText,
  Gauge,
  Globe,
  Heart,
  Home,
  Languages,
  Music,
  PawPrint,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Video,
} from 'lucide-react';
import {
  RAJTOOLBOX_NETWORK_INFO,
  RAJTOOLBOX_SITES,
  type NetworkIconName,
} from '../data/network';

const ICON_MAP: Record<NetworkIconName, React.FC<{ className?: string }>> = {
  Code2,
  FileText,
  Users,
  BookOpen,
  Briefcase,
  Building2,
  Activity,
  Gauge,
  Truck,
  Share2,
  Video,
  Music,
  PlaySquare,
  Sun,
  Plane,
  CloudSun,
  Sprout,
  TrendingUp,
  Cpu,
  Shirt,
  Home,
  PawPrint,
  Printer,
  Languages,
  Calculator,
  Heart,
};

interface NetworkSectionProps {
  compact?: boolean;
  showHeading?: boolean;
}

export const NetworkSection: React.FC<NetworkSectionProps> = ({
  compact = false,
  showHeading = true,
}) => {
  return (
    <section
      id="rajtoolbox-network"
      aria-labelledby="rajtoolbox-network-heading"
      className={compact ? 'py-8 sm:py-10 w-full max-w-full' : 'py-10 sm:py-14 w-full max-w-full'}
    >
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="max-w-3xl space-y-2.5 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#FF0033] dark:text-[#00F5FF]">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>Parent Ecosystem · 26 Platforms</span>
              </p>
              <h2
                id="rajtoolbox-network-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white leading-tight"
              >
                {RAJTOOLBOX_NETWORK_INFO.heading}
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#0284C7] dark:text-[#38BDF8]">
                {RAJTOOLBOX_NETWORK_INFO.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
                {RAJTOOLBOX_NETWORK_INFO.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/network"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-[#080D24] text-xs font-bold text-[#0F172A] dark:text-white hover:border-[#00C8FF] hover:text-[#0284C7] dark:hover:text-[#00F5FF] transition-all whitespace-nowrap"
              >
                <span>View All Websites</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={RAJTOOLBOX_NETWORK_INFO.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-neon-red text-xs font-extrabold whitespace-nowrap"
              >
                <span>Visit Main Network</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Responsive Grid: 1-2 mobile, 2-3 tablet, 4-5 desktop */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {RAJTOOLBOX_SITES.map((site) => {
            const Icon = ICON_MAP[site.icon];
            const cardClasses = `group relative rounded-2xl p-4 glass-panel border transition-all duration-200 flex flex-col justify-between gap-3 min-w-0 hover:-translate-y-0.5 ${
              site.isCurrent
                ? 'border-[#FF0033]/70 dark:border-[#FF1744]/80 shadow-[0_0_24px_rgba(255,0,51,0.22)]'
                : 'border-slate-200/80 dark:border-white/12 hover:border-[#00C8FF]/65 hover:shadow-[0_12px_30px_-10px_rgba(0,200,255,0.3)]'
            }`;

            const inner = (
              <>
                <div className="space-y-2.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br border shrink-0 ${site.accent}`}
                    >
                      <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                      #{String(site.id).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors truncate">
                        {site.name}
                      </h3>
                      {site.isCurrent && (
                        <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FF0033]/15 text-[#FF0033] dark:text-[#FF5E7E] shrink-0">
                          Here
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0284C7] dark:text-[#38BDF8] truncate">
                      {site.category}
                    </p>
                    <p className="mt-1.5 text-[11px] sm:text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed line-clamp-2">
                      {site.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-[#FF0033] dark:text-[#00F5FF] group-hover:underline truncate">
                    {site.isCurrent ? 'Current Platform' : 'Visit Website'}
                  </span>
                  {site.isCurrent ? (
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF0033] dark:text-[#00F5FF] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>
              </>
            );

            if (site.isCurrent) {
              return (
                <Link key={site.id} to="/" className={cardClasses}>
                  {inner}
                </Link>
              );
            }

            return (
              <a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
