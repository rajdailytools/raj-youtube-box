import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { validateAndFormatChapters, type ChapterItem } from '../utils/generators';

const DEFAULT_CHAPTERS: ChapterItem[] = [
  { id: '1', time: '00:00', label: 'Introduction & Overview' },
  { id: '2', time: '01:15', label: 'Equipment & Setup' },
  { id: '3', time: '04:30', label: 'Main Step-by-Step Walkthrough' },
  { id: '4', time: '09:40', label: 'Common Mistakes to Avoid' },
  { id: '5', time: '12:10', label: 'Final Recap & Next Steps' },
];

export const ChapterGeneratorPage: React.FC = () => {
  const tool = getToolById('chapter-generator')!;
  const [chapters, setChapters] = useState<ChapterItem[]>(DEFAULT_CHAPTERS);

  const validation = useMemo(() => validateAndFormatChapters(chapters), [chapters]);

  const updateRow = (id: string, field: 'time' | 'label', value: string) => {
    setChapters((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const addRow = () => {
    setChapters((prev) => [
      ...prev,
      { id: String(Date.now()), time: '', label: '' },
    ]);
  };

  const removeRow = (id: string) => {
    setChapters((prev) => prev.filter((row) => row.id !== id));
  };

  const handleReset = () => setChapters(DEFAULT_CHAPTERS);

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Chapter Validation Rules"
      formulaExpression="Start = 00:00  ·  Minimum Chapters = 3  ·  Minimum Gap = 10 seconds  ·  Order = Ascending"
      formulaExplanation="YouTube automatically enables clickable video chapters inside the progress bar when your description contains at least three valid timestamps in ascending order, beginning with 00:00, with every chapter lasting at least 10 seconds."
      exampleCalculation={{
        inputs: ['00:00 Intro', '01:15 Setup', '04:30 Walkthrough'],
        steps: [
          'Parse MM:SS or HH:MM:SS timestamps into total seconds.',
          'Sort all valid entries ascending by timestamp.',
          'Verify 00:00 start, ≥ 3 rows, and ≥ 10-second spacing between consecutive chapters.',
        ],
        outcome: 'Validated, sorted timestamp block ready for YouTube Studio',
      }}
      howToUse={[
        'Enter timestamps in MM:SS (e.g., 04:30) or HH:MM:SS (e.g., 1:05:20) format along with each chapter title.',
        'Add or remove chapter rows as needed—the output automatically sorts them in ascending order.',
        'Review the validation checklist to make sure YouTube will recognize your chapters.',
        'Copy the formatted list or download it as a .txt file and paste it into your video description.',
      ]}
      faqs={[
        {
          question: 'Why aren’t my YouTube chapters showing up on my video?',
          answer:
            'The most common causes are: missing 00:00 on the first line, fewer than 3 chapters, a chapter shorter than 10 seconds, or an invalid timestamp format.',
        },
        {
          question: 'Does this tool support videos longer than one hour?',
          answer:
            'Yes. Enter times using HH:MM:SS format (such as 1:12:45) and the sorter handles mixed MM:SS and HH:MM:SS rows seamlessly.',
        },
        {
          question: 'Will my chapters appear in the output if they are entered out of order?',
          answer:
            'Yes. The generator automatically sorts your validated timestamps in ascending chronological order before copying.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
              Chapter Rows ({chapters.length})
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Chapter</span>
              </button>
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

          <div className="space-y-2.5">
            {chapters.map((row, idx) => (
              <div key={row.id} className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={row.time}
                  onChange={(e) => updateRow(row.id, 'time', e.target.value)}
                  placeholder="00:00"
                  aria-label={`Chapter ${idx + 1} timestamp`}
                  className="w-24 sm:w-28 shrink-0 px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
                />
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) => updateRow(row.id, 'label', e.target.value)}
                  placeholder="Chapter title..."
                  aria-label={`Chapter ${idx + 1} title`}
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={chapters.length <= 1}
                  aria-label={`Remove chapter ${idx + 1}`}
                  className="p-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-[#6B7280] hover:text-[#B91C1C] hover:border-[#B91C1C]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">Sorted Output</h2>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={validation.sortedOutput} label="Copy" />
              <DownloadButton content={validation.sortedOutput} fileName="youtube-chapters.txt" />
            </div>
          </div>

          {validation.valid ? (
            <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-3.5 text-xs text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <p>Passes YouTube chapter checks ({validation.parsedCount} chapters, starts at 00:00, ≥10s apart).</p>
            </div>
          ) : (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-3.5 space-y-1 text-xs text-amber-900 dark:text-amber-300">
              {validation.warnings.map((w) => (
                <div key={w} className="flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{w}</span>
                </div>
              ))}
            </div>
          )}

          <pre className="w-full min-h-[200px] whitespace-pre-wrap rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 font-mono text-sm text-[#171717] dark:text-[#F5F5F5] leading-relaxed">
            {validation.sortedOutput || 'Add valid timestamps and titles to preview output.'}
          </pre>
        </div>
      </div>
    </ToolPageLayout>
  );
};
