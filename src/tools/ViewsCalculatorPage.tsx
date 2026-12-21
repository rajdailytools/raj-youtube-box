import React, { useState } from 'react';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateViewsProjection } from '../utils/studioTools';

const DEFAULTS = { dailyViews: '2500', growth: '1.2', goal: '1000000' };

export const ViewsCalculatorPage: React.FC = () => {
  const tool = getToolById('views-calculator')!;
  const [dailyViews, setDailyViews] = useState(DEFAULTS.dailyViews);
  const [growth, setGrowth] = useState(DEFAULTS.growth);
  const [goal, setGoal] = useState(DEFAULTS.goal);

  const calc = calculateViewsProjection({
    dailyViews: Number(dailyViews),
    dailyGrowthPercent: Number(growth),
    goalViews: Number(goal),
  });

  const handleReset = () => {
    setDailyViews(DEFAULTS.dailyViews);
    setGrowth(DEFAULTS.growth);
    setGoal(DEFAULTS.goal);
  };

  const handleClear = () => {
    setDailyViews('');
    setGrowth('0');
    setGoal('');
  };

  const summary = calc.result
    ? [
        'YouTube Views Projection',
        `Starting Daily Views: ${formatNumber(Number(dailyViews), 0)}`,
        `Daily Growth Rate: ${growth}%`,
        `Weekly (Linear): ${formatNumber(calc.result.weekly, 0)}`,
        `30-Day Projected: ${formatNumber(calc.result.monthlyProjected, 0)}`,
        `90-Day Projected: ${formatNumber(calc.result.quarterlyProjected, 0)}`,
        `365-Day Projected: ${formatNumber(calc.result.yearlyProjected, 0)}`,
        calc.result.daysToGoal !== null
          ? `Estimated Days to ${formatNumber(Number(goal), 0)} Views: ${calc.result.daysToGoal} days`
          : `Goal milestone exceeds 10-year projection window`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Views Projection Formula"
      formulaExpression="Cumulative Views = Σ [Daily Views × (1 + Growth Rate)^day]"
      formulaExplanation="When daily growth rate is 0%, projections scale linearly (daily × 7, 30, 365). With a positive daily growth rate, compound growth models accelerating channel momentum—always treat multi-month projections as planning scenarios rather than guaranteed results."
      exampleCalculation={{
        inputs: ['Daily Views = 2,500', 'Daily Growth = 0%', 'Goal = 1,000,000 views'],
        steps: [
          'Weekly Views = 2,500 × 7 = 17,500',
          'Monthly (30 days) = 2,500 × 30 = 75,000',
          'Days to Goal = 1,000,000 ÷ 2,500 = 400 days',
        ],
        outcome: '75,000 monthly views · ~400 days to 1M views (linear)',
      }}
      howToUse={[
        'Enter your current average daily channel views from YouTube Studio.',
        'Optionally enter an estimated daily growth rate (%) or keep it at 0% for steady linear math.',
        'Set a total view milestone (e.g., 100,000 or 1,000,000 views).',
        'Review 30-day, 90-day, and 365-day totals and copy your scenario summary.',
      ]}
      faqs={[
        {
          question: 'Does this guarantee how many views my channel will receive?',
          answer:
            'No. It is a pure mathematical projection based on your inputs. Real YouTube views fluctuate by upload frequency, seasonality, browse/search impressions, and video performance.',
        },
        {
          question: 'What daily growth rate should I use for realistic planning?',
          answer:
            'Start with 0% for a conservative baseline, then compare 0.2%–1% scenarios to see how modest consistency compounds over 90 to 365 days.',
        },
        {
          question: 'Can I enter a negative rate to model a decline?',
          answer: 'Yes. Rates between -20% and 50% are supported to model seasonal slowdowns or launches.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-5">
          <div>
            <label htmlFor="vc-daily" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Average Daily Views
            </label>
            <input
              id="vc-daily"
              type="number"
              min="1"
              value={dailyViews}
              onChange={(e) => setDailyViews(e.target.value)}
              placeholder="e.g. 2500"
              className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="vc-growth" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Estimated Daily Growth Rate (%)
            </label>
            <input
              id="vc-growth"
              type="number"
              step="0.1"
              min="-20"
              max="50"
              value={growth}
              onChange={(e) => setGrowth(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="vc-goal" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Target View Milestone
            </label>
            <input
              id="vc-goal"
              type="number"
              min="0"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. 1000000"
              className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
            />
          </div>

          {dailyViews.trim() !== '' && calc.error && (
            <div role="alert" className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-[#FF0033]/12 border border-[#FF1744]/40 text-xs text-rose-700 dark:text-[#FF8A9E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{calc.error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl btn-neon-red text-sm font-bold"
            >
              <Calculator className="w-4 h-4" />
              <span>Reset Sample</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-white text-sm font-medium hover:border-[#00C8FF] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <div>
              <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Projected Views Breakdown</h2>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/75">Linear baseline vs. compound growth estimate</p>
            </div>
            {calc.result && <CopyButton text={summary} />}
          </div>

          {calc.result && dailyViews.trim() !== '' ? (
            <div className="mt-5 space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#A020F0]/18 to-[#00C8FF]/12 border border-[#A020F0]/45">
                <p className="text-xs font-semibold text-[#A020F0] dark:text-[#E879F9]">Estimated 365-Day Total Views</p>
                <p className="mt-1 text-4xl font-extrabold font-mono tabular-nums text-[#0F172A] dark:text-white">
                  {formatNumber(calc.result.yearlyProjected, 0)}
                </p>
                <p className="mt-1.5 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {calc.result.daysToGoal !== null
                    ? `Estimated ~${formatNumber(calc.result.daysToGoal, 0)} days to reach ${formatNumber(Number(goal), 0)} cumulative views`
                    : 'Milestone exceeds 10-year forecast window with the entered rate.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { label: '7-Day Linear', value: formatNumber(calc.result.weekly, 0) },
                  { label: '30-Day Linear', value: formatNumber(calc.result.monthlyLinear, 0) },
                  { label: '30-Day Projected', value: formatNumber(calc.result.monthlyProjected, 0) },
                  { label: '90-Day Projected', value: formatNumber(calc.result.quarterlyProjected, 0) },
                ].map((stat) => (
                  <div key={stat.label} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                    <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">{stat.label}</p>
                    <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10 text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" />
                <p>Compare 0% growth alongside modest compounding scenarios. Real YouTube channel growth happens in waves driven by breakout videos and topic demand.</p>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
              Enter your daily average views to calculate projections.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
