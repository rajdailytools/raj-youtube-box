import React, { useMemo, useState } from 'react';
import { Info, RotateCcw, Sparkles } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateYouTubeTitles, type TitleStyle } from '../utils/generators';

const STYLE_OPTIONS: Array<{ value: TitleStyle; label: string }> = [
  { value: 'how-to', label: 'How-To / Guide' },
  { value: 'listicle', label: 'Listicle / Tips' },
  { value: 'comparison', label: 'Comparison / Review' },
  { value: 'beginner', label: 'Beginner Friendly' },
  { value: 'shorts', label: 'YouTube Shorts' },
];

const DEFAULT_TOPIC = 'video editing in DaVinci Resolve';
const DEFAULT_AUDIENCE = 'Beginners';
const DEFAULT_YEAR = String(new Date().getFullYear());
const DEFAULT_STYLE: TitleStyle = 'how-to';

export const TitleGeneratorPage: React.FC = () => {
  const tool = getToolById('title-generator')!;
  const [topic, setTopic] = useState(DEFAULT_TOPIC);
  const [audience, setAudience] = useState(DEFAULT_AUDIENCE);
  const [year, setYear] = useState(DEFAULT_YEAR);
  const [style, setStyle] = useState<TitleStyle>(DEFAULT_STYLE);

  const titles = useMemo(
    () => generateYouTubeTitles({ topic, audience, year, style }),
    [topic, audience, year, style]
  );

  const handleReset = () => {
    setTopic(DEFAULT_TOPIC);
    setAudience(DEFAULT_AUDIENCE);
    setYear(DEFAULT_YEAR);
    setStyle(DEFAULT_STYLE);
  };

  const allText = titles.map((item, idx) => `${idx + 1}. ${item.title} (${item.length} chars)`).join('\n');

  const getStatusLabel = (status: 'optimal' | 'good' | 'long') => {
    if (status === 'optimal') return { label: 'Ideal ≤60', cls: 'text-emerald-700 dark:text-emerald-400' };
    if (status === 'good') return { label: 'Good ≤75', cls: 'text-amber-700 dark:text-amber-400' };
    return { label: 'Long >75', cls: 'text-[#B91C1C] dark:text-[#FF4D6A]' };
  };

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Title Length & Structure Guide"
      formulaExpression="Desktop Safe Zone: ≤ 60 chars  ·  Mobile Safe Zone: ≤ 48 chars  ·  YouTube Max: 100 chars"
      formulaExplanation="This tool generates structured YouTube title drafts locally using proven copywriting templates (How-To, Listicle, Comparison, Beginner, and Shorts). Keeping your main keyword and hook within the first 50–60 characters helps prevent truncation on desktop search and mobile feeds."
      exampleCalculation={{
        inputs: ['Topic = "video editing in DaVinci Resolve"', 'Audience = "Beginners"', 'Style = How-To / Guide'],
        steps: [
          'Combine action phrase + topic + clear audience benefit.',
          'Check character count against desktop (60 chars) and mobile (48 chars) visibility ranges.',
          'Customize the chosen template with a specific result or number from your actual video.',
        ],
        outcome: '8 ready-to-edit YouTube title templates with live length status',
      }}
      howToUse={[
        'Type your core video topic or main search keyword.',
        'Specify your target audience (for example: Beginners, Freelancers, Creators) and year if relevant.',
        'Choose a content format style such as How-To, Listicle, Comparison, Beginner, or Shorts.',
        'Copy an individual title draft or download the full list as a .txt file, then tailor it accurately to your video.',
      ]}
      faqs={[
        {
          question: 'Does this generator use live YouTube search volume or AI?',
          answer:
            'No. It runs 100% locally in your browser using structured rule-based templates so it works instantly and privately without fabricating search volume, trends, or CTR scores.',
        },
        {
          question: 'What is the best character length for a YouTube title?',
          answer:
            'YouTube allows up to 100 characters, but titles around 48–60 characters are less likely to get cut off with ellipses (...) across mobile apps and desktop home feeds.',
        },
        {
          question: 'Can I enter topics in Hindi, German, French, or other languages?',
          answer:
            'Yes, you can type any topic text. While the surrounding English frame words are template-based, you can easily adapt or translate the generated headline structure into your channel language.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div>
            <label htmlFor="tg-topic" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Video Topic or Keyword
            </label>
            <input
              id="tg-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., iPhone camera settings"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="tg-audience" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Target Audience
              </label>
              <input
                id="tg-audience"
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="Beginners"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="tg-year" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Year (optional)
              </label>
              <input
                id="tg-year"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={year}
                onChange={(e) => setYear(e.target.value.replace(/[^\d]/g, ''))}
                placeholder={DEFAULT_YEAR}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tg-style" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Title Style
            </label>
            <select
              id="tg-style"
              value={style}
              onChange={(e) => setStyle(e.target.value as TitleStyle)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
            >
              {STYLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#6B7280] dark:text-[#9CA3AF] pt-2 border-t border-[#E5E7EB] dark:border-[#262626]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>Local template generator — edit every title so it accurately reflects what viewers see inside your video.</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF0033]" />
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
                Generated Title Drafts ({titles.length})
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={allText} label="Copy All" />
              <DownloadButton content={allText} fileName="youtube-titles.txt" />
            </div>
          </div>

          {titles.length === 0 ? (
            <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-8 text-center text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              Enter a video topic above to generate structured title templates.
            </div>
          ) : (
            <ul className="space-y-3">
              {titles.map((item) => {
                const statusInfo = getStatusLabel(item.status);
                return (
                  <li
                    key={item.title}
                    className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-xs text-[#6B7280] dark:text-[#9CA3AF] font-mono tabular-nums">
                        {item.style} · {item.length} chars ·{' '}
                        <span className={`font-semibold ${statusInfo.cls}`}>{statusInfo.label}</span>
                      </p>
                    </div>
                    <CopyButton text={item.title} label="Copy" />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
