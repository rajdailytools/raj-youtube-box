import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolById } from '../data/tools';
import { evaluateShortsSpec } from '../utils/studioTools';

export const ShortsAspectCheckerPage: React.FC = () => {
  const tool = getToolById('shorts-aspect-checker')!;
  const [width, setWidth] = useState('1080');
  const [height, setHeight] = useState('1920');
  const [duration, setDuration] = useState('58');

  const check = evaluateShortsSpec(Number(width), Number(height), Number(duration));

  const presets = [
    { label: '1080×1920 · 45s', w: '1080', h: '1920', d: '45' },
    { label: '1080×1080 · 60s', w: '1080', h: '1080', d: '60' },
    { label: '1080×1920 · 150s', w: '1080', h: '1920', d: '150' },
    { label: '1920×1080 (16:9)', w: '1920', h: '1080', d: '45' },
  ];

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Shorts Format Requirements"
      formulaExpression="Vertical (Height > Width) or Square (1:1) · Duration ≤ 180 seconds (3 minutes)"
      formulaExplanation="YouTube automatically classifies vertical (e.g., 9:16 at 1080×1920) or square (1:1) uploads up to 3 minutes long as Shorts. Horizontal 16:9 clips are treated as regular videos regardless of length."
      exampleCalculation={{
        inputs: ['Resolution = 1080 × 1920 px', 'Duration = 58 seconds'],
        steps: ['Aspect ratio = 0.5625 (9:16 vertical)', 'Duration 58s ≤ 180s limit'],
        outcome: 'Qualifies as a YouTube Short (Ideal 1080×1920 resolution)',
      }}
      howToUse={[
        'Enter your export width, height, and duration in seconds (or click a preset).',
        'Review instant aspect ratio, resolution, and duration pass/fail status.',
      ]}
      faqs={[
        {
          question: 'Can YouTube Shorts be up to 3 minutes long?',
          answer: 'Yes. Square or vertical videos up to 180 seconds (3 minutes) qualify as Shorts.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => { setWidth(p.w); setHeight(p.h); setDuration(p.d); }}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#FF1744] transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="sh-w" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">Width (px)</label>
              <input id="sh-w" type="number" min="1" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FF1744] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="sh-h" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">Height (px)</label>
              <input id="sh-h" type="number" min="1" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FF1744] focus:outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="sh-d" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">Duration (Seconds)</label>
            <input id="sh-d" type="number" min="1" value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FF1744] focus:outline-none" />
          </div>

          <button type="button" onClick={() => { setWidth('1080'); setHeight('1920'); setDuration('58'); }} className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#0F172A] dark:text-white">
            <RotateCcw className="w-3.5 h-3.5" /> Reset 9:16 Preset
          </button>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#0F172A] dark:text-white pb-4 border-b border-slate-200 dark:border-white/10">
            Shorts Eligibility Check
          </h2>
          {check.result ? (
            <div className="mt-5 space-y-4">
              <div className={`p-5 rounded-xl border flex items-center gap-4 ${check.result.qualifiesAsShort ? 'bg-emerald-500/12 border-emerald-500/45' : 'bg-rose-500/12 border-rose-500/45'}`}>
                {check.result.qualifiesAsShort ? (
                  <CheckCircle2 className="w-9 h-9 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="w-9 h-9 text-[#FF1744] shrink-0" />
                )}
                <div>
                  <p className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                    {check.result.qualifiesAsShort ? 'Qualifies as a YouTube Short' : 'Will Upload as Standard Video'}
                  </p>
                  <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                    {check.result.durationLabel} · Ratio {check.result.ratio.toFixed(2)}:1
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                {[
                  { label: 'Vertical or Square Aspect', ok: check.result.qualifiesAspect },
                  { label: 'Duration ≤ 180 Seconds', ok: check.result.qualifiesDuration },
                  { label: 'Ideal 1080×1920+ (9:16)', ok: check.result.idealResolution },
                ].map((item) => (
                  <div key={item.label} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10 flex items-center gap-2">
                    {item.ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : <XCircle className="w-4 h-4 text-[#FF1744] shrink-0" />}
                    <span className="font-semibold text-[#0F172A] dark:text-white">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="py-10 text-sm text-[#FF1744]">{check.error}</p>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
