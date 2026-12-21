import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateVideoBitrate } from '../utils/studioTools';

export const VideoBitrateCalculatorPage: React.FC = () => {
  const tool = getToolById('bitrate-calculator')!;
  const [sizeMb, setSizeMb] = useState('1200');
  const [minutes, setMinutes] = useState('12');
  const [audioKbps, setAudioKbps] = useState('192');

  const calc = calculateVideoBitrate({
    targetFileSizeMB: Number(sizeMb),
    durationSeconds: Number(minutes) * 60,
    audioBitrateKbps: Number(audioKbps),
  });

  const handleReset = () => {
    setSizeMb('1200');
    setMinutes('12');
    setAudioKbps('192');
  };

  const summary = calc.result
    ? [
        'YouTube Export Bitrate Estimate',
        `Target File Size: ${sizeMb} MB · Duration: ${minutes} min`,
        `Video Bitrate: ${calc.result.videoBitrateMbps.toFixed(2)} Mbps (${formatNumber(Math.round(calc.result.videoBitrateKbps), 0)} kbps)`,
        `Audio Bitrate: ${audioKbps} kbps`,
        `Suitability: ${calc.result.resolutionHint}`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Target Bitrate Formula"
      formulaExpression="Video Bitrate (kbps) = (Target MB × 8 × 1000 ÷ Duration Sec) − Audio kbps"
      formulaExplanation="Decimal megabytes convert to kilobits via × 8 × 1,000. Dividing by duration gives total combined bitrate; subtracting audio bitrate leaves the exact target video bitrate for Premiere Pro, DaVinci Resolve, or FFmpeg."
      exampleCalculation={{
        inputs: ['Target Size = 1,200 MB', 'Duration = 12 min (720s)', 'Audio = 192 kbps'],
        steps: [
          'Total Bitrate = (1,200 × 8,000) ÷ 720 = 13,333 kbps',
          'Video Bitrate = 13,333 − 192 = 13,141 kbps (13.14 Mbps)',
        ],
        outcome: '13.14 Mbps video bitrate (ideal for 1080p Full HD)',
      }}
      howToUse={[
        'Enter your maximum desired export file size in megabytes (MB).',
        'Set the video duration in minutes and audio bitrate (typically 192 or 320 kbps).',
        'Use the resulting Mbps value in your video editor’s H.264/H.265 export settings.',
      ]}
      faqs={[
        {
          question: 'Should I use CBR or VBR encoding?',
          answer:
            'Two-pass VBR targeting this average bitrate produces smaller files with cleaner detail than constant bitrate (CBR) for YouTube uploads.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="br-size" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Target File Size (MB)
            </label>
            <input id="br-size" type="number" min="1" value={sizeMb} onChange={(e) => setSizeMb(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FFB703] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="br-min" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Video Duration (Minutes)
            </label>
            <input id="br-min" type="number" min="0.1" step="0.5" value={minutes} onChange={(e) => setMinutes(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FFB703] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="br-audio" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
              Audio Bitrate (kbps)
            </label>
            <select id="br-audio" value={audioKbps} onChange={(e) => setAudioKbps(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#FFB703] focus:outline-none">
              <option value="128">128 kbps (Standard AAC)</option>
              <option value="192">192 kbps (Recommended Stereo)</option>
              <option value="320">320 kbps (High Quality)</option>
              <option value="384">384 kbps (YouTube Spec Max Stereo)</option>
            </select>
          </div>
          {calc.error && (
            <div role="alert" className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-[#FF0033]/12 border border-[#FF1744]/40 text-xs text-rose-700 dark:text-[#FF8A9E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{calc.error}</span>
            </div>
          )}
          <div className="flex items-center gap-3 pt-1">
            <button type="button" onClick={handleReset} className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl btn-neon-red text-sm font-bold">
              <Calculator className="w-4 h-4" />
              <span>Reset Sample</span>
            </button>
            <button type="button" onClick={() => { setSizeMb(''); setMinutes(''); }} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#0F172A] dark:text-white text-sm font-medium">
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Recommended Video Bitrate</h2>
            {calc.result && <CopyButton text={summary} />}
          </div>
          {calc.result ? (
            <div className="mt-5 space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#FFB703]/18 to-[#FF5E00]/10 border border-[#FFB703]/45">
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#FFD166]">Target Video Bitrate</p>
                <p className="mt-1 text-4xl font-extrabold font-mono tabular-nums text-[#0F172A] dark:text-white">
                  {calc.result.videoBitrateMbps.toFixed(2)} <span className="text-xl">Mbps</span>
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">{calc.result.resolutionHint}</p>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Video Bitrate (kbps)</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {formatNumber(Math.round(calc.result.videoBitrateKbps), 0)} kbps
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Total Combined Bitrate</p>
                  <p className="mt-1 text-base font-bold font-mono text-[#0F172A] dark:text-white">
                    {(calc.result.totalBitrateKbps / 1000).toFixed(2)} Mbps
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">
              Enter target size and duration to calculate bitrate.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
