import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateAudienceRetention, formatDurationReadable } from '../utils/studioTools';

export const AvdRetentionCalculatorPage: React.FC = () => {
  const tool = getToolById('avd-retention-calculator')!;
  const [lengthMin, setLengthMin] = useState('10');
  const [lengthSec, setLengthSec] = useState('30');
  const [views, setViews] = useState('18000');
  const [watchMinutes, setWatchMinutes] = useState('84600');

  const totalLenSec = (Number(lengthMin) || 0) * 60 + (Number(lengthSec) || 0);
  const calc = calculateAudienceRetention({
    videoLengthSeconds: totalLenSec,
    totalViews: Number(views),
    totalWatchMinutes: Number(watchMinutes),
  });

  const handleReset = () => {
    setLengthMin('10');
    setLengthSec('30');
    setViews('18000');
    setWatchMinutes('84600');
  };

  const summary = calc.result
    ? [
        'YouTube Audience Retention Report',
        `Video Length: ${formatDurationReadable(totalLenSec)}`,
        `Average View Duration (AVD): ${formatDurationReadable(Math.round(calc.result.avdSeconds))}`,
        `Average Percentage Viewed: ${calc.result.retentionPercent.toFixed(2)}%`,
        `Total Watch Hours: ${formatNumber(calc.result.totalWatchHours, 1)} hrs`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Average View Duration & Retention Formula"
      formulaExpression="AVD = Total Watch Seconds ÷ Views · Retention (%) = (AVD ÷ Video Length) × 100"
      formulaExplanation="Watch time converted into seconds divided by views yields Average View Duration (AVD). Dividing AVD by total video length shows what percentage of your video the average viewer watches (note: rewatches can push Shorts above 100%)."
      exampleCalculation={{
        inputs: ['Video Length = 10m 30s (630s)', 'Views = 18,000', 'Total Watch Time = 84,600 min'],
        steps: ['AVD = (84,600 × 60) ÷ 18,000 = 282s (4m 42s)', 'Retention = (282 ÷ 630) × 100 = 44.76%'],
        outcome: '4m 42s AVD · 44.76% average percentage viewed',
      }}
      howToUse={[
        'Enter your video’s runtime (minutes and seconds).',
        'Paste total views and total watch minutes from YouTube Studio.',
        'Inspect AVD, average percentage viewed, and watch-hour contribution.',
      ]}
      faqs={[
        {
          question: 'Can retention exceed 100%?',
          answer:
            'Yes — especially on short videos or looping Shorts where viewers rewatch segments or replay the entire clip.',
        },
        {
          question: 'Why does longer runtime often lower retention percentage?',
          answer:
            'Longer videos naturally lose more viewers gradually over time even if they generate higher absolute watch minutes per view.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="avd-min" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                Length (Min)
              </label>
              <input id="avd-min" type="number" min="0" value={lengthMin} onChange={(e) => setLengthMin(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="avd-sec" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                Length (Sec)
              </label>
              <input id="avd-sec" type="number" min="0" max="59" value={lengthSec} onChange={(e) => setLengthSec(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="avd-views" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Total Views
            </label>
            <input id="avd-views" type="number" min="1" value={views} onChange={(e) => setViews(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none" />
          </div>

          <div>
            <label htmlFor="avd-wm" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Total Watch Minutes
            </label>
            <input id="avd-wm" type="number" min="0" value={watchMinutes} onChange={(e) => setWatchMinutes(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00C8FF] focus:outline-none" />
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
            <button type="button" onClick={() => { setLengthMin(''); setLengthSec(''); setViews(''); setWatchMinutes(''); }} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-white text-sm font-medium">
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Retention Breakdown</h2>
            {calc.result && <CopyButton text={summary} />}
          </div>
          {calc.result ? (
            <div className="mt-5 space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#00F5FF]/15 to-[#00C8FF]/8 border border-[#00F5FF]/40">
                <p className="text-xs font-semibold text-[#0284C7] dark:text-[#00F5FF]">Average Percentage Viewed</p>
                <p className="mt-1 text-4xl font-extrabold font-mono tabular-nums text-[#0F172A] dark:text-white">
                  {calc.result.retentionPercent.toFixed(2)}%
                </p>
                <div className="mt-3 h-2.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#00C8FF] via-[#00F5FF] to-[#A020F0]"
                    style={{ width: `${Math.min(100, calc.result.clampedRetention)}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Average View Duration</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {formatDurationReadable(Math.round(calc.result.avdSeconds))}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Total Watch Hours</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                    {formatNumber(calc.result.totalWatchHours, 1)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Unwatched Share</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                    {calc.result.dropOffPercent.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
              Enter valid video duration, views, and watch minutes.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
