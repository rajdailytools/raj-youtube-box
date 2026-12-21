import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateChannelNames } from '../utils/studioTools';

type StyleMode = 'modern' | 'creator' | 'studio' | 'short';

export const ChannelNameGeneratorPage: React.FC = () => {
  const tool = getToolById('channel-name-generator')!;
  const [niche, setNiche] = useState('Video Editing');
  const [style, setStyle] = useState<StyleMode>('modern');

  const ideas = generateChannelNames(niche, style);
  const allText = ideas.map((i) => `${i.name} (${i.handle})`).join('\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Handle Formatting Rules"
      formulaExpression="3–30 characters · Letters, numbers, underscores, hyphens, or periods"
      formulaExplanation="This generator pairs your niche keyword with proven naming patterns locally in your browser and checks each suggested @handle against YouTube’s character format rules."
      exampleCalculation={{
        inputs: ['Niche = Video Editing', 'Style = Modern'],
        steps: ['Combine core keyword with crisp suffixes', 'Normalize into lowercase @handle format'],
        outcome: '8 brandable channel names + formatted @handles',
      }}
      howToUse={[
        'Enter your channel niche or core topic (1–2 words work best).',
        'Switch between Modern, Creator, Studio, or Short brand styles.',
        'Copy any favorite name/handle or export the full list to check availability in YouTube Studio.',
      ]}
      faqs={[
        {
          question: 'Does this check live @handle availability on YouTube?',
          answer: 'No. Because it runs strictly locally with zero scraping, verify your favorite handle inside YouTube Studio before finalizing branding.',
        },
      ]}
    >
      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-6">
            <label htmlFor="cn-niche" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Channel Niche / Topic
            </label>
            <input
              id="cn-niche"
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. Tech Reviews, Cooking, Fitness"
              className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white focus:border-[#A020F0] focus:outline-none"
            />
          </div>
          <div className="md:col-span-6 flex flex-wrap gap-2">
            {(['modern', 'creator', 'studio', 'short'] as StyleMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setStyle(m)}
                className={`px-4 h-11 rounded-xl text-xs font-bold capitalize border transition-all ${
                  style === m
                    ? 'bg-gradient-to-r from-[#A020F0] to-[#FF1744] text-white border-transparent shadow-[0_0_16px_rgba(160,32,240,0.5)]'
                    : 'border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#A020F0]/60'
                }`}
              >
                {m} Style
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/10">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
            <Sparkles className="w-4 h-4 text-[#E879F9]" />
            {ideas.length} Name &amp; Handle Concepts
          </p>
          <div className="flex items-center gap-2">
            <CopyButton text={allText} label="Copy All" />
            <DownloadButton content={allText} fileName="youtube-channel-names.txt" />
          </div>
        </div>

        {ideas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ideas.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/65 border border-slate-200 dark:border-white/12 hover:border-[#A020F0]/60 transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold text-[#0F172A] dark:text-white">{item.name}</p>
                  <p className="mt-1 text-xs font-mono text-[#0284C7] dark:text-[#00F5FF] break-all">{item.handle}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-300">
                    {item.validHandle ? 'Format OK' : 'Check Length'}
                  </span>
                  <CopyButton text={item.handle} label="Copy" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
            Type a niche or keyword above to generate channel name ideas.
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
};
