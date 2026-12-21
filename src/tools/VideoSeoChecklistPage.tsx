import React, { useEffect, useState } from 'react';
import { CheckSquare, RotateCcw, Square } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';

const STORAGE_KEY = 'rytb-seo-checklist';

const CHECKLIST_GROUPS = [
  {
    group: 'Title & Thumbnail Packaging',
    items: [
      { id: 't1', label: 'Primary keyword appears naturally near the start of the title' },
      { id: 't2', label: 'Title length fits cleanly under ~60 chars for mobile feed preview' },
      { id: 't3', label: 'Custom thumbnail is 1280×720 (16:9) and under 2 MB' },
      { id: 't4', label: 'Key text avoids the bottom-right timestamp overlay zone' },
    ],
  },
  {
    group: 'Description, Chapters & Metadata',
    items: [
      { id: 'm1', label: 'First two lines clearly summarize the video value & topic' },
      { id: 'm2', label: 'Chapters start at 00:00 with at least 3 segments (10s+ each)' },
      { id: 'm3', label: '3–5 relevant hashtags added at the bottom of the description' },
      { id: 'm4', label: 'Video added to the matching thematic playlist' },
    ],
  },
  {
    group: 'Accessibility & Watch Flow',
    items: [
      { id: 'a1', label: 'Verified captions / cleaned SRT subtitles uploaded' },
      { id: 'a2', label: 'End screen points to one closely related next video' },
      { id: 'a3', label: 'Info card placed naturally at a mentioned resource timestamp' },
      { id: 'a4', label: 'Pinned comment drafted with a specific discussion question' },
    ],
  },
];

export const VideoSeoChecklistPage: React.FC = () => {
  const tool = getToolById('video-seo-checklist')!;
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : ['t1', 't3'];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const allItems = CHECKLIST_GROUPS.flatMap((g) => g.items);
  const pct = Math.round((checked.length / allItems.length) * 100);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const summary = CHECKLIST_GROUPS.map(
    (g) =>
      `${g.group}:\n` +
      g.items.map((i) => `${checked.includes(i.id) ? '[x]' : '[ ]'} ${i.label}`).join('\n')
  ).join('\n\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Pre-Publish Readiness Progress"
      formulaExpression="Readiness (%) = (Completed Checks ÷ Total Checks) × 100"
      formulaExplanation="Your progress saves automatically in your browser’s local storage so you can work through packaging, metadata, and accessibility checks right up until you click Publish."
      exampleCalculation={{
        inputs: ['12 standard pre-publish checks across 3 workflow stages'],
        steps: ['Tick off each completed task inside YouTube Studio', 'Reset cleanly for your next upload'],
        outcome: 'Consistent, repeatable publishing quality on every video',
      }}
      howToUse={[
        'Check off items as you complete them inside YouTube Studio.',
        'Copy the checklist summary into team notes or project trackers.',
        'Click Reset Checklist when starting your next upload.',
      ]}
      faqs={[
        {
          question: 'Will my checklist stay saved if I refresh the page?',
          answer: 'Yes. Checked items persist locally in your browser until you reset them.',
        },
      ]}
    >
      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="min-w-[220px] flex-1">
            <div className="flex items-center justify-between mb-1.5 text-sm font-bold text-[#0F172A] dark:text-white">
              <span>Upload Readiness</span>
              <span className="font-mono text-[#FFB703]">{checked.length}/{allItems.length} ({pct}%)</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF0033] via-[#FFB703] to-[#10B981] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CopyButton text={summary} label="Copy Summary" />
            <button
              type="button"
              onClick={() => setChecked([])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#0F172A] dark:text-white hover:border-[#FF1744]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CHECKLIST_GROUPS.map((g) => (
            <div key={g.group} className="p-5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10 space-y-3">
              <h2 className="text-sm font-extrabold text-[#0F172A] dark:text-white">{g.group}</h2>
              <ul className="space-y-2.5">
                {g.items.map((item) => {
                  const isDone = checked.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="w-full text-left flex items-start gap-2.5 text-xs leading-relaxed group"
                      >
                        {isDone ? (
                          <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 dark:text-[#CBD5E1]/60 group-hover:text-[#00C8FF] shrink-0 mt-0.5" />
                        )}
                        <span className={isDone ? 'line-through text-slate-400 dark:text-[#CBD5E1]/50' : 'text-[#0F172A] dark:text-[#CBD5E1]'}>
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
};
