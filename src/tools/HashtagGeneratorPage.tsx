import React, { useMemo, useState } from 'react';
import { Check, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateYouTubeHashtags } from '../utils/generators';

const DEFAULT_TOPIC = 'phone photography';
const DEFAULT_NICHE = 'Tech Creator';

export const HashtagGeneratorPage: React.FC = () => {
  const tool = getToolById('hashtag-generator')!;
  const [topic, setTopic] = useState(DEFAULT_TOPIC);
  const [niche, setNiche] = useState(DEFAULT_NICHE);
  const [format, setFormat] = useState<'long-form' | 'shorts' | 'live'>('shorts');
  const [deselected, setDeselected] = useState<string[]>([]);

  const generated = useMemo(
    () => generateYouTubeHashtags(topic, niche, format),
    [topic, niche, format]
  );

  const selected = generated.filter((h) => !deselected.includes(h));
  const outputText = selected.join(' ');

  const toggleTag = (tag: string) => {
    setDeselected((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]));
  };

  const handleReset = () => {
    setTopic(DEFAULT_TOPIC);
    setNiche(DEFAULT_NICHE);
    setFormat('shorts');
    setDeselected([]);
  };

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Hashtag Formatting Rules"
      formulaExpression="CamelCase Normalization  ·  No Spaces  ·  Recommended: 3–5 Focused Tags (Max 15)"
      formulaExplanation="YouTube converts hashtags placed inside your video description into clickable topic links and displays up to three above the title. CamelCase formatting (like #PhonePhotography) improves readability across all devices and screen readers."
      exampleCalculation={{
        inputs: ['Topic = "phone photography"', 'Niche = "Tech Creator"', 'Format = Shorts'],
        steps: [
          'Strip special punctuation and capitalize each word into CamelCase.',
          'Add format-specific tags (#Shorts, #YouTubeShorts) when appropriate.',
          'Allow selecting only the most accurate tags to stay focused and concise.',
        ],
        outcome: '#PhonePhotography #PhonePhotographyTips #TechCreator #Shorts',
      }}
      howToUse={[
        'Enter your video topic and optional channel niche.',
        'Select whether you are publishing a Long-Form Video, YouTube Short, or Live Stream.',
        'Click any hashtag to toggle it on or off so you only copy the best matches.',
        'Copy the selected hashtag line or download it as a .txt file for your description footer.',
      ]}
      faqs={[
        {
          question: 'Does adding more than 15 hashtags help reach?',
          answer:
            'No. YouTube ignores all hashtags on a video if there are more than 60, and generally recommends sticking to a small set of relevant tags (around 3–5) that accurately describe the video.',
        },
        {
          question: 'Are hashtags generated using trending API data?',
          answer:
            'No. This tool creates clean, properly formatted topic and format hashtags locally without inventing fake reach or trending counts.',
        },
        {
          question: 'Can I include #Shorts for vertical videos?',
          answer:
            'Yes, choosing the Shorts format appends #Shorts and #YouTubeShorts automatically, though YouTube primarily classifies Shorts by vertical aspect ratio and duration.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div>
            <label htmlFor="hg-topic" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Video Topic
            </label>
            <input
              id="hg-topic"
              type="text"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setDeselected([]);
              }}
              placeholder="e.g., home workout"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <label htmlFor="hg-niche" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Channel Niche (optional)
            </label>
            <input
              id="hg-niche"
              type="text"
              value={niche}
              onChange={(e) => {
                setNiche(e.target.value);
                setDeselected([]);
              }}
              placeholder="e.g., Fitness Coach"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-2">
              Video Format
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'long-form', label: 'Long-form' },
                  { id: 'shorts', label: 'Shorts' },
                  { id: 'live', label: 'Live Stream' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFormat(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    format === item.id
                      ? 'bg-[#FF0033] border-[#FF0033] text-white'
                      : 'bg-white dark:bg-[#0B0B0F] border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] pt-2 border-t border-[#E5E7EB] dark:border-[#262626]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>Supports multilingual letters (English, Hindi, German, French, Japanese, and more) in clean hashtag format.</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
                Click to Select ({selected.length} selected)
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                Tip: Pick 3–5 concise tags for cleanest display above your video title.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={outputText} label="Copy Selected" />
              <DownloadButton content={outputText} fileName="youtube-hashtags.txt" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {generated.map((tag) => {
              const active = !deselected.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-white dark:bg-[#171717] border-[#FF0033] text-[#FF0033] dark:text-[#FF4D6A]'
                      : 'bg-transparent border-[#E5E7EB] dark:border-[#262626] text-[#6B7280] dark:text-[#9CA3AF]'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{tag}</span>
                </button>
              );
            })}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">
              Output Preview
            </p>
            <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 text-sm font-mono text-[#171717] dark:text-[#F5F5F5] min-h-[76px] break-words">
              {outputText || 'Select at least one hashtag above.'}
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
