import React, { useMemo, useState } from 'react';
import { Info, Plus, RotateCcw, X } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateYouTubeTags } from '../utils/generators';

const DEFAULT_TOPIC = 'youtube video editing';
const DEFAULT_MODIFIERS = 'beginner, mobile, free software';

export const TagGeneratorPage: React.FC = () => {
  const tool = getToolById('tag-generator')!;
  const [topic, setTopic] = useState(DEFAULT_TOPIC);
  const [modifiers, setModifiers] = useState(DEFAULT_MODIFIERS);
  const [removedTags, setRemovedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [addedTags, setAddedTags] = useState<string[]>([]);

  const generatedTags = useMemo(() => {
    const extra = modifiers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const list = [...generateYouTubeTags(topic, extra), ...addedTags];
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const tag of list) {
      const clean = tag.trim().toLowerCase();
      if (clean && !seen.has(clean) && !removedTags.includes(clean)) {
        seen.add(clean);
        unique.push(clean);
      }
    }
    return unique;
  }, [topic, modifiers, addedTags, removedTags]);

  const csvOutput = generatedTags.join(', ');
  const charCount = csvOutput.length;
  const maxLimit = 500;

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customTag.trim().toLowerCase();
    if (!clean) return;
    setRemovedTags((prev) => prev.filter((t) => t !== clean));
    setAddedTags((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    setCustomTag('');
  };

  const handleRemoveTag = (tag: string) => {
    setRemovedTags((prev) => [...prev, tag]);
  };

  const handleReset = () => {
    setTopic(DEFAULT_TOPIC);
    setModifiers(DEFAULT_MODIFIERS);
    setRemovedTags([]);
    setAddedTags([]);
    setCustomTag('');
  };

  const fitWithin500 = () => {
    const kept: string[] = [];
    let len = 0;
    for (const tag of generatedTags) {
      const nextLen = len === 0 ? tag.length : len + 2 + tag.length;
      if (nextLen <= maxLimit) {
        kept.push(tag);
        len = nextLen;
      } else {
        setRemovedTags((prev) => [...prev, tag]);
      }
    }
  };

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Tag Limit Calculation"
      formulaExpression="Total Characters = Sum of tag lengths + (2 × number of commas & spaces)"
      formulaExplanation="YouTube Studio counts comma-separated tag text against a 500-character ceiling. Removing redundant tags or trimming down to the highest-relevance phrases lets you paste the entire tag list cleanly in one shot."
      exampleCalculation={{
        inputs: ['Topic = "youtube video editing"', 'Modifiers = "beginner, mobile, free software"'],
        steps: [
          'Generate core phrase, tutorial, guide, tips, and modifier variations locally.',
          'Deduplicate exact matches and allow adding or removing individual tags.',
          'Track total comma-separated length against YouTube’s 500-character limit.',
        ],
        outcome: 'Ready-to-paste comma-separated YouTube Studio tag list',
      }}
      howToUse={[
        'Enter your primary video topic (for example: watercolor painting or budget laptop review).',
        'Optionally add comma-separated modifiers like audience, language, or platform.',
        'Remove irrelevant tags with the × button, or click Trim to 500 Chars if you exceed the limit.',
        'Copy the comma-separated output directly into the Tags box inside YouTube Studio.',
      ]}
      faqs={[
        {
          question: 'Does this tool fetch real-time search volume or competitor tags?',
          answer:
            'No. It builds practical keyword combinations locally inside your browser using your topic and modifiers—without scraping YouTube or displaying fabricated search volume numbers.',
        },
        {
          question: 'What is YouTube’s maximum tag character limit?',
          answer:
            'YouTube allows up to 500 characters across all video tags combined, including commas separating each tag.',
        },
        {
          question: 'How important are video tags compared to titles and thumbnails?',
          answer:
            'YouTube notes that tags play a smaller role than titles, thumbnails, and descriptions, mainly helping clarify common misspellings or alternate phrasing.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div>
            <label htmlFor="tag-topic" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Main Video Topic
            </label>
            <input
              id="tag-topic"
              type="text"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setRemovedTags([]);
              }}
              placeholder="e.g., sourdough bread baking"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="tag-mods" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Extra Modifiers (comma separated)
            </label>
            <input
              id="tag-mods"
              type="text"
              value={modifiers}
              onChange={(e) => {
                setModifiers(e.target.value);
                setRemovedTags([]);
              }}
              placeholder="e.g., hindi, beginner, android"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <form onSubmit={handleAddCustom} className="flex gap-2">
            <input
              type="text"
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              placeholder="Add custom tag..."
              aria-label="Add custom tag"
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#171717] dark:bg-[#FF0033] text-white text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {charCount > maxLimit && (
              <button
                type="button"
                onClick={fitWithin500}
                className="px-4 py-2 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
              >
                Trim to 500 Chars
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] pt-2 border-t border-[#E5E7EB] dark:border-[#262626]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>All tags are created locally without external API calls. Keep only tags genuinely relevant to your video.</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
                Selected Tags ({generatedTags.length})
              </h2>
              <p
                className={`text-xs font-mono tabular-nums mt-0.5 ${
                  charCount > maxLimit ? 'text-[#B91C1C] dark:text-[#FF4D6A] font-semibold' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                }`}
              >
                {charCount} / {maxLimit} characters{charCount > maxLimit ? ' — over YouTube Studio limit' : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={csvOutput} label="Copy CSV" />
              <DownloadButton content={csvOutput} fileName="youtube-tags.txt" />
            </div>
          </div>

          <div className="h-2 rounded-full bg-[#E5E7EB] dark:bg-[#262626] overflow-hidden">
            <div
              className={`h-full transition-all ${charCount > maxLimit ? 'bg-[#B91C1C]' : 'bg-[#FF0033]'}`}
              style={{ width: `${Math.min(100, (charCount / maxLimit) * 100)}%` }}
            />
          </div>

          {generatedTags.length === 0 ? (
            <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 text-center text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              Enter a video topic to generate tag suggestions.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {generatedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  title="Remove tag"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] text-xs font-medium text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] hover:text-[#FF0033] transition-colors"
                >
                  <span>{tag}</span>
                  <X className="w-3 h-3 opacity-70" />
                </button>
              ))}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">
              Comma-Separated Output (Ready for YouTube Studio)
            </p>
            <textarea
              readOnly
              rows={4}
              value={csvOutput}
              aria-label="Comma-separated YouTube tags"
              className="w-full rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-3.5 text-xs font-mono text-[#171717] dark:text-[#F5F5F5] outline-none"
            />
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
