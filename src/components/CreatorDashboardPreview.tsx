import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info } from 'lucide-react';

type TimeframeKey = '7d' | '28d' | '90d';

interface DemoDataset {
  label: string;
  views: string;
  viewsDelta: string;
  subscribers: string;
  subscribersDelta: string;
  watchTime: string;
  watchTimeDelta: string;
  estimatedEarnings: string;
  rpmNote: string;
  engagementRate: string;
  engagementDetail: string;
  bars: Array<{ label: string; heightPct: number; viewsLabel: string }>;
}

const DEMO_DATASETS: Record<TimeframeKey, DemoDataset> = {
  '7d': {
    label: 'Last 7 Days',
    views: '42,800',
    viewsDelta: '+9.4% vs prior 7d',
    subscribers: '+620',
    subscribersDelta: '18,420 total',
    watchTime: '2,495 hrs',
    watchTimeDelta: '3m 30s avg duration',
    estimatedEarnings: '$158.36',
    rpmNote: 'at $3.70 sample RPM',
    engagementRate: '5.84%',
    engagementDetail: '2,180 likes · 240 comments · 80 shares',
    bars: [
      { label: 'Mon', heightPct: 54, viewsLabel: '5.1K' },
      { label: 'Tue', heightPct: 68, viewsLabel: '6.3K' },
      { label: 'Wed', heightPct: 62, viewsLabel: '5.8K' },
      { label: 'Thu', heightPct: 79, viewsLabel: '7.1K' },
      { label: 'Fri', heightPct: 92, viewsLabel: '8.2K' },
      { label: 'Sat', heightPct: 74, viewsLabel: '5.9K' },
      { label: 'Sun', heightPct: 58, viewsLabel: '4.4K' },
    ],
  },
  '28d': {
    label: 'Last 28 Days',
    views: '168,500',
    viewsDelta: '+14.2% vs prior 28d',
    subscribers: '+2,410',
    subscribersDelta: '18,420 total',
    watchTime: '9,830 hrs',
    watchTimeDelta: '3m 30s avg duration',
    estimatedEarnings: '$623.45',
    rpmNote: 'at $3.70 sample RPM',
    engagementRate: '5.62%',
    engagementDetail: '8,240 likes · 910 comments · 320 shares',
    bars: [
      { label: 'W1', heightPct: 60, viewsLabel: '36.2K' },
      { label: 'W2', heightPct: 72, viewsLabel: '41.8K' },
      { label: 'W3', heightPct: 81, viewsLabel: '44.7K' },
      { label: 'W4', heightPct: 94, viewsLabel: '45.8K' },
      { label: 'Avg', heightPct: 76, viewsLabel: '42.1K' },
      { label: 'Peak', heightPct: 98, viewsLabel: '49.3K' },
      { label: 'Goal', heightPct: 86, viewsLabel: '44.0K' },
    ],
  },
  '90d': {
    label: 'Last 90 Days',
    views: '512,400',
    viewsDelta: '+22.8% vs prior 90d',
    subscribers: '+7,190',
    subscribersDelta: '18,420 total',
    watchTime: '29,890 hrs',
    watchTimeDelta: '3m 30s avg duration',
    estimatedEarnings: '$1,895.88',
    rpmNote: 'at $3.70 sample RPM',
    engagementRate: '5.71%',
    engagementDetail: '25,400 likes · 2,860 comments · 1,000 shares',
    bars: [
      { label: 'M1', heightPct: 58, viewsLabel: '148K' },
      { label: 'M2', heightPct: 76, viewsLabel: '172K' },
      { label: 'M3', heightPct: 94, viewsLabel: '192K' },
      { label: 'Shorts', heightPct: 68, viewsLabel: '142K' },
      { label: 'Long', heightPct: 88, viewsLabel: '370K' },
      { label: 'Search', heightPct: 62, viewsLabel: '118K' },
      { label: 'Browse', heightPct: 82, viewsLabel: '224K' },
    ],
  },
};

export const CreatorDashboardPreview: React.FC = () => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('28d');
  const data = DEMO_DATASETS[timeframe];

  return (
    <section
      aria-labelledby="dashboard-preview-heading"
      className="py-16 sm:py-20 bg-[#F8F9FB] dark:bg-[#141820] border-y border-[#E9EAEE] dark:border-[#242A36]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
              Featured Creator Dashboard · Illustrative Demo Data
            </p>
            <h2
              id="dashboard-preview-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#20242B] dark:text-[#F3F5F8]"
            >
              See how channel metrics connect before you plan
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
              Explore a sample creator workflow snapshot below. Every metric card links directly to
              the matching calculator so you can model your own channel numbers.
            </p>
          </div>

          {/* Interactive timeframe selector */}
          <div
            role="group"
            aria-label="Demo dashboard timeframe"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] self-start md:self-auto"
          >
            {(['7d', '28d', '90d'] as TimeframeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTimeframe(key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  timeframe === key
                    ? 'bg-[#E62117] text-white'
                    : 'text-[#69717C] dark:text-[#9BA3B0] hover:text-[#20242B] dark:hover:text-[#F3F5F8]'
                }`}
              >
                {DEMO_DATASETS[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Demo Data Transparency Notice */}
        <div className="mb-6 flex items-start gap-2.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
          <p>
            <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
              Demo Data Notice:
            </strong>{' '}
            All figures displayed in this preview are clearly marked illustrative sample values for
            demonstration only and do not represent live YouTube channel analytics.
          </p>
        </div>

        {/* Single-elevation dashboard surface */}
        <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] overflow-hidden">
          {/* Top 5 KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E9EAEE] dark:divide-[#242A36]">
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                  Video Views (Demo)
                </p>
                <Link
                  to="/tools/youtube-revenue-goal-calculator"
                  aria-label="Open Revenue Goal Calculator"
                  className="text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                {data.views}
              </p>
              <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">{data.viewsDelta}</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                  Subscribers (Demo)
                </p>
                <Link
                  to="/tools/subscriber-growth-calculator"
                  aria-label="Open Subscriber Growth Calculator"
                  className="text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                {data.subscribers}
              </p>
              <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                {data.subscribersDelta}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                  Watch Time (Demo)
                </p>
                <Link
                  to="/tools/youtube-watch-time-calculator"
                  aria-label="Open Watch Time Calculator"
                  className="text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                {data.watchTime}
              </p>
              <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                {data.watchTimeDelta}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                  Est. Earnings (Demo)
                </p>
                <Link
                  to="/tools/youtube-earnings-calculator"
                  aria-label="Open Earnings Calculator"
                  className="text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                {data.estimatedEarnings}
              </p>
              <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">{data.rpmNote}</p>
            </div>

            <div className="p-5 sm:p-6 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                  Engagement (Demo)
                </p>
                <Link
                  to="/tools/youtube-engagement-calculator"
                  aria-label="Open Engagement Calculator"
                  className="text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                {data.engagementRate}
              </p>
              <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0] truncate">
                {data.engagementDetail}
              </p>
            </div>
          </div>

          {/* Bottom Chart + Action Bar */}
          <div className="border-t border-[#E9EAEE] dark:border-[#242A36] p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                  Sample View Distribution ({data.label})
                </h3>
                <span className="text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                  Illustrative Demo Values
                </span>
              </div>
              <div className="grid grid-cols-7 gap-3 items-end h-36 pt-4">
                {data.bars.map((bar, i) => (
                  <div key={bar.label} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-[11px] font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0]">
                      {bar.viewsLabel}
                    </span>
                    <div className="w-full max-w-[44px] flex-1 flex items-end">
                      <div
                        style={{ height: `${bar.heightPct}%` }}
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          i === 4 || i === 5
                            ? 'bg-[#E62117]'
                            : 'bg-[#FF7770]/75 dark:bg-[#FF7770]/65'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3 lg:border-l lg:border-[#E9EAEE] dark:lg:border-[#242A36] lg:pl-8">
              <h3 className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                Run these calculations on your real numbers
              </h3>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                Enter your actual YouTube Studio stats into our calculators to estimate revenue,
                track watch hours, or plan consistent uploads.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  to="/tools/youtube-earnings-calculator"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Estimate Earnings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/tools/youtube-monetization-calculator"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] text-[#20242B] dark:text-[#F3F5F8] hover:border-[#E62117]/50 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Check Monetization</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
