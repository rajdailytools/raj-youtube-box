import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { validateAndFormatSrt } from '../utils/studioTools';

const SAMPLE_SRT = `1
00:00:00,000 --> 00:00:04,500
Welcome back to the channel! Today we are breaking down YouTube SEO.

2
00:00:04,500 --> 00:00:09,200
First, start with a clear title and a clean thumbnail layout.

3
00:00:09,200 --> 00:00:14,000
Next, add chapters and verified SRT captions for accessibility.`;

export const SrtValidatorPage: React.FC = () => {
  const tool = getToolById('srt-validator')!;
  const [raw, setRaw] = useState(SAMPLE_SRT);
  const [viewMode, setViewMode] = useState<'srt' | 'text'>('srt');

  const result = validateAndFormatSrt(raw);
  const output = viewMode === 'srt' ? result.cleanedSrt : result.plainText;

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Standard SubRip (.SRT) Format Rules"
      formulaExpression="Index Number → HH:MM:SS,mmm --> HH:MM:SS,mmm → Caption Text"
      formulaExplanation="Valid SRT files require sequential numbering, comma-separated millisecond timestamps, end times strictly greater than start times, and non-overlapping cue windows so YouTube Studio imports captions without errors."
      exampleCalculation={{
        inputs: ['Cue 1: 00:00:00,000 --> 00:00:04,500', 'Cue 2: 00:00:04,500 --> 00:00:09,200'],
        steps: ['Normalize decimal periods to commas', 'Verify chronological order & overlaps', 'Renumber cues 1..N'],
        outcome: 'Clean, YouTube-ready .SRT file or plain transcript',
      }}
      howToUse={[
        'Paste raw SRT subtitle text into the input editor.',
        'Review instant validation badges and any detected timestamp warnings.',
        'Switch between Cleaned SRT and Plain Transcript, then copy or download.',
      ]}
      faqs={[
        {
          question: 'Does this upload my subtitle file anywhere?',
          answer: 'No. Validation, renumbering, and transcript extraction run strictly in your browser.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Paste SRT Input</h2>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setRaw(SAMPLE_SRT)} className="text-xs font-semibold text-[#0284C7] dark:text-[#00F5FF] hover:underline">
                Sample
              </button>
              <button type="button" onClick={() => setRaw('')} className="inline-flex items-center gap-1 text-xs text-[#475569] dark:text-[#CBD5E1] hover:text-[#FF1744]">
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            </div>
          </div>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={12}
            placeholder="1&#10;00:00:00,000 --> 00:00:03,500&#10;Hello everyone..."
            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-xs text-[#0F172A] dark:text-white focus:border-[#A020F0] focus:outline-none leading-relaxed"
          />

          <div className={`p-3.5 rounded-xl border text-xs ${result.valid ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-700 dark:text-emerald-300' : 'bg-amber-500/12 border-amber-500/40 text-amber-800 dark:text-amber-300'}`}>
            <div className="flex items-center gap-2 font-bold">
              {result.valid ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              <span>
                {result.valid
                  ? `Valid SRT · ${result.cues.length} subtitle cues checked`
                  : `${result.warnings.length} issue(s) found · ${result.cues.length} valid cue(s)`}
              </span>
            </div>
            {result.warnings.length > 0 && (
              <ul className="mt-2 space-y-1 pl-5 list-disc">
                {result.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/15 p-0.5 bg-slate-100 dark:bg-[#050711]/60">
              <button
                type="button"
                onClick={() => setViewMode('srt')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${viewMode === 'srt' ? 'bg-[#A020F0] text-white' : 'text-[#475569] dark:text-[#CBD5E1]'}`}
              >
                Cleaned SRT
              </button>
              <button
                type="button"
                onClick={() => setViewMode('text')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${viewMode === 'text' ? 'bg-[#A020F0] text-white' : 'text-[#475569] dark:text-[#CBD5E1]'}`}
              >
                Plain Transcript
              </button>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton text={output} />
              <DownloadButton
                content={output}
                fileName={viewMode === 'srt' ? 'cleaned-subtitles.srt' : 'transcript.txt'}
                label={viewMode === 'srt' ? 'Download .srt' : 'Download .txt'}
              />
            </div>
          </div>

          <textarea
            readOnly
            value={output}
            rows={14}
            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-xs text-[#0F172A] dark:text-white leading-relaxed"
          />
        </div>
      </div>
    </ToolPageLayout>
  );
};
