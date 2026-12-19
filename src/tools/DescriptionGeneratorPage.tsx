import React, { useMemo, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateYouTubeDescription } from '../utils/generators';

const DEFAULT_TITLE = 'How to Edit Faster in DaVinci Resolve (Beginner Workflow)';
const DEFAULT_SUMMARY =
  'In this step-by-step tutorial, learn a clean editing workflow that cuts timeline time without sacrificing audio or visual quality.';
const DEFAULT_POINTS = 'Project setup & proxy settings\nKeyboard shortcuts for faster cuts\nSimple audio cleanup and export presets';
const DEFAULT_TIMESTAMPS = '00:00 Intro\n01:25 Project Setup\n04:10 Editing Shortcuts\n08:45 Export Settings';
const DEFAULT_CTA = 'If this helped your workflow, subscribe for more practical creator tools and video production checklists.';
const DEFAULT_LINKS = 'Website: https://rajyoutubebox.online';
const DEFAULT_HASHTAGS = '#VideoEditing #DaVinciResolve #YouTubeTips';

export const DescriptionGeneratorPage: React.FC = () => {
  const tool = getToolById('description-generator')!;
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [summary, setSummary] = useState(DEFAULT_SUMMARY);
  const [keyPointsText, setKeyPointsText] = useState(DEFAULT_POINTS);
  const [timestamps, setTimestamps] = useState(DEFAULT_TIMESTAMPS);
  const [cta, setCta] = useState(DEFAULT_CTA);
  const [links, setLinks] = useState(DEFAULT_LINKS);
  const [hashtags, setHashtags] = useState(DEFAULT_HASHTAGS);
  const [includeDisclaimer, setIncludeDisclaimer] = useState(true);

  const output = useMemo(
    () =>
      generateYouTubeDescription({
        title,
        summary,
        keyPoints: keyPointsText.split('\n'),
        timestamps,
        cta,
        links,
        hashtags,
        includeDisclaimer,
      }),
    [title, summary, keyPointsText, timestamps, cta, links, hashtags, includeDisclaimer]
  );

  const charCount = output.length;
  const maxChars = 5000;
  const isOverLimit = charCount > maxChars;

  const handleReset = () => {
    setTitle(DEFAULT_TITLE);
    setSummary(DEFAULT_SUMMARY);
    setKeyPointsText(DEFAULT_POINTS);
    setTimestamps(DEFAULT_TIMESTAMPS);
    setCta(DEFAULT_CTA);
    setLinks(DEFAULT_LINKS);
    setHashtags(DEFAULT_HASHTAGS);
    setIncludeDisclaimer(true);
  };

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Description Limits & Layout"
      formulaExpression="Maximum Length: 5,000 characters  ·  Above-the-Fold Preview: ~125–150 characters  ·  Hashtags: ≤ 15"
      formulaExplanation="YouTube displays only the first ~2 lines of a video description before the 'Show more' toggle. Placing your concise summary and primary topic keyword in the opening paragraph improves readability, while bullet points, timestamps, links, and disclaimers organize the rest clearly."
      exampleCalculation={{
        inputs: ['Title + 2-sentence summary', '3 key takeaway lines', '4 timestamp rows + links + 3 hashtags'],
        steps: [
          'Assemble non-empty sections separated by double line breaks.',
          'Normalize hashtags (auto-prefix # and cap at 15 tags per YouTube best practice).',
          'Check total character count against YouTube’s 5,000-character limit.',
        ],
        outcome: 'Clean, paste-ready YouTube description block',
      }}
      howToUse={[
        'Enter your video title and a concise opening summary (include your main topic naturally).',
        'Add one takeaway per line under Key Points and optionally paste video timestamps.',
        'Include your call-to-action, useful links, and up to 15 hashtags.',
        'Copy the formatted description directly into YouTube Studio or download it as a .txt backup.',
      ]}
      faqs={[
        {
          question: 'How many characters does YouTube allow in a description?',
          answer:
            'YouTube video descriptions support up to 5,000 characters. This tool tracks your live count and alerts you if the formatted block exceeds that limit.',
        },
        {
          question: 'How many hashtags should I include in the description?',
          answer:
            'YouTube shows up to 3 hashtags above the video title and recommends avoiding over-tagging. Keeping hashtags focused (3–5 relevant tags, always under 15) keeps descriptions clean.',
        },
        {
          question: 'Are timestamps turned into clickable chapters automatically?',
          answer:
            'Yes, as long as the list starts with 00:00, includes at least 3 timestamps in ascending order, and each chapter lasts at least 10 seconds.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
          <div>
            <label htmlFor="dg-title" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
              Video Title / Opening Line
            </label>
            <input
              id="dg-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="dg-summary" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
              Short Summary (Above the Fold)
            </label>
            <textarea
              id="dg-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="dg-points" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
              Key Takeaways (one per line)
            </label>
            <textarea
              id="dg-points"
              rows={3}
              value={keyPointsText}
              onChange={(e) => setKeyPointsText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="dg-timestamps" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
              Timestamps (optional)
            </label>
            <textarea
              id="dg-timestamps"
              rows={3}
              value={timestamps}
              onChange={(e) => setTimestamps(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-xs focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="dg-cta" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
              Call to Action
            </label>
            <input
              id="dg-cta"
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dg-links" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
                Useful Links
              </label>
              <input
                id="dg-links"
                type="text"
                value={links}
                onChange={(e) => setLinks(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="dg-hashtags" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1">
                Hashtags (space or comma)
              </label>
              <input
                id="dg-hashtags"
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="inline-flex items-center gap-2 text-sm text-[#171717] dark:text-[#F5F5F5] cursor-pointer">
              <input
                type="checkbox"
                checked={includeDisclaimer}
                onChange={(e) => setIncludeDisclaimer(e.target.checked)}
                className="w-4 h-4 accent-[#FF0033] rounded"
              />
              <span>Include educational disclaimer</span>
            </label>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">Formatted Description</h2>
              <p
                className={`text-xs font-mono tabular-nums mt-0.5 ${
                  isOverLimit ? 'text-[#B91C1C] dark:text-[#FF4D6A] font-semibold' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                }`}
              >
                {charCount} / {maxChars} characters{isOverLimit ? ' (exceeds limit)' : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={output} label="Copy Description" />
              <DownloadButton content={output} fileName="youtube-description.txt" />
            </div>
          </div>

          <pre className="w-full min-h-[340px] whitespace-pre-wrap break-words rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 text-sm text-[#171717] dark:text-[#F5F5F5] font-sans leading-relaxed overflow-auto">
            {output || 'Start typing on the left to build your structured description.'}
          </pre>

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>
              First 150 characters appear before the fold in YouTube search results—verify your main keyword sits cleanly inside the summary.
            </p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
