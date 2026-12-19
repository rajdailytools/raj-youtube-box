import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Info, RotateCcw, Trash2 } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import {
  generateVideoIdeas,
  type IdeaFormat,
  type IdeaGoal,
} from '../utils/generators';

const SAVED_IDEAS_KEY = 'rytb-saved-video-ideas';

export const VideoIdeaGeneratorPage: React.FC = () => {
  const tool = getToolById('video-idea-generator')!;
  const [niche, setNiche] = useState('budget travel');
  const [goal, setGoal] = useState<IdeaGoal>('discovery');
  const [format, setFormat] = useState<IdeaFormat>('long-form');
  const [savedIdeas, setSavedIdeas] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_IDEAS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_IDEAS_KEY, JSON.stringify(savedIdeas));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIdeas]);

  const ideas = useMemo(() => generateVideoIdeas(niche, goal, format), [niche, goal, format]);

  const toggleSave = (idea: string) => {
    setSavedIdeas((prev) =>
      prev.includes(idea) ? prev.filter((item) => item !== idea) : [...prev, idea]
    );
  };

  const handleReset = () => {
    setNiche('budget travel');
    setGoal('discovery');
    setFormat('long-form');
  };

  const ideasText = ideas.map((i, idx) => `${idx + 1}. ${i}`).join('\n');
  const savedText = savedIdeas.map((i, idx) => `${idx + 1}. ${i}`).join('\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Local Brainstorming Framework"
      formulaExpression="Niche × Format (Long-Form / Shorts / Live) × Goal (Discovery / Tutorial / Community / Review)"
      formulaExplanation="Consistent publishing gets easier when you combine your core channel niche with repeatable content angles. This tool mixes your topic with practical template structures locally inside your browser and lets you bookmark favorites to localStorage."
      exampleCalculation={{
        inputs: ['Niche = "budget travel"', 'Format = Long-form', 'Goal = Discovery'],
        steps: [
          'Pair your niche with proven viewer-facing angles (myths, mistakes, first week, comparisons).',
          'Bookmark strong angles into your browser-saved Idea List.',
          'Export saved ideas to .txt and schedule them in the Upload Schedule Planner.',
        ],
        outcome: '6 actionable video concepts ready to refine for your channel',
      }}
      howToUse={[
        'Enter your channel niche or specific sub-topic.',
        'Pick a video format (Long-form, Shorts, or Live Stream) and content objective.',
        'Click the bookmark icon on any idea to save it in your local browser list.',
        'Copy or download either the current batch or your bookmarked idea list as a .txt file.',
      ]}
      faqs={[
        {
          question: 'Where are my bookmarked video ideas stored?',
          answer:
            'They are saved strictly inside your browser’s localStorage on this device—no login or cloud account is required.',
        },
        {
          question: 'Do these ideas use fake trending scores or live API scraping?',
          answer:
            'No. All concepts are generated from structured creator frameworks locally so you can brainstorm immediately without artificial popularity numbers.',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
            <div>
              <label htmlFor="vi-niche" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Channel Niche or Topic
              </label>
              <input
                id="vi-niche"
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g., personal finance, cooking, coding"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-2">
                Content Format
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
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${
                      format === item.id
                        ? 'bg-[#FF0033] border-[#FF0033] text-white'
                        : 'border-[#E5E7EB] dark:border-[#262626] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="vi-goal" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Video Goal
              </label>
              <select
                id="vi-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as IdeaGoal)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              >
                <option value="discovery">Discovery (New Viewers)</option>
                <option value="tutorial">Tutorial / Step-by-Step</option>
                <option value="community">Community / Q&amp;A</option>
                <option value="review">Review / Comparison</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] pt-2 border-t border-[#E5E7EB] dark:border-[#262626]">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
              <p>Template-based ideas generated locally—bookmark your favorites to keep them across browser visits.</p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
                Generated Ideas ({ideas.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton text={ideasText} label="Copy All" />
                <DownloadButton content={ideasText} fileName="youtube-video-ideas.txt" />
              </div>
            </div>

            {ideas.length === 0 ? (
              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 text-center text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                Enter a niche or topic to generate video ideas.
              </div>
            ) : (
              <ul className="space-y-2.5">
                {ideas.map((idea) => {
                  const isSaved = savedIdeas.includes(idea);
                  return (
                    <li
                      key={idea}
                      className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-medium text-[#171717] dark:text-[#F5F5F5] leading-snug">
                        {idea}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleSave(idea)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark idea'}
                          className={`p-2 rounded-xl border transition-colors ${
                            isSaved
                              ? 'border-[#FF0033] text-[#FF0033] bg-[#FF0033]/5'
                              : 'border-[#E5E7EB] dark:border-[#262626] text-[#6B7280] hover:text-[#FF0033]'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                        <CopyButton text={idea} label="Copy" />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {savedIdeas.length > 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">
                Bookmarked Ideas ({savedIdeas.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton text={savedText} label="Copy Saved" />
                <DownloadButton content={savedText} fileName="saved-youtube-ideas.txt" />
                <button
                  type="button"
                  onClick={() => setSavedIdeas([])}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#6B7280] hover:text-[#B91C1C]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>
            </div>
            <ul className="divide-y divide-[#E5E7EB] dark:divide-[#262626]">
              {savedIdeas.map((item) => (
                <li key={item} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#171717] dark:text-[#F5F5F5]">{item}</span>
                  <button
                    type="button"
                    onClick={() => toggleSave(item)}
                    className="text-xs font-medium text-[#6B7280] hover:text-[#B91C1C]"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
