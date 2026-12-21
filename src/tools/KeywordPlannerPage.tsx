import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateKeywordMatrix } from '../utils/studioTools';

export const KeywordPlannerPage: React.FC = () => {
  const tool = getToolById('keyword-planner')!;
  const [seed, setSeed] = useState('youtube seo');
  const [audience, setAudience] = useState('beginners');
  const [year, setYear] = useState('2026');

  const keywords = generateKeywordMatrix(seed, audience, year);
  const plainList = keywords.join('\n');
  const csvList = 'keyword\n' + keywords.map((k) => `"${k.replace(/"/g, '""')}"`).join('\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Long-Tail Modifier Matrix"
      formulaExpression="Seed Topic × Search Intent Modifiers (How-to, Tutorial, Review, Mistakes, Workflow)"
      formulaExplanation="This planner expands your seed topic locally using practical viewer search intents without inventing fake search volume, competition, or ranking difficulty scores."
      exampleCalculation={{
        inputs: ['Seed = youtube seo', 'Audience = beginners', 'Year = 2026'],
        steps: ['Combine with 20+ intent patterns', 'Append audience-specific angles'],
        outcome: '23 structured long-tail video topics & search phrases',
      }}
      howToUse={[
        'Enter your core seed keyword or video topic.',
        'Optionally specify your target audience and year.',
        'Copy individual phrases or export the complete TXT/CSV matrix for YouTube Studio autocomplete research.',
      ]}
      faqs={[
        {
          question: 'Why are there no search volume numbers shown?',
          answer: 'Because real YouTube search volume requires private API telemetry. We avoid fabricating fake scores so you can validate phrases directly with YouTube Search autocomplete.',
        },
      ]}
    >
      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-6">
            <label htmlFor="kp-seed" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Seed Topic</label>
            <input id="kp-seed" type="text" value={seed} onChange={(e) => setSeed(e.target.value)} placeholder="e.g. podcast microphone" className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white focus:border-[#00F5FF] focus:outline-none" />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="kp-aud" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Audience (Optional)</label>
            <input id="kp-aud" type="text" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g. beginners, gamers" className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white focus:border-[#00F5FF] focus:outline-none" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="kp-yr" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Year</label>
            <input id="kp-yr" type="text" value={year} onChange={(e) => setYear(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#00F5FF] focus:outline-none" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/10">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
            <Compass className="w-4 h-4 text-[#00F5FF]" />
            {keywords.length} Long-Tail Keyword Angles
          </p>
          <div className="flex items-center gap-2">
            <CopyButton text={plainList} label="Copy All" />
            <DownloadButton content={csvList} fileName="youtube-keywords.csv" label="Export CSV" mimeType="text/csv;charset=utf-8" />
          </div>
        </div>

        {keywords.length > 0 ? (
          <div className="flex flex-wrap gap-2.5">
            {keywords.map((kw) => (
              <div key={kw} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#050711]/65 border border-slate-200 dark:border-white/12 text-xs font-medium text-[#0F172A] dark:text-[#CBD5E1]">
                <span>{kw}</span>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(kw)}
                  className="text-[10px] font-bold text-[#0284C7] dark:text-[#00F5FF] hover:underline"
                  aria-label={`Copy ${kw}`}
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
            Enter a seed topic above to expand long-tail keyword angles.
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
