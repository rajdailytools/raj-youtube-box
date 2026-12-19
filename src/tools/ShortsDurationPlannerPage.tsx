import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { calculateShortsPlan } from '../utils/generators';

export const ShortsDurationPlannerPage: React.FC = () => {
  const tool = getToolById('shorts-planner')!;
  const [targetSeconds, setTargetSeconds] = useState('60');
  const [wpm, setWpm] = useState('150');
  const [hookSeconds, setHookSeconds] = useState('4');
  const [ctaSeconds, setCtaSeconds] = useState('5');

  const plan = useMemo(
    () =>
      calculateShortsPlan({
        targetSeconds: Number(targetSeconds),
        wordsPerMinute: Number(wpm),
        hookSeconds: Number(hookSeconds),
        ctaSeconds: Number(ctaSeconds),
      }),
    [targetSeconds, wpm, hookSeconds, ctaSeconds]
  );

  const handleReset = () => {
    setTargetSeconds('60');
    setWpm('150');
    setHookSeconds('4');
    setCtaSeconds('5');
  };

  const exportText = plan.result
    ? [
        `YouTube Shorts Pacing Plan (${plan.result.targetSeconds}s @ ${wpm} WPM)`,
        `Total Estimated Script Length: ~${plan.result.totalWords} words`,
        '',
        ...plan.result.beats.map(
          (b) => `${b.phase}: ${b.start}s–${b.end}s (${b.duration}s) · ~${b.words} words`
        ),
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Script Word Count Formula"
      formulaExpression="Estimated Words = Target Seconds × (Words Per Minute ÷ 60)"
      formulaExplanation="Most natural spoken commentary sits between 130 and 165 words per minute. Breaking a Short into an opening Hook, a focused Body, and a crisp Ending/Loop prevents rushed delivery or bloated intros."
      exampleCalculation={{
        inputs: ['Duration = 60s', 'Speaking Pace = 150 WPM', 'Hook = 4s', 'CTA / Ending = 5s'],
        steps: [
          'Total Words = 60 × (150 ÷ 60) = 150 words',
          'Hook (4s) ≈ 10 words · Body (51s) ≈ 128 words · CTA (5s) ≈ 13 words',
        ],
        outcome: '~150 spoken words paced cleanly across 3 beats',
      }}
      howToUse={[
        'Choose a quick length preset (15s, 30s, 60s, or 180s) or enter any custom duration up to 180 seconds.',
        'Adjust your speaking pace (130 WPM calm tutorial, 150 WPM conversational, 175+ WPM fast recap).',
        'Set how many seconds you want for the opening hook and ending call-to-action or loop.',
        'Copy or download the beat sheet to guide your scriptwriting.',
      ]}
      faqs={[
        {
          question: 'How long can YouTube Shorts be?',
          answer:
            'YouTube supports Shorts up to 3 minutes (180 seconds) for vertical or square videos, though 15–60 seconds remains popular for concise hooks and quick tips.',
        },
        {
          question: 'What is a comfortable words-per-minute pace for vertical video?',
          answer:
            'Around 140–160 words per minute feels energetic yet clear on mobile speakers. Educational tutorials with screen visuals often perform better around 125–140 WPM.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">Duration Presets</p>
            <div className="grid grid-cols-4 gap-2">
              {['15', '30', '60', '180'].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    setTargetSeconds(sec);
                    setHookSeconds(sec === '15' ? '2' : '4');
                    setCtaSeconds(sec === '15' ? '2' : '5');
                  }}
                  className={`py-2 rounded-xl text-xs font-mono font-bold border transition-colors ${
                    targetSeconds === sec
                      ? 'bg-[#FF0033] border-[#FF0033] text-white'
                      : 'border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="sp-dur" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Length (seconds)
              </label>
              <input
                id="sp-dur"
                type="number"
                min={5}
                max={180}
                value={targetSeconds}
                onChange={(e) => setTargetSeconds(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="sp-wpm" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Pace (WPM)
              </label>
              <input
                id="sp-wpm"
                type="number"
                min={80}
                max={260}
                value={wpm}
                onChange={(e) => setWpm(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="sp-hook" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Hook (sec)
              </label>
              <input
                id="sp-hook"
                type="number"
                min={0}
                value={hookSeconds}
                onChange={(e) => setHookSeconds(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="sp-cta" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                CTA / Loop (sec)
              </label>
              <input
                id="sp-cta"
                type="number"
                min={0}
                value={ctaSeconds}
                onChange={(e) => setCtaSeconds(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">Script Beat Sheet</h2>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={exportText} label="Copy Plan" />
              <DownloadButton content={exportText} fileName="youtube-shorts-plan.txt" />
            </div>
          </div>

          {plan.error ? (
            <p className="text-sm text-[#B91C1C] dark:text-[#FF4D6A] font-medium">{plan.error}</p>
          ) : plan.result ? (
            <>
              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Estimated Spoken Script</p>
                  <p className="text-3xl font-extrabold font-mono text-[#FF0033] tabular-nums">
                    ~{plan.result.totalWords} words
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                  <p>{plan.result.targetSeconds}s total</p>
                  <p>{wpm} WPM</p>
                </div>
              </div>

              <div className="h-3 rounded-full overflow-hidden flex bg-[#E5E7EB] dark:bg-[#262626]">
                <div
                  className="bg-[#FF0033]"
                  style={{ width: `${(plan.result.hookSeconds / plan.result.targetSeconds) * 100}%` }}
                />
                <div
                  className="bg-[#171717] dark:bg-[#9CA3AF]"
                  style={{ width: `${(plan.result.bodySeconds / plan.result.targetSeconds) * 100}%` }}
                />
                <div
                  className="bg-[#B91C1C]"
                  style={{ width: `${(plan.result.ctaSeconds / plan.result.targetSeconds) * 100}%` }}
                />
              </div>

              <ul className="space-y-2.5">
                {plan.result.beats.map((b) => (
                  <li
                    key={b.phase}
                    className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">{b.phase}</p>
                      <p className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] tabular-nums mt-0.5">
                        {b.start}s – {b.end}s ({b.duration}s)
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#FF0033] tabular-nums">
                      ~{b.words} words
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </ToolPageLayout>
  );
};
