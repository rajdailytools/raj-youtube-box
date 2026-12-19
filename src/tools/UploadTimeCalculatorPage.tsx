import React, { useMemo, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateUploadTime,
  type FileSizeUnit,
  type SpeedUnit,
} from '../utils/generators';

export const UploadTimeCalculatorPage: React.FC = () => {
  const tool = getToolById('upload-time')!;
  const [fileSize, setFileSize] = useState('2.5');
  const [sizeUnit, setSizeUnit] = useState<FileSizeUnit>('GB');
  const [uploadSpeed, setUploadSpeed] = useState('25');
  const [speedUnit, setSpeedUnit] = useState<SpeedUnit>('Mbps');
  const [overhead, setOverhead] = useState('15');

  const calc = useMemo(
    () =>
      calculateUploadTime({
        fileSize: Number(fileSize),
        sizeUnit,
        uploadSpeed: Number(uploadSpeed),
        speedUnit,
        overheadPercent: Number(overhead),
      }),
    [fileSize, sizeUnit, uploadSpeed, speedUnit, overhead]
  );

  const handleReset = () => {
    setFileSize('2.5');
    setSizeUnit('GB');
    setUploadSpeed('25');
    setSpeedUnit('Mbps');
    setOverhead('15');
  };

  const summary = calc.result
    ? `File: ${fileSize} ${sizeUnit} | Speed: ${uploadSpeed} ${speedUnit} (${overhead}% overhead) | Effective: ${calc.result.effectiveSpeedMbps.toFixed(1)} Mbps | Estimated Upload Time: ${calc.result.formattedTime}`
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Upload Time Formula"
      formulaExpression="Upload Seconds = (File Size in MB × 8) ÷ Effective Upload Speed (Mbps)"
      formulaExplanation="Internet speeds are typically advertised in megabits per second (Mbps), while file sizes appear in megabytes (MB) or gigabytes (GB). Multiplying decimal MB by 8 converts bytes to bits, and subtracting a network overhead buffer accounts for TCP/HTTPS headers and Wi-Fi variance."
      exampleCalculation={{
        inputs: ['File Size = 2.5 GB (2,500 MB = 20,000 Mb)', 'Upload Speed = 25 Mbps', 'Overhead = 15%'],
        steps: [
          'Effective Speed = 25 × (1 − 0.15) = 21.25 Mbps',
          'Upload Time = 20,000 ÷ 21.25 ≈ 941 seconds (0h 15m 41s)',
        ],
        outcome: '~15 minutes 41 seconds estimated transfer time',
      }}
      howToUse={[
        'Enter your exported video file size and choose MB or GB.',
        'Input your internet upload speed (not download speed) in Mbps or MB/s.',
        'Keep the 10%–20% protocol overhead buffer for realistic real-world estimates.',
        'Remember to allow extra time afterward for YouTube’s HD/4K processing queue.',
      ]}
      faqs={[
        {
          question: 'What is the difference between Mbps and MB/s?',
          answer:
            'Mbps stands for megabits per second (used by internet providers and speed tests). MB/s stands for megabytes per second (used by file managers). 1 MB/s equals 8 Mbps.',
        },
        {
          question: 'Does this estimate include YouTube HD or 4K processing time?',
          answer:
            'No. This tool estimates file transfer time from your device to YouTube’s servers. After upload finishes, YouTube processes SD, HD, and 4K versions separately.',
        },
        {
          question: 'Why should I leave a protocol overhead percentage?',
          answer:
            'Real-world uploads rarely hit 100% of a headline speed test due to encryption, routing overhead, and background network traffic.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div>
            <label htmlFor="ut-size" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Video File Size
            </label>
            <div className="flex gap-2">
              <input
                id="ut-size"
                type="number"
                step="any"
                min={0.01}
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
              <select
                value={sizeUnit}
                onChange={(e) => setSizeUnit(e.target.value as FileSizeUnit)}
                aria-label="File size unit"
                className="w-24 px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm font-semibold focus:border-[#FF0033] outline-none"
              >
                <option value="GB">GB</option>
                <option value="MB">MB</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="ut-speed" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Internet Upload Speed
            </label>
            <div className="flex gap-2">
              <input
                id="ut-speed"
                type="number"
                step="any"
                min={0.1}
                value={uploadSpeed}
                onChange={(e) => setUploadSpeed(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
              <select
                value={speedUnit}
                onChange={(e) => setSpeedUnit(e.target.value as SpeedUnit)}
                aria-label="Upload speed unit"
                className="w-24 px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm font-semibold focus:border-[#FF0033] outline-none"
              >
                <option value="Mbps">Mbps</option>
                <option value="MBps">MB/s</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="ut-overhead" className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Network Overhead Buffer
              </label>
              <span className="font-mono text-xs font-semibold text-[#FF0033] tabular-nums">{overhead}%</span>
            </div>
            <input
              id="ut-overhead"
              type="range"
              min={0}
              max={50}
              step={5}
              value={overhead}
              onChange={(e) => setOverhead(e.target.value)}
              className="w-full accent-[#FF0033]"
            />
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">Estimated Upload Duration</h2>
            <CopyButton text={summary} label="Copy" />
          </div>

          {calc.error ? (
            <p className="text-sm text-[#B91C1C] dark:text-[#FF4D6A] font-medium">{calc.error}</p>
          ) : calc.result ? (
            <>
              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 text-center">
                <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF]">Transfer Time</p>
                <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-mono text-[#FF0033] tabular-nums">
                  {calc.result.formattedTime}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Effective Speed</p>
                  <p className="mt-1 font-mono font-bold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {calc.result.effectiveSpeedMbps.toFixed(2)} Mbps
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Total Minutes</p>
                  <p className="mt-1 font-mono font-bold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {calc.result.totalMinutes.toFixed(1)} min
                  </p>
                </div>
              </div>
            </>
          ) : null}

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>Actual upload speed may vary with Wi-Fi congestion, router load, and ISP throttling.</p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
