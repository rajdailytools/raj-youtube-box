import React, { useState } from 'react';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateCtr } from '../utils/studioTools';

const DEFAULTS = { impressions: '120000', clicks: '6720', targetCtr: '6.5', targetClicks: '10000' };

export const CtrCalculatorPage: React.FC = () => {
  const tool = getToolById('ctr-calculator')!;
  const [impressions, setImpressions] = useState(DEFAULTS.impressions);
  const [clicks, setClicks] = useState(DEFAULTS.clicks);
  const [targetCtr, setTargetCtr] = useState(DEFAULTS.targetCtr);
  const [targetClicks, setTargetClicks] = useState(DEFAULTS.targetClicks);

  const calc = calculateCtr({
    impressions: Number(impressions),
    clicks: Number(clicks),
    targetCtrPercent: Number(targetCtr),
    targetClicks: Number(targetClicks),
  });

  const handleReset = () => {
    setImpressions(DEFAULTS.impressions);
    setClicks(DEFAULTS.clicks);
    setTargetCtr(DEFAULTS.targetCtr);
    setTargetClicks(DEFAULTS.targetClicks);
  };

  const summary = calc.result
    ? [
        'YouTube Impressions CTR Report',
        `Impressions: ${formatNumber(Number(impressions), 0)}`,
        `Clicks: ${formatNumber(Number(clicks), 0)}`,
        `CTR: ${calc.result.ctrPercent.toFixed(2)}%`,
        `Clicks per 1,000 Impressions: ${formatNumber(calc.result.clicksPerThousand, 1)}`,
        calc.result.requiredImpressions !== null
          ? `Impressions Needed for ${formatNumber(Number(targetClicks), 0)} Clicks at ${targetCtr}% CTR: ${formatNumber(calc.result.requiredImpressions, 0)}`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Impressions Click-Through Rate Formula"
      formulaExpression="CTR (%) = (Clicks ÷ Impressions) × 100"
      formulaExplanation="YouTube Studio counts an impression when a video thumbnail is shown on screen for more than 1 second with at least 50% visible. CTR measures the percentage of those impressions that turned into clicks."
      exampleCalculation={{
        inputs: ['Impressions = 120,000', 'Clicks = 6,720'],
        steps: [
          'CTR = (6,720 ÷ 120,000) × 100 = 5.60%',
          'Clicks per 1,000 impressions = 56.0',
        ],
        outcome: '5.60% CTR (56 clicks per 1,000 impressions)',
      }}
      howToUse={[
        'Enter your video impressions and click count from YouTube Studio Reach analytics.',
        'Optionally enter a target CTR (%) and target clicks to plan required reach.',
        'Copy the breakdown for thumbnail/title A/B test logs.',
      ]}
      faqs={[
        {
          question: 'Why does CTR naturally drop as a video gets more impressions?',
          answer:
            'Initial impressions go to core subscribers who already trust your channel. As YouTube tests the video on broader audiences, CTR naturally averages out lower even while total views climb.',
        },
        {
          question: 'Is there one universal good CTR for YouTube?',
          answer:
            'No. Benchmarks vary widely by traffic source (Search vs. Browse vs. Suggested), niche, and channel size. Always compare videos against your own channel baseline.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ctr-imp" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                Impressions
              </label>
              <input
                id="ctr-imp"
                type="number"
                min="1"
                value={impressions}
                onChange={(e) => setImpressions(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ctr-clicks" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                Clicks
              </label>
              <input
                id="ctr-clicks"
                type="number"
                min="0"
                value={clicks}
                onChange={(e) => setClicks(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-white/10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#00F5FF] mb-3">
              Reverse Target Planner (Optional)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ctr-t-rate" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">
                  Target CTR (%)
                </label>
                <input
                  id="ctr-t-rate"
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={targetCtr}
                  onChange={(e) => setTargetCtr(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ctr-t-clicks" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">
                  Target Clicks
                </label>
                <input
                  id="ctr-t-clicks"
                  type="number"
                  min="0"
                  value={targetClicks}
                  onChange={(e) => setTargetClicks(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none"
                />
              </div>
            </div>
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
            <button type="button" onClick={() => { setImpressions(''); setClicks(''); setTargetCtr(''); setTargetClicks(''); }} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-white text-sm font-medium">
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Click-Through Rate Result</h2>
            {calc.result && <CopyButton text={summary} />}
          </div>

          {calc.result ? (
            <div className="mt-5 space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#00C8FF]/18 to-[#00F5FF]/8 border border-[#00C8FF]/45">
                <p className="text-xs font-semibold text-[#0284C7] dark:text-[#00F5FF]">Calculated Impressions CTR</p>
                <p className="mt-1 text-4xl font-extrabold font-mono tabular-nums text-[#0F172A] dark:text-white">
                  {calc.result.ctrPercent.toFixed(2)}%
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Clicks / 1,000 Imp.</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                    {formatNumber(calc.result.clicksPerThousand, 1)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Non-Click Impressions</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                    {formatNumber(calc.result.nonClickImpressions, 0)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Impressions for Goal</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                    {calc.result.requiredImpressions !== null
                      ? formatNumber(calc.result.requiredImpressions, 0)
                      : '—'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10 text-xs text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" />
                <p>Pair CTR checks with average view duration (AVD) — a clickable thumbnail works best when the opening 30 seconds deliver on its promise.</p>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
              Enter valid impressions and click counts to calculate CTR.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
