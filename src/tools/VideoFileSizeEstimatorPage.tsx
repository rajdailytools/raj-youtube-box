import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateVideoFileSize,
  formatNumber,
  type BitrateUnit,
  type FileSizeResult,
} from '../utils/calculators';

const QUALITY_PRESETS = [
  { label: '1080p 30fps (8 Mbps)', videoBitrate: 8, videoUnit: 'mbps' as BitrateUnit, audioBitrate: 384, audioUnit: 'kbps' as BitrateUnit },
  { label: '1080p 60fps (12 Mbps)', videoBitrate: 12, videoUnit: 'mbps' as BitrateUnit, audioBitrate: 384, audioUnit: 'kbps' as BitrateUnit },
  { label: '1440p 60fps (24 Mbps)', videoBitrate: 24, videoUnit: 'mbps' as BitrateUnit, audioBitrate: 384, audioUnit: 'kbps' as BitrateUnit },
  { label: '4K 30fps (35 Mbps)', videoBitrate: 35, videoUnit: 'mbps' as BitrateUnit, audioBitrate: 384, audioUnit: 'kbps' as BitrateUnit },
  { label: '4K 60fps (53 Mbps)', videoBitrate: 53, videoUnit: 'mbps' as BitrateUnit, audioBitrate: 384, audioUnit: 'kbps' as BitrateUnit },
];

export const VideoFileSizeEstimatorPage: React.FC = () => {
  const tool = getToolById('file-size')!;
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('15');
  const [seconds, setSeconds] = useState('0');
  const [videoBitrate, setVideoBitrate] = useState('12');
  const [videoUnit, setVideoUnit] = useState<BitrateUnit>('mbps');
  const [audioBitrate, setAudioBitrate] = useState('384');
  const [audioUnit, setAudioUnit] = useState<BitrateUnit>('kbps');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FileSizeResult | null>(
    () =>
      calculateVideoFileSize({
        hours: 0,
        minutes: 15,
        seconds: 0,
        videoBitrate: 12,
        videoUnit: 'mbps',
        audioBitrate: 384,
        audioUnit: 'kbps',
      }).result || null
  );

  const runCalc = (overrides?: {
    vBit?: number;
    vUnit?: BitrateUnit;
    aBit?: number;
    aUnit?: BitrateUnit;
  }) => {
    const out = calculateVideoFileSize({
      hours: Number(hours) || 0,
      minutes: Number(minutes) || 0,
      seconds: Number(seconds) || 0,
      videoBitrate: overrides?.vBit ?? Number(videoBitrate),
      videoUnit: overrides?.vUnit ?? videoUnit,
      audioBitrate: overrides?.aBit ?? Number(audioBitrate),
      audioUnit: overrides?.aUnit ?? audioUnit,
    });
    if (out.error) {
      setError(out.error);
      setResult(null);
    } else {
      setError(null);
      setResult(out.result || null);
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    runCalc();
  };

  const applyPreset = (preset: (typeof QUALITY_PRESETS)[number]) => {
    setVideoBitrate(String(preset.videoBitrate));
    setVideoUnit(preset.videoUnit);
    setAudioBitrate(String(preset.audioBitrate));
    setAudioUnit(preset.audioUnit);
    runCalc({
      vBit: preset.videoBitrate,
      vUnit: preset.videoUnit,
      aBit: preset.audioBitrate,
      aUnit: preset.audioUnit,
    });
  };

  const handleReset = () => {
    setHours('0');
    setMinutes('15');
    setSeconds('0');
    setVideoBitrate('12');
    setVideoUnit('mbps');
    setAudioBitrate('384');
    setAudioUnit('kbps');
    setError(null);
    setResult(
      calculateVideoFileSize({
        hours: 0,
        minutes: 15,
        seconds: 0,
        videoBitrate: 12,
        videoUnit: 'mbps',
        audioBitrate: 384,
        audioUnit: 'kbps',
      }).result || null
    );
  };

  const copySummary = result
    ? [
        'YouTube Video File Size Estimate',
        `Duration: ${formatNumber(result.durationSeconds, 0)} seconds`,
        `Total Bitrate: ${result.totalBitrateMbps.toFixed(3)} Mbps (Video: ${result.videoBitrateMbps.toFixed(2)} Mbps + Audio: ${result.audioBitrateMbps.toFixed(3)} Mbps)`,
        `Estimated File Size: ${formatNumber(result.totalSizeMB, 2)} MB (${result.totalSizeGB.toFixed(3)} GB / ${result.totalSizeGiB.toFixed(3)} GiB)`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Bitrate-to-File-Size Formula"
      formulaExpression="File Size (MB) = Total Bitrate (Mbps) × Duration (Seconds) ÷ 8"
      formulaExplanation="Because there are 8 bits in 1 byte, dividing megabits per second (Mbps) by 8 yields megabytes per second (MB/s). Multiplying by total duration in seconds gives the estimated video file size in decimal megabytes (MB), along with decimal GB (÷ 1,000) and binary GiB (÷ 1,024³ bytes)."
      exampleCalculation={{
        inputs: [
          'Duration = 15 minutes (900 seconds)',
          'Video Bitrate = 12 Mbps (1080p 60fps)',
          'Audio Bitrate = 384 kbps (0.384 Mbps)',
        ],
        steps: [
          'Total Bitrate = 12 + 0.384 = 12.384 Mbps',
          'File Size (MB) = 12.384 × 900 ÷ 8 = 1,393.20 MB',
          'File Size (GB) = 1,393.20 ÷ 1,000 = 1.393 GB (1.298 GiB)',
        ],
        outcome: '1,393.20 MB (1.39 GB / 1.30 GiB)',
      }}
      howToUse={[
        'Enter your video’s duration in hours, minutes, and seconds.',
        'Pick a quick export quality preset (1080p, 1440p, 4K) or enter your custom video and audio bitrates.',
        'Select the matching bitrate unit (Mbps or kbps) for both video and audio streams.',
        'Click Estimate File Size to see MB, GB, GiB, and separate video vs. audio track sizes.',
      ]}
      faqs={[
        {
          question: 'Why do GB and GiB show slightly different numbers?',
          answer:
            'Decimal gigabytes (GB) use base-10 (1 GB = 1,000 MB), which storage manufacturers and networking specs use. Binary gibibytes (GiB) use base-2 (1 GiB = 1,024 MiB), which Windows File Explorer commonly reports as GB.',
        },
        {
          question: 'Why might my actual rendered MP4 differ slightly from the estimate?',
          answer:
            'Variable Bitrate (VBR) encoding allocates fewer bits to still scenes and more bits to high-motion scenes, plus MP4/MOV container overhead adds roughly 1–2%. Constant Bitrate (CBR) exports match this formula very closely.',
        },
        {
          question: 'Does frame rate directly change file size?',
          answer:
            'File size is governed by bitrate and duration. Higher frame rates (like 60fps vs 30fps) require higher bitrates to preserve visual clarity, which in turn increases file size.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
        >
          {/* Quick Presets */}
          <div>
            <span className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-2">
              Quick Bitrate Presets
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUALITY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-[#20242B] dark:text-[#F3F5F8] hover:border-[#E62117] hover:text-[#E62117] dark:hover:text-[#FF7770] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <span className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2">
              Video Duration
            </span>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="fs-hours"
                  className="block text-[11px] text-[#69717C] dark:text-[#9BA3B0] mb-1"
                >
                  Hours
                </label>
                <input
                  id="fs-hours"
                  type="number"
                  min="0"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
                />
              </div>
              <div>
                <label
                  htmlFor="fs-minutes"
                  className="block text-[11px] text-[#69717C] dark:text-[#9BA3B0] mb-1"
                >
                  Minutes
                </label>
                <input
                  id="fs-minutes"
                  type="number"
                  min="0"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
                />
              </div>
              <div>
                <label
                  htmlFor="fs-seconds"
                  className="block text-[11px] text-[#69717C] dark:text-[#9BA3B0] mb-1"
                >
                  Seconds
                </label>
                <input
                  id="fs-seconds"
                  type="number"
                  min="0"
                  value={seconds}
                  onChange={(e) => setSeconds(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
                />
              </div>
            </div>
          </div>

          {/* Video Bitrate */}
          <div>
            <label
              htmlFor="fs-vbit"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Video Bitrate
            </label>
            <div className="grid grid-cols-12 gap-2.5">
              <input
                id="fs-vbit"
                type="number"
                min="0"
                step="any"
                value={videoBitrate}
                onChange={(e) => setVideoBitrate(e.target.value)}
                className="col-span-8 h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
              />
              <select
                aria-label="Video bitrate unit"
                value={videoUnit}
                onChange={(e) => setVideoUnit(e.target.value as BitrateUnit)}
                className="col-span-4 h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
              >
                <option value="mbps">Mbps</option>
                <option value="kbps">kbps</option>
              </select>
            </div>
          </div>

          {/* Audio Bitrate */}
          <div>
            <label
              htmlFor="fs-abit"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Audio Bitrate
            </label>
            <div className="grid grid-cols-12 gap-2.5">
              <input
                id="fs-abit"
                type="number"
                min="0"
                step="any"
                value={audioBitrate}
                onChange={(e) => setAudioBitrate(e.target.value)}
                className="col-span-8 h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
              />
              <select
                aria-label="Audio bitrate unit"
                value={audioUnit}
                onChange={(e) => setAudioUnit(e.target.value as BitrateUnit)}
                className="col-span-4 h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
              >
                <option value="kbps">kbps</option>
                <option value="mbps">Mbps</option>
              </select>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFF4F2] dark:bg-[#2E1618] border border-[#E62117]/30 text-xs text-[#C81910] dark:text-[#FF8A84]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" />
              <span>Estimate File Size</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#141820] text-[#20242B] dark:text-[#F3F5F8] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Estimated Export File Size
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Accurate bits-to-bytes conversion across MB, GB, and GiB
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="p-5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                    Total Estimated Size
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                    {result.totalSizeMB >= 1000
                      ? `${result.totalSizeGB.toFixed(2)} GB`
                      : `${formatNumber(result.totalSizeMB, 2)} MB`}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                  Combined Bitrate: {result.totalBitrateMbps.toFixed(3)} Mbps
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">Megabytes (MB)</p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.totalSizeMB, 2)} MB
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">Decimal GB</p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.totalSizeGB.toFixed(3)} GB
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">Binary GiB (OS)</p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.totalSizeGiB.toFixed(3)} GiB
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#E9EAEE] dark:divide-[#242A36] rounded-xl border border-[#E9EAEE] dark:border-[#242A36] text-xs sm:text-sm">
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-[#69717C] dark:text-[#9BA3B0]">Video Track Portion</span>
                  <span className="font-mono font-semibold tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.videoSizeMB, 2)} MB ({result.videoBitrateMbps.toFixed(2)}{' '}
                    Mbps)
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-[#69717C] dark:text-[#9BA3B0]">Audio Track Portion</span>
                  <span className="font-mono font-semibold tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.audioSizeMB, 2)} MB ({result.audioBitrateMbps.toFixed(3)}{' '}
                    Mbps)
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-[#69717C] dark:text-[#9BA3B0]">Total Duration</span>
                  <span className="font-mono font-semibold tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.durationSeconds, 0)} seconds
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter a valid video duration and bitrate to estimate export file size.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
