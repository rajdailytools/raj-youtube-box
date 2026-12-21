import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { formatNumber } from '../utils/calculators';
import { calculateAudioFileSize } from '../utils/studioTools';

export const AudioBitrateCalculatorPage: React.FC = () => {
  const tool = getToolById('audio-bitrate-calculator')!;
  const [minutes, setMinutes] = useState('30');
  const [bitrate, setBitrate] = useState('192');
  const [channels, setChannels] = useState<'mono' | 'stereo'>('stereo');
  const [sampleRate, setSampleRate] = useState('48000');

  const calc = calculateAudioFileSize({
    durationSeconds: Number(minutes) * 60,
    bitrateKbps: Number(bitrate),
    channels,
    sampleRateHz: Number(sampleRate),
  });

  const summary = calc.result
    ? [
        'Audio File Size Estimate',
        `Duration: ${minutes} min · Bitrate: ${bitrate} kbps · ${channels.toUpperCase()} · ${sampleRate} Hz`,
        `Compressed (MP3/AAC): ${calc.result.compressedMB.toFixed(2)} MB`,
        `Uncompressed 16-bit WAV: ${calc.result.uncompressed16BitMB.toFixed(1)} MB`,
        `Uncompressed 24-bit WAV: ${calc.result.uncompressed24BitMB.toFixed(1)} MB`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Audio Size Formulas"
      formulaExpression="Compressed MB = (Duration Sec × kbps) ÷ 8,000 · WAV MB = (Sec × Hz × Channels × Byte Depth) ÷ 1,000,000"
      formulaExplanation="Compressed formats like AAC/MP3 scale directly with bitrate, while studio WAV recordings depend solely on duration, sample rate (44.1 or 48 kHz), channels (mono/stereo), and bit depth (16/24-bit)."
      exampleCalculation={{
        inputs: ['Duration = 30 min (1,800s)', 'AAC = 192 kbps', 'Stereo 48 kHz WAV'],
        steps: ['Compressed = (1,800 × 192) ÷ 8,000 = 43.20 MB', '16-bit WAV = 345.6 MB'],
        outcome: '43.20 MB compressed vs. 345.6 MB 16-bit WAV',
      }}
      howToUse={[
        'Enter your voiceover or podcast duration in minutes.',
        'Pick a compressed bitrate (128–320 kbps) plus channel layout and sample rate.',
        'Compare compressed AAC/MP3 size against studio 16-bit and 24-bit WAV storage.',
      ]}
      faqs={[
        {
          question: 'Which sample rate should YouTube creators record in?',
          answer: '48 kHz (48,000 Hz) is the standard video production sample rate for YouTube.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="ab-min" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">Duration (Minutes)</label>
            <input id="ab-min" type="number" min="0.5" step="0.5" value={minutes} onChange={(e) => setMinutes(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#A020F0] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="ab-kbps" className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">Compressed Bitrate (kbps)</label>
            <select id="ab-kbps" value={bitrate} onChange={(e) => setBitrate(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white focus:border-[#A020F0] focus:outline-none">
              <option value="96">96 kbps (Voice Podcast)</option>
              <option value="128">128 kbps (Standard MP3/AAC)</option>
              <option value="192">192 kbps (Recommended Stereo)</option>
              <option value="256">256 kbps (High Quality)</option>
              <option value="320">320 kbps (Max MP3)</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="ab-ch" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Channels</label>
              <select id="ab-ch" value={channels} onChange={(e) => setChannels(e.target.value as 'mono' | 'stereo')} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white">
                <option value="mono">Mono (1 ch)</option>
                <option value="stereo">Stereo (2 ch)</option>
              </select>
            </div>
            <div>
              <label htmlFor="ab-sr" className="block text-xs font-semibold text-[#0F172A] dark:text-white mb-1.5">Sample Rate</label>
              <select id="ab-sr" value={sampleRate} onChange={(e) => setSampleRate(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-slate-50 dark:bg-[#050711]/70 border border-slate-200 dark:border-white/15 font-mono text-sm text-[#0F172A] dark:text-white">
                <option value="44100">44.1 kHz</option>
                <option value="48000">48 kHz (Video)</option>
              </select>
            </div>
          </div>
          {calc.error && (
            <div role="alert" className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-[#FF0033]/12 border border-[#FF1744]/40 text-xs text-rose-700 dark:text-[#FF8A9E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{calc.error}</span>
            </div>
          )}
          <div className="flex items-center gap-3 pt-1">
            <button type="button" onClick={() => { setMinutes('30'); setBitrate('192'); setChannels('stereo'); setSampleRate('48000'); }} className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl btn-neon-red text-sm font-bold">
              <Calculator className="w-4 h-4" />
              <span>Reset Sample</span>
            </button>
            <button type="button" onClick={() => setMinutes('')} className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-white/15 text-sm text-[#0F172A] dark:text-white">
              <RotateCcw className="w-4 h-4" /> Clear
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Estimated Audio Track Sizes</h2>
            {calc.result && <CopyButton text={summary} />}
          </div>
          {calc.result ? (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#A020F0]/18 to-[#00C8FF]/12 border border-[#A020F0]/45 sm:col-span-2">
                <p className="text-xs font-semibold text-[#A020F0] dark:text-[#E879F9]">Compressed Audio (MP3 / AAC)</p>
                <p className="mt-1 text-4xl font-extrabold font-mono text-[#0F172A] dark:text-white">
                  {calc.result.compressedMB.toFixed(2)} <span className="text-xl">MB</span>
                </p>
                <p className="mt-1 text-xs font-mono text-[#475569] dark:text-[#CBD5E1]">
                  ~{calc.result.sizePerMinuteCompressedMB.toFixed(2)} MB per minute · {calc.result.compressedGB.toFixed(3)} GB total
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Uncompressed 16-bit WAV</p>
                <p className="mt-1 text-xl font-bold font-mono text-[#0F172A] dark:text-white">
                  {formatNumber(calc.result.uncompressed16BitMB, 1)} MB
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#050711]/60 border border-slate-200 dark:border-white/10">
                <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75">Uncompressed 24-bit WAV</p>
                <p className="mt-1 text-xl font-bold font-mono text-[#0F172A] dark:text-white">
                  {formatNumber(calc.result.uncompressed24BitMB, 1)} MB
                </p>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-[#CBD5E1]/75">Enter audio duration to calculate storage size.</div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
