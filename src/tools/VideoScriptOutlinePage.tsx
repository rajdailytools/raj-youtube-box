import React, { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { DownloadButton } from '../components/DownloadButton';
import { getToolById } from '../data/tools';
import { formatDurationReadable, generateScriptOutline } from '../utils/studioTools';

type OutlineStyle = 'tutorial' | 'review' | 'story' | 'listicle';

export const VideoScriptOutlinePage: React.FC = () => {
  const tool = getToolById('video-script-outline')!;
  const [topic, setTopic] = useState('Color Grading in DaVinci Resolve');
  const [targetMinutes, setTargetMinutes] = useState('10');
  const [wpm, setWpm] = useState('145');
  const [style, setStyle] = useState<OutlineStyle>('tutorial');

  const outline = generateScriptOutline({
    topic,
    targetMinutes: Math.max(1, Number(targetMinutes) || 10),
    wpm: Math.max(80, Math.min(240, Number(wpm) || 145)),
    style,
  });

  const fmtClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const exportText = [
    `Script Outline: ${topic || 'Untitled Video'} (${style.toUpperCase()})`,
    `Target Length: ${formatDurationReadable(outline.totalSec)} | Est. Words: ~${outline.totalWords} (${wpm} WPM)`,
    '',
    ...outline.sections.map(
      (s) => `${fmtClock(s.startSec)} – ${fmtClock(s.endSec)} | ${s.label} (~${s.words} words)\n  ${s.note}`
    ),
  ].join('\n');

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Word Count Budget Formula"
      formulaExpression="Section Words = Target Minutes × Speaking Pace (WPM) × Section Share"
      formulaExplanation="Most clear YouTube voiceovers land between 135 and 160 words per minute (WPM). Breaking a video into timed structural beats keeps your hook tight and prevents rambling intros."
      exampleCalculation={{
        inputs: ['Length = 10 min', 'Pace = 145 WPM', 'Style = Tutorial'],
        steps: ['Total budget = 1,450 words', 'Hook (8%) ≈ 48s / 116 words · Core Walkthrough (56%) ≈ 5m 36s'],
        outcome: 'Balanced 5-section outline ready for scripting & chapters',
      }}
      howToUse={[
        'Enter your video topic, target duration (minutes), and comfortable speaking pace (WPM).',
        'Pick Tutorial, Review, Story, or Listicle format.',
        'Copy or download the timed outline — timestamps also double as draft YouTube chapters.',
      ]}
      faqs={[
        {
          question: 'What WPM should I use?',
          answer: '130–145 WPM feels calm and instructional; 155–175 WPM matches faster-paced commentary.',
        },
      ]}
    >
      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5">
            <label htmlFor="so-topic" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Video Topic</label>
            <input id="so-topic" type="text" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="so-min" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Minutes</label>
            <input id="so-min" type="number" min="1" max="120" value={targetMinutes} onChange={(e) => setTargetMinutes(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="so-wpm" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Pace (WPM)</label>
            <input id="so-wpm" type="number" min="80" max="240" value={wpm} onChange={(e) => setWpm(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white" />
          </div>
          <div className="md:col-span-3">
            <label htmlFor="so-style" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Format Style</label>
            <select id="so-style" value={style} onChange={(e) => setStyle(e.target.value as OutlineStyle)} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white">
              <option value="tutorial">Tutorial / How-To</option>
              <option value="review">Product Review</option>
              <option value="story">Story / Case Study</option>
              <option value="listicle">Listicle / Top Tips</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/10">
          <p className="text-xs sm:text-sm font-mono font-bold text-[#0284C7] dark:text-[#00F5FF]">
            Total: {formatDurationReadable(outline.totalSec)} · ~{outline.totalWords.toLocaleString()} words
          </p>
          <div className="flex items-center gap-2">
            <CopyButton text={exportText} />
            <DownloadButton content={exportText} fileName="youtube-script-outline.txt" />
          </div>
        </div>

        <div className="space-y-3">
          {outline.sections.map((s) => (
            <div key={s.label} className="p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/65 border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-bold text-[#FF0033] dark:text-[#FF5E7E]">
                  {fmtClock(s.startSec)} – {fmtClock(s.endSec)} ({Math.round(s.pct * 100)}%)
                </p>
                <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white mt-0.5">{s.label}</h3>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/80 mt-1">{s.note}</p>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-lg bg-[#00C8FF]/12 border border-[#00C8FF]/35 font-mono text-xs font-bold text-[#0284C7] dark:text-[#00F5FF]">
                ~{s.words} words
              </span>
            </div>
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
};
