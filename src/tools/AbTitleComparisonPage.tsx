import React, { useMemo, useState } from 'react';
import { Check, Info, Minus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { analyzeTitleStructure } from '../utils/generators';

const DEFAULT_TITLES = [
  'How to Edit YouTube Videos Faster (Complete Beginner Guide)',
  '7 Editing Mistakes Slowing Down Your Channel',
  'I Tested a New Editing Workflow for 30 Days — Worth It?',
];

export const AbTitleComparisonPage: React.FC = () => {
  const tool = getToolById('ab-title-comparison')!;
  const [drafts, setDrafts] = useState<string[]>(DEFAULT_TITLES);

  const metrics = useMemo(() => drafts.map((text) => analyzeTitleStructure(text)), [drafts]);

  const updateDraft = (idx: number, val: string) => {
    setDrafts((prev) => prev.map((t, i) => (i === idx ? val : t)));
  };

  const addDraft = () => {
    if (drafts.length < 4) setDrafts((prev) => [...prev, '']);
  };

  const removeDraft = (idx: number) => {
    if (drafts.length > 2) setDrafts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleReset = () => setDrafts(DEFAULT_TITLES);

  const summaryText = metrics
    .map(
      (m, i) =>
        `Option ${String.fromCharCode(65 + i)}: ${m.text || '(empty)'} | ${m.charCount} chars | ${m.wordCount} words | Desktop ≤60: ${m.fitsDesktop ? 'Yes' : 'No'} | Mobile ≤48: ${m.fitsMobile ? 'Yes' : 'No'}`
    )
    .join('\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Structural Comparison Checklist (No Fake CTR Scores)"
      formulaExpression="Desktop Truncation Guide: ~60 chars  ·  Mobile Truncation Guide: ~48 chars  ·  Max Allowed: 100 chars"
      formulaExplanation="Real click-through rate (CTR) depends on your audience, thumbnail pairing, topic demand, and live YouTube Studio A/B Test & Compare results. This tool objectively compares length, word count, mobile cutoff previews, and structural traits—never invented prediction scores."
      exampleCalculation={{
        inputs: ['Up to 4 title drafts entered side by side'],
        steps: [
          'Count exact characters and words for each title option.',
          'Simulate approximate desktop (60-char) and mobile (48-char) truncation points.',
          'Flag observable elements: contains numbers, question mark, or brackets/parentheses.',
        ],
        outcome: 'Objective side-by-side readability comparison before testing in YouTube Studio',
      }}
      howToUse={[
        'Enter 2 to 4 title options you are considering for an upcoming video.',
        'Check the simulated mobile and desktop truncation previews to confirm your core hook stays visible.',
        'Compare structural elements such as numbers, questions, or clarifying brackets.',
        'Use YouTube Studio’s built-in Test & Compare feature after publishing to measure real viewer response.',
      ]}
      faqs={[
        {
          question: 'Why does this tool not give a predicted CTR score out of 100?',
          answer:
            'No offline tool can accurately predict real YouTube click-through rate without testing against your actual subscribers and thumbnails. We provide honest, verifiable metrics instead of arbitrary scores.',
        },
        {
          question: 'Why check mobile cutoff around 48 characters?',
          answer:
            'On smaller smartphone screens, YouTube feeds frequently truncate longer titles earlier than desktop browsers. Ensuring your core promise fits in the first ~48 characters keeps mobile viewers informed.',
        },
        {
          question: 'How many titles can I compare at once?',
          answer:
            'You can compare between 2 and 4 drafts side by side and copy the summary table text for your team or production notes.',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
              Title Drafts ({drafts.length} of 4)
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {drafts.length < 4 && (
                <button
                  type="button"
                  onClick={addDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Variant</span>
                </button>
              )}
              <CopyButton text={summaryText} label="Copy Report" />
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] text-xs font-semibold hover:border-[#FF0033]/50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {drafts.map((draft, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#F5F5F5] dark:bg-[#262626] text-xs font-mono font-bold text-[#171717] dark:text-[#F5F5F5] flex items-center justify-center shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <input
                  type="text"
                  maxLength={120}
                  value={draft}
                  onChange={(e) => updateDraft(idx, e.target.value)}
                  placeholder={`Enter title option ${String.fromCharCode(65 + idx)}...`}
                  aria-label={`Title option ${String.fromCharCode(65 + idx)}`}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
                />
                <span className="text-xs font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF] w-14 text-right shrink-0">
                  {draft.trim().length} ch
                </span>
                {drafts.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeDraft(idx)}
                    aria-label={`Remove option ${String.fromCharCode(65 + idx)}`}
                    className="p-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-[#6B7280] hover:text-[#B91C1C] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] pt-2 border-t border-[#E5E7EB] dark:border-[#262626]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>No fabricated CTR scores are displayed. Use these objective checks alongside live YouTube Studio A/B testing.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#FF0033] dark:text-[#FF4D6A]">
                  Option {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-xs font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                  {m.charCount} chars · {m.wordCount} words
                </span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-3">
                  <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                    Desktop Feed Preview (~60 chars)
                  </p>
                  <p className="font-semibold text-[#171717] dark:text-[#F5F5F5] leading-snug">
                    {m.truncatedDesktop || '—'}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-3">
                  <p className="text-[11px] font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                    Mobile Feed Preview (~48 chars)
                  </p>
                  <p className="font-semibold text-[#171717] dark:text-[#F5F5F5] leading-snug">
                    {m.truncatedMobile || '—'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { label: 'Fits Desktop ≤60', ok: m.fitsDesktop },
                  { label: 'Fits Mobile ≤48', ok: m.fitsMobile },
                  { label: 'Includes Number', ok: m.hasNumber },
                  { label: 'Question / Brackets', ok: m.hasQuestion || m.hasBrackets },
                ].map((check) => (
                  <div
                    key={check.label}
                    className={`flex items-center gap-1.5 ${
                      check.ok ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {check.ok ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Minus className="w-3.5 h-3.5 shrink-0" />}
                    <span>{check.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
};
