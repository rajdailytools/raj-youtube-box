import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateViewsToSubscribers } from '../utils/studioTools';

export const ViewsToSubscribersPage: React.FC = () => {
  const tool = getToolById('views-to-subscribers')!;
  const [views, setViews] = useState('45000');
  const [newSubs, setNewSubs] = useState('540');
  const [goalSubs, setGoalSubs] = useState('1000');

  const calc = calculateViewsToSubscribers({
    views: Number(views),
    newSubscribers: Number(newSubs),
    goalSubscribers: Number(goalSubs),
  });

  const handleReset = () => {
    setViews('45000');
    setNewSubs('540');
    setGoalSubs('1000');
  };

  const summary = calc.result
    ? [
        'Views to Subscribers Conversion Report',
        `Conversion Rate: ${calc.result.conversionPercent.toFixed(2)}%`,
        `Subscribers per 1,000 Views: ${formatNumber(calc.result.subsPerThousandViews, 1)}`,
        calc.result.viewsPerSubscriber !== null
          ? `Views per New Subscriber: ${formatNumber(Math.round(calc.result.viewsPerSubscriber), 0)}`
          : '',
        calc.result.viewsNeededForGoal !== null
          ? `Estimated Views for ${formatNumber(Number(goalSubs), 0)} Subscribers: ${formatNumber(calc.result.viewsNeededForGoal, 0)}`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="View-to-Subscriber Conversion Formula"
      formulaExpression="Conversion Rate (%) = (New Subscribers ÷ Views) × 100"
      formulaExplanation="Tracking how many views it takes to earn a single subscriber helps identify which video formats turn casual viewers into returning audience members."
      exampleCalculation={{
        inputs: ['Views = 45,000', 'New Subscribers = 540', 'Goal = 1,000 subscribers'],
        steps: [
          'Conversion Rate = (540 ÷ 45,000) × 100 = 1.20%',
          'Views per Subscriber = 45,000 ÷ 540 = 83.3 views',
          'Views for 1,000 Subs = 83,334 views',
        ],
        outcome: '1.20% conversion · ~83 views per subscriber',
      }}
      howToUse={[
        'Enter views and net gained subscribers for a video or time range.',
        'Add a target subscriber goal (e.g., 1,000 or 10,000).',
        'Review views per subscriber and copy the planning summary.',
      ]}
      faqs={[
        {
          question: 'Should I use net subscribers or total gained?',
          answer:
            'Use gained subscribers when judging how well a specific video converts new viewers, and net subscribers when forecasting total channel milestones.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="vts-views" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Total Views
            </label>
            <input id="vts-views" type="number" min="1" value={views} onChange={(e) => setViews(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#EC4899] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="vts-subs" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              New Subscribers Gained
            </label>
            <input id="vts-subs" type="number" min="0" value={newSubs} onChange={(e) => setNewSubs(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#EC4899] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="vts-goal" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Target Subscriber Milestone
            </label>
            <input id="vts-goal" type="number" min="0" value={goalSubs} onChange={(e) => setGoalSubs(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#EC4899] focus:outline-none" />
          </div>

          {calc.error && (
            <div role="alert" className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-[#FF0033]/12 border border-[#FF1744]/40 text-xs text-rose-700 dark:text-[#FF8A9E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{calc.error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button type="button" onClick={handleReset} className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl btn-neon-red text-sm font-bold">
              <Calculator className="w-4 h-4" />
              <span>Reset Sample</span>
            </button>
            <button type="button" onClick={() => { setViews(''); setNewSubs(''); setGoalSubs(''); }} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-white text-sm font-medium">
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Conversion Estimate</h2>
            {calc.result && <CopyButton text={summary} />}
          </div>
          {calc.result ? (
            <div className="mt-5 space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#EC4899]/18 to-[#A020F0]/12 border border-[#EC4899]/40">
                <p className="text-xs font-semibold text-[#DB2777] dark:text-[#F472B6]">View-to-Subscriber Conversion</p>
                <p className="mt-1 text-4xl font-extrabold font-mono tabular-nums text-[#0F172A] dark:text-white">
                  {calc.result.conversionPercent.toFixed(2)}%
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Subs / 1,000 Views</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {formatNumber(calc.result.subsPerThousandViews, 1)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Views per Subscriber</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {calc.result.viewsPerSubscriber !== null ? formatNumber(Math.round(calc.result.viewsPerSubscriber), 0) : '—'}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Views Needed for Goal</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {calc.result.viewsNeededForGoal !== null ? formatNumber(calc.result.viewsNeededForGoal, 0) : '—'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
              Enter valid view and subscriber counts to estimate conversion.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
