import React, { useState } from 'react';
import { AlertCircle, Calculator, CheckCircle2, ExternalLink, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateMonetizationProgress,
  formatNumber,
  type MonetizationPath,
  type MonetizationResult,
} from '../utils/calculators';

interface CriteriaPreset {
  id: string;
  label: string;
  subscribers: number;
  watchHours: number;
  shortsViews: number;
}

const PRESETS: CriteriaPreset[] = [
  {
    id: 'ad-revenue',
    label: 'Preset A: 1,000 Subs + 4,000 Watch Hours / 10M Shorts',
    subscribers: 1000,
    watchHours: 4000,
    shortsViews: 10000000,
  },
  {
    id: 'fan-funding',
    label: 'Preset B: 500 Subs + 3,000 Watch Hours / 3M Shorts',
    subscribers: 500,
    watchHours: 3000,
    shortsViews: 3000000,
  },
];

export const MonetizationCalculatorPage: React.FC = () => {
  const tool = getToolById('monetization')!;
  const [subscribers, setSubscribers] = useState('680');
  const [watchHours, setWatchHours] = useState('2450');
  const [shortsViews, setShortsViews] = useState('1200000');
  const [activePath, setActivePath] = useState<MonetizationPath>('watch-hours');

  // Configurable thresholds — never rigidly locked
  const [targetSubscribers, setTargetSubscribers] = useState('1000');
  const [targetWatchHours, setTargetWatchHours] = useState('4000');
  const [targetShortsViews, setTargetShortsViews] = useState('10000000');

  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MonetizationResult | null>(
    () =>
      calculateMonetizationProgress(680, 2450, 1200000, {
        targetSubscribers: 1000,
        targetWatchHours: 4000,
        targetShortsViews: 10000000,
        activePath: 'watch-hours',
      }).result || null
  );

  const runCalc = (
    subVal = subscribers,
    whVal = watchHours,
    shVal = shortsViews,
    tSub = targetSubscribers,
    tWh = targetWatchHours,
    tSh = targetShortsViews,
    pathVal = activePath
  ) => {
    const out = calculateMonetizationProgress(Number(subVal), Number(whVal), Number(shVal), {
      targetSubscribers: Number(tSub),
      targetWatchHours: Number(tWh),
      targetShortsViews: Number(tSh),
      activePath: pathVal,
    });
    if (out.error) {
      setError(out.error);
      setResult(null);
    } else {
      setError(null);
      setResult(out.result || null);
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    runCalc();
  };

  const applyPreset = (preset: CriteriaPreset) => {
    const tSub = String(preset.subscribers);
    const tWh = String(preset.watchHours);
    const tSh = String(preset.shortsViews);
    setTargetSubscribers(tSub);
    setTargetWatchHours(tWh);
    setTargetShortsViews(tSh);
    runCalc(subscribers, watchHours, shortsViews, tSub, tWh, tSh, activePath);
  };

  const handleReset = () => {
    setSubscribers('680');
    setWatchHours('2450');
    setShortsViews('1200000');
    setActivePath('watch-hours');
    setTargetSubscribers('1000');
    setTargetWatchHours('4000');
    setTargetShortsViews('10000000');
    runCalc('680', '2450', '1200000', '1000', '4000', '10000000', 'watch-hours');
  };

  const copySummary = result
    ? [
        'YouTube Monetization Progress (Configurable Targets)',
        `Subscribers: ${formatNumber(Number(subscribers), 0)} / ${formatNumber(Number(targetSubscribers), 0)} (${result.subscriberPercent.toFixed(1)}%)`,
        activePath === 'watch-hours'
          ? `Valid Public Watch Hours: ${formatNumber(Number(watchHours), 0)} / ${formatNumber(Number(targetWatchHours), 0)} (${result.watchHoursPercent.toFixed(1)}%)`
          : `Shorts Views: ${formatNumber(Number(shortsViews), 0)} / ${formatNumber(Number(targetShortsViews), 0)} (${result.shortsPercent.toFixed(1)}%)`,
        `Overall Selected Path Progress: ${result.overallProgress.toFixed(1)}%`,
        `Status against configured criteria: ${result.meetsSelectedCriteria ? 'Target Met' : 'In Progress'}`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Configurable Threshold Progress Formula"
      formulaExpression="Progress (%) = min(100, Current Metric ÷ Configured Target × 100)"
      formulaExplanation="Each eligibility metric is compared independently against your configured target threshold and capped at 100% for progress tracking. Overall completion averages subscriber completion with your chosen secondary path (Valid Public Watch Hours or Shorts Views)."
      exampleCalculation={{
        inputs: [
          'Current Subscribers = 680 (Target = 1,000)',
          'Valid Public Watch Hours = 2,450 (Target = 4,000)',
          'Selected Path = Watch Hours',
        ],
        steps: [
          'Subscriber Progress = (680 ÷ 1,000) × 100 = 68.0% (320 remaining)',
          'Watch Hours Progress = (2,450 ÷ 4,000) × 100 = 61.25% (1,550 remaining)',
          'Combined Progress = (68.0% + 61.25%) ÷ 2 = 64.63%',
        ],
        outcome: '64.6% toward configured monetization targets',
      }}
      howToUse={[
        'Enter your current subscriber count, valid public watch hours, and public Shorts views from YouTube Studio.',
        'Choose your comparison path: Valid Public Watch Hours or Shorts Views.',
        'Load a starting preset or customize the target thresholds directly to match your region and current official YouTube Partner Program rules.',
        'Click Calculate Progress to inspect completion percentages and exact remaining amounts.',
      ]}
      faqs={[
        {
          question: 'Are YouTube Partner Program thresholds guaranteed to stay the same?',
          answer:
            'No. YouTube updates Partner Program eligibility rules, tiers, and country availability over time. That is why every threshold field in this calculator is editable—always confirm current official requirements in YouTube Studio or YouTube Help.',
        },
        {
          question: 'Do I need both watch hours AND Shorts views to qualify?',
          answer:
            'Typically, YouTube Partner Program tiers require meeting the subscriber threshold plus either the valid public watch hours criterion (rolling 12 months) OR the valid public Shorts views criterion (rolling 90 days), along with policy compliance.',
        },
        {
          question: 'Does meeting numeric milestones guarantee monetization approval?',
          answer:
            'No. Beyond numeric thresholds, YouTube reviews channels for adherence to monetization policies, community guidelines, copyright rules, 2-step verification, and an active AdSense for YouTube account.',
        },
      ]}
    >
      <div className="space-y-6">
        {/* Official Guidelines Transparency Notice */}
        <div className="rounded-2xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#20242B] dark:text-[#F3F5F8] leading-relaxed">
              <strong>Configurable Criteria:</strong> YouTube Partner Program rules can vary by
              region, tier, and policy updates. Customize the target values below and verify
              current eligibility directly on official YouTube documentation.
            </p>
          </div>
          <a
            href="https://support.google.com/youtube/answer/72851"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-xs font-semibold text-[#E62117] dark:text-[#FF7770] hover:border-[#E62117] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <span>Official YouTube Rules</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Input & Configurable Criteria Form */}
          <form
            onSubmit={handleCalculate}
            className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-[#20242B] dark:text-[#F3F5F8]">
                1. Your Channel Metrics
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="mon-subs"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Subscribers
                  </label>
                  <input
                    id="mon-subs"
                    type="number"
                    min="0"
                    value={subscribers}
                    onChange={(e) => setSubscribers(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mon-wh"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Public Watch Hours
                  </label>
                  <input
                    id="mon-wh"
                    type="number"
                    min="0"
                    value={watchHours}
                    onChange={(e) => setWatchHours(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mon-shorts"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Shorts Views
                  </label>
                  <input
                    id="mon-shorts"
                    type="number"
                    min="0"
                    value={shortsViews}
                    onChange={(e) => setShortsViews(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E9EAEE] dark:border-[#242A36] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  2. Configurable Monetization Criteria
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-[#E9EAEE] dark:border-[#2A3140] bg-[#F8F9FB] dark:bg-[#141820] text-[#69717C] dark:text-[#9BA3B0] hover:border-[#E62117] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                    >
                      {preset.id === 'ad-revenue' ? 'Load 1K / 4K Preset' : 'Load 500 / 3K Preset'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Qualification Path Selector */}
              <div>
                <span className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-2">
                  Selected Secondary Criterion
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140]">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePath('watch-hours');
                      runCalc(
                        subscribers,
                        watchHours,
                        shortsViews,
                        targetSubscribers,
                        targetWatchHours,
                        targetShortsViews,
                        'watch-hours'
                      );
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      activePath === 'watch-hours'
                        ? 'bg-white dark:bg-[#1A1F29] text-[#E62117] dark:text-[#FF7770] shadow-xs'
                        : 'text-[#69717C] dark:text-[#9BA3B0]'
                    }`}
                  >
                    Watch Hours Path
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePath('shorts-views');
                      runCalc(
                        subscribers,
                        watchHours,
                        shortsViews,
                        targetSubscribers,
                        targetWatchHours,
                        targetShortsViews,
                        'shorts-views'
                      );
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      activePath === 'shorts-views'
                        ? 'bg-white dark:bg-[#1A1F29] text-[#E62117] dark:text-[#FF7770] shadow-xs'
                        : 'text-[#69717C] dark:text-[#9BA3B0]'
                    }`}
                  >
                    Shorts Views Path
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="target-subs"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Target Subscribers
                  </label>
                  <input
                    id="target-subs"
                    type="number"
                    min="1"
                    value={targetSubscribers}
                    onChange={(e) => setTargetSubscribers(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="target-wh"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Target Watch Hours
                  </label>
                  <input
                    id="target-wh"
                    type="number"
                    min="1"
                    value={targetWatchHours}
                    onChange={(e) => setTargetWatchHours(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="target-shorts"
                    className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
                  >
                    Target Shorts Views
                  </label>
                  <input
                    id="target-shorts"
                    type="number"
                    min="1"
                    value={targetShortsViews}
                    onChange={(e) => setTargetShortsViews(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFF4F2] dark:bg-[#2E1618] border border-[#E62117]/30 text-xs text-[#C81910] dark:text-[#FF8A84]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Calculator className="w-4 h-4" />
                <span>Calculate Progress</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#141820] text-[#20242B] dark:text-[#F3F5F8] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </form>

          {/* Progress Result Panel */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
              <div>
                <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  Threshold Progress Summary
                </h2>
                <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                  Comparing your numbers against your configured targets
                </p>
              </div>
              {result && <CopyButton text={copySummary} />}
            </div>

            {result ? (
              <div className="mt-6 space-y-6">
                {/* Overall Progress Banner */}
                <div className="p-5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      Overall Selected Path Progress
                    </p>
                    <p className="mt-1 text-3xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {result.overallProgress.toFixed(1)}%
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      result.meetsSelectedCriteria
                        ? 'text-[#15803D] dark:text-[#4ADE80]'
                        : 'text-[#E62117] dark:text-[#FF7770]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {result.meetsSelectedCriteria
                        ? 'Configured Target Met'
                        : 'In Progress'}
                    </span>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-5">
                  {/* Subscribers */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                        Subscribers
                      </span>
                      <span className="font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0]">
                        {formatNumber(Number(subscribers), 0)} /{' '}
                        {formatNumber(Number(targetSubscribers), 0)} (
                        {result.subscriberPercent.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#E9EAEE] dark:bg-[#242A36] overflow-hidden">
                      <div
                        style={{ width: `${result.subscriberPercent}%` }}
                        className="h-full rounded-full bg-[#E62117] transition-all duration-300"
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                      {result.subscribersRemaining === 0
                        ? 'Target reached'
                        : `${formatNumber(result.subscribersRemaining, 0)} subscribers remaining`}
                    </p>
                  </div>

                  {/* Watch Hours */}
                  <div
                    className={
                      activePath === 'watch-hours' ? 'opacity-100' : 'opacity-65'
                    }
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                        Valid Public Watch Hours{' '}
                        {activePath === 'watch-hours' && (
                          <span className="text-[#E62117] dark:text-[#FF7770]">· Active Path</span>
                        )}
                      </span>
                      <span className="font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0]">
                        {formatNumber(Number(watchHours), 0)} /{' '}
                        {formatNumber(Number(targetWatchHours), 0)} (
                        {result.watchHoursPercent.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#E9EAEE] dark:bg-[#242A36] overflow-hidden">
                      <div
                        style={{ width: `${result.watchHoursPercent}%` }}
                        className="h-full rounded-full bg-[#E62117] transition-all duration-300"
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                      {result.watchHoursRemaining === 0
                        ? 'Target reached'
                        : `${formatNumber(result.watchHoursRemaining, 0)} watch hours remaining`}
                    </p>
                  </div>

                  {/* Shorts Views */}
                  <div
                    className={
                      activePath === 'shorts-views' ? 'opacity-100' : 'opacity-65'
                    }
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                        Public Shorts Views{' '}
                        {activePath === 'shorts-views' && (
                          <span className="text-[#E62117] dark:text-[#FF7770]">· Active Path</span>
                        )}
                      </span>
                      <span className="font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0]">
                        {formatNumber(Number(shortsViews), 0)} /{' '}
                        {formatNumber(Number(targetShortsViews), 0)} (
                        {result.shortsPercent.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#E9EAEE] dark:bg-[#242A36] overflow-hidden">
                      <div
                        style={{ width: `${result.shortsPercent}%` }}
                        className="h-full rounded-full bg-[#FF7770] transition-all duration-300"
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                      {result.shortsRemaining === 0
                        ? 'Target reached'
                        : `${formatNumber(result.shortsRemaining, 0)} Shorts views remaining`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
                Enter valid metrics and positive target thresholds to calculate progress.
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
