import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { generateChannelAbout } from '../utils/studioTools';

export const ChannelDescriptionGeneratorPage: React.FC = () => {
  const tool = getToolById('channel-description-generator')!;
  const [channelName, setChannelName] = useState('Creator Lab Studio');
  const [niche, setNiche] = useState('video editing and YouTube growth');
  const [audience, setAudience] = useState('independent creators and editors');
  const [schedule, setSchedule] = useState('New tutorials every Tuesday & Friday');
  const [valuePoints, setValuePoints] = useState(
    'Step-by-step editing workflows\nThumbnail design breakdowns\nHonest camera & mic gear tests'
  );
  const [email, setEmail] = useState('hello@example.com');
  const [website, setWebsite] = useState('https://rajyoutubebox.online');

  const aboutText = generateChannelAbout({
    channelName,
    niche,
    audience,
    schedule,
    valueLines: valuePoints.split('\n'),
    email,
    website,
  });

  const charCount = aboutText.length;
  const overLimit = charCount > 1000;

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Channel About Section Limit"
      formulaExpression="Recommended Max: 1,000 characters · First 100–150 characters show in search snippets"
      formulaExplanation="Lead with your channel’s value proposition and target audience in the opening sentence, followed by crisp bullet highlights, upload cadence, and business contact info."
      exampleCalculation={{
        inputs: ['Channel Name + Niche + Value Points + Schedule + Contact'],
        steps: ['Join structured sections cleanly', 'Track exact character count vs. 1,000 char cap'],
        outcome: 'Ready-to-paste YouTube Studio About description',
      }}
      howToUse={[
        'Fill in your channel name, niche, audience, and schedule.',
        'Add one value bullet per line describing what viewers gain.',
        'Keep the character meter under 1,000 characters, then copy or download.',
      ]}
      faqs={[
        {
          question: 'Should I put my personal email in the About description?',
          answer: 'Use a dedicated business or collaboration email address rather than your primary Google account email.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="cd-name" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Channel Name</label>
              <input id="cd-name" type="text" value={channelName} onChange={(e) => setChannelName(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
            <div>
              <label htmlFor="cd-niche" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Core Topic / Niche</label>
              <input id="cd-niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="cd-aud" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Target Audience</label>
              <input id="cd-aud" type="text" value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
            <div>
              <label htmlFor="cd-sch" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Upload Schedule</label>
              <input id="cd-sch" type="text" value={schedule} onChange={(e) => setSchedule(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
          </div>
          <div>
            <label htmlFor="cd-val" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">What You Cover (1 bullet per line)</label>
            <textarea id="cd-val" rows={4} value={valuePoints} onChange={(e) => setValuePoints(e.target.value)} className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="cd-email" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Business Email</label>
              <input id="cd-email" type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
            <div>
              <label htmlFor="cd-web" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Website / Link</label>
              <input id="cd-web" type="text" value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
            </div>
          </div>
          <button type="button" onClick={() => { setChannelName(''); setNiche(''); setAudience(''); setSchedule(''); setValuePoints(''); setEmail(''); setWebsite(''); }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] hover:text-[#FF1744]">
            <RotateCcw className="w-3.5 h-3.5" /> Clear Fields
          </button>
        </div>

        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/10">
            <div>
              <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Formatted About Bio</h2>
              <p className={`text-xs font-mono font-semibold ${overLimit ? 'text-[#FF1744]' : 'text-emerald-600 dark:text-emerald-300'}`}>
                {charCount} / 1,000 characters {overLimit ? '(Trim slightly for About limit)' : '(Within limit)'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton text={aboutText} />
              <DownloadButton content={aboutText} fileName="channel-about-description.txt" />
            </div>
          </div>
          <textarea
            readOnly
            value={aboutText}
            rows={13}
            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white leading-relaxed"
          />
        </div>
      </div>
    </ToolPageLayout>
  );
};
