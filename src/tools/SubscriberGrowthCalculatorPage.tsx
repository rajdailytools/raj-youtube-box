import React, { useState } from 'react';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateSubscriberGrowth,
  formatNumber,
  type GrowthModel,
  type SubscriberGrowthResult,
} from '../utils/calculators';

export const SubscriberGrowthCalculatorPage: React.FC = () => {
  const tool = getToolById('subscriber-growth')!;
  const [currentSubscribers, setCurrentSubscribers] = useState('2500');
  const [targetSubscribers, setTargetSubscribers] = useState('10000');
  const [model, setModel] = useState<GrowthModel>('linear');
  const [dailyNewSubscribers, setDailyNewSubscribers] = useState('45');
  const [dailyPercentGrowth, setDailyPercentGrowth] = useState('0.8');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubscriberGrowthResult | null>(
    () =>
      calculateSubscriberGrowth({
        currentSubscribers: 2500,
        targetSubscribers: 10000,
        model: 'linear',
        dailyNewSubscribers: 45,
        dailyPercentGrowth: 0.8,
      }).result || null
  );

  const runCalc = (nextModel = model) => {
    const out = calculateSubscriberGrowth({
      currentSubscribers: Number(currentSubscribers),
      targetSubscribers: Number(targetSubscribers),
      model: nextModel,
      dailyNewSubscribers: Number(dailyNewSubscribers),
      dailyPercentGrowth: Number(dailyPercentGrowth),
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

  const handleReset = () => {
    setCurrentSubscribers('2500');
    setTargetSubscribers('10000');
    setModel('linear');
    setDailyNewSubscribers('45');
    setDailyPercentGrowth('0.8');
    setError(null);
    setResult(
      calculateSubscriberGrowth({
        currentSubscribers: 2500,
        targetSubscribers: 10000,
        model: 'linear',
        dailyNewSubscribers: 45,
        dailyPercentGrowth: 0.8,
      }).result || null
    );
  };

  const copySummary = result
    ? [
        'YouTube Subscriber Growth Projection (Estimate)',
        `Model: ${model === 'linear' ? `Linear (+${dailyNewSubscribers} subs/day)` : `Compound Percentage (+${dailyPercentGrowth}%/day)`}`,
        `Current Subscribers: ${formatNumber(Number(currentSubscribers), 0)}`,
        `Target Subscribers: ${formatNumber(Number(targetSubscribers), 0)}`,
        `Subscribers Needed: ${formatNumber(result.subscribersNeeded, 0)}`,
        `Estimated Days: ${formatNumber(result.estimatedDays, 0)} days (~${result.estimatedMonths.toFixed(1)} months)`,
        `Projected Target Date: ${result.projectedDate}`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Linear & Compound Growth Formulas"
      formulaExpression="Linear: Days = ⌈(Target − Current) ÷ Daily New⌉  |  Compound: Days = ⌈ln(Target ÷ Current) ÷ ln(1 + r)⌉"
      formulaExplanation="Linear growth assumes a steady average number of new subscribers each day. The optional percentage growth model applies daily compounding, which reflects channels whose subscriber additions accelerate proportionally as total audience size increases."
      exampleCalculation={{
        inputs: [
          'Current Subscribers = 2,500',
          'Target Subscribers = 10,000',
          'Average New Subscribers / Day = 45 (Linear Model)',
        ],
        steps: [
          'Subscribers Remaining = 10,000 − 2,500 = 7,500',
          'Estimated Days = 7,500 ÷ 45 = 166.67 → 167 days',
          'Estimated Months = 167 ÷ 30.44 ≈ 5.5 months',
        ],
        outcome: '167 estimated days (~23.9 weeks / ~5.5 months)',
      }}
      howToUse={[
        'Enter your channel’s current subscriber count and your target subscriber milestone.',
        'Choose Linear Daily Additions for a steady pace, or Percentage Growth Model for compound daily growth.',
        'Enter your recent average new subscribers per day (or daily growth percentage) from YouTube Studio analytics.',
        'Click Calculate Projection to see estimated days, months, target date, and intermediate checkpoints.',
      ]}
      faqs={[
        {
          question: 'When should I use the Linear model vs. Percentage growth model?',
          answer:
            'Use the Linear model when your daily subscriber additions stay relatively consistent over time. Use the Percentage model to explore scenarios where growing reach compounds as your library expands.',
        },
        {
          question: 'Are subscriber growth projections guaranteed?',
          answer:
            'No. All projections are mathematical estimates based on a constant rate. Real YouTube channel growth is often uneven—driven by standout videos, seasonal topics, upload consistency, and algorithm discovery.',
        },
        {
          question: 'Why does percentage mode require at least 1 current subscriber?',
          answer:
            'Percentage compounding multiplies your current count by (1 + rate). Multiplying zero by any growth percentage always remains zero, so channels starting at 0 should use the linear model.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
        >
          {/* Growth Model Toggle */}
          <div>
            <span className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2">
              Growth Projection Model
            </span>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140]">
              <button
                type="button"
                onClick={() => {
                  setModel('linear');
                  runCalc('linear');
                }}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                  model === 'linear'
                    ? 'bg-white dark:bg-[#1A1F29] text-[#E62117] dark:text-[#FF7770] shadow-xs'
                    : 'text-[#69717C] dark:text-[#9BA3B0]'
                }`}
              >
                Linear (Daily Subs)
              </button>
              <button
                type="button"
                onClick={() => {
                  setModel('percentage');
                  runCalc('percentage');
                }}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                  model === 'percentage'
                    ? 'bg-white dark:bg-[#1A1F29] text-[#E62117] dark:text-[#FF7770] shadow-xs'
                    : 'text-[#69717C] dark:text-[#9BA3B0]'
                }`}
              >
                Percentage (% / Day)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sub-current"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Current Subscribers
              </label>
              <input
                id="sub-current"
                type="number"
                min="0"
                value={currentSubscribers}
                onChange={(e) => setCurrentSubscribers(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sub-target"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Target Subscribers
              </label>
              <input
                id="sub-target"
                type="number"
                min="1"
                value={targetSubscribers}
                onChange={(e) => setTargetSubscribers(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>
          </div>

          {model === 'linear' ? (
            <div>
              <label
                htmlFor="sub-daily"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Average New Subscribers per Day
              </label>
              <input
                id="sub-daily"
                type="number"
                min="0.1"
                step="any"
                value={dailyNewSubscribers}
                onChange={(e) => setDailyNewSubscribers(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="sub-pct"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Daily Growth Rate (%)
              </label>
              <input
                id="sub-pct"
                type="number"
                min="0.01"
                step="0.05"
                value={dailyPercentGrowth}
                onChange={(e) => setDailyPercentGrowth(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFF4F2] dark:bg-[#2E1618] border border-[#E62117]/30 text-xs text-[#C81910] dark:text-[#FF8A84]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" />
              <span>Calculate Projection</span>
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

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Estimated Milestone Timeline
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Projected duration and milestone checkpoints (Estimates Only)
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="p-5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                    Estimated Days to Reach Target
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                    {formatNumber(result.estimatedDays, 0)} days
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">
                    Projected Date (Estimate)
                  </p>
                  <p className="text-sm font-bold font-mono text-[#20242B] dark:text-[#F3F5F8]">
                    {result.projectedDate}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">
                    Subscribers Needed
                  </p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.subscribersNeeded, 0)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Estimated Weeks</p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.estimatedWeeks.toFixed(1)} wks
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Estimated Months</p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.estimatedMonths.toFixed(1)} mos
                  </p>
                </div>
              </div>

              {/* Milestone Checkpoints */}
              <div>
                <h3 className="text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-2.5">
                  Projected Checkpoints
                </h3>
                <div className="divide-y divide-[#E9EAEE] dark:divide-[#242A36] rounded-xl border border-[#E9EAEE] dark:border-[#242A36]">
                  {result.milestones.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
                        {m.label}
                      </span>
                      <span className="font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0]">
                        Day {formatNumber(m.day, 0)} ·{' '}
                        <strong className="text-[#20242B] dark:text-[#F3F5F8]">
                          {formatNumber(m.subscribers, 0)} subs
                        </strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] text-xs text-[#69717C] dark:text-[#9BA3B0]">
                <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
                <p>
                  Projections are mathematical estimates assuming a steady growth rate. Actual
                  channel growth fluctuates with video performance, upload frequency, and audience
                  discovery.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter valid current and target subscriber values to estimate your timeline.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
