import React, { useMemo, useState } from 'react';
import { Lock, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { calculateAspectRatio } from '../utils/generators';

const PRESETS = [
  { label: '16:9 HD (1920×1080)', w: 1920, h: 1080 },
  { label: '16:9 Thumbnail (1280×720)', w: 1280, h: 720 },
  { label: '16:9 4K (3840×2160)', w: 3840, h: 2160 },
  { label: '9:16 Shorts (1080×1920)', w: 1080, h: 1920 },
  { label: '1:1 Square (1080×1080)', w: 1080, h: 1080 },
  { label: '4:3 Classic (1440×1080)', w: 1440, h: 1080 },
  { label: '21:9 Cinema (2560×1080)', w: 2560, h: 1080 },
];

export const AspectRatioCalculatorPage: React.FC = () => {
  const tool = getToolById('aspect-ratio')!;
  const [width, setWidth] = useState('1920');
  const [height, setHeight] = useState('1080');
  const [scaleTargetWidth, setScaleTargetWidth] = useState('1280');

  const analysis = useMemo(
    () => calculateAspectRatio(Number(width), Number(height)),
    [width, height]
  );

  const scaledHeight = useMemo(() => {
    const w = Number(width);
    const h = Number(height);
    const tw = Number(scaleTargetWidth);
    if (!Number.isFinite(w) || !Number.isFinite(h) || !Number.isFinite(tw) || w <= 0 || h <= 0 || tw <= 0) {
      return null;
    }
    return Math.round((tw * h) / w);
  }, [width, height, scaleTargetWidth]);

  const handleReset = () => {
    setWidth('1920');
    setHeight('1080');
    setScaleTargetWidth('1280');
  };

  const summary = analysis.result
    ? `${analysis.result.width}×${analysis.result.height} | Ratio: ${analysis.result.simplified} (${analysis.result.decimal.toFixed(3)}:1) | ${analysis.result.orientation} | Match: ${analysis.result.matchedPreset}`
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Aspect Ratio & Scaling Formula"
      formulaExpression="Simplified Ratio = (W ÷ GCD) : (H ÷ GCD)   ·   Scaled Height = (Target Width × H) ÷ W"
      formulaExplanation="Dividing pixel width and height by their greatest common divisor (GCD) produces the exact simplified aspect ratio. When resizing thumbnails, Shorts frames, or exported timelines, proportional scaling keeps footage distortion-free."
      exampleCalculation={{
        inputs: ['Original Width = 1920 px', 'Original Height = 1080 px', 'Target Width = 1280 px'],
        steps: [
          'GCD(1920, 1080) = 120 → Ratio = 16:9',
          'Scaled Height = (1280 × 1080) ÷ 1920 = 720 px',
        ],
        outcome: '16:9 ratio · 1280 × 720 px scaled thumbnail size',
      }}
      howToUse={[
        'Click a common YouTube preset or enter any custom pixel width and height.',
        'View the simplified aspect ratio, decimal value, orientation, and closest YouTube format match.',
        'Use the Proportional Scaler below to find the exact matching height for a new target width.',
      ]}
      faqs={[
        {
          question: 'What aspect ratio should I use for YouTube Shorts?',
          answer:
            'YouTube Shorts are designed for vertical 9:16 video, typically exported at 1080 × 1920 pixels. Square (1:1) video can also qualify, though 9:16 fills the mobile screen best.',
        },
        {
          question: 'What is the ideal YouTube thumbnail ratio and resolution?',
          answer:
            'Use a 16:9 landscape ratio at 1280 × 720 pixels (minimum width 640 px) to ensure sharp display across desktop, TV, and mobile screens.',
        },
        {
          question: 'Why did my custom dimensions simplify to an unusual ratio?',
          answer:
            'If width and height are not exact multiples of standard factors (for example 1280×721), the mathematical GCD ratio will show larger numbers. Use the decimal ratio to see how close it sits to 16:9 (1.778) or 9:16 (0.563).',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="ar-w" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Width (px)
              </label>
              <input
                id="ar-w"
                type="number"
                min={1}
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="ar-h" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Height (px)
              </label>
              <input
                id="ar-h"
                type="number"
                min={1}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF] mb-2">Quick YouTube Presets</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setWidth(String(p.w));
                    setHeight(String(p.h));
                  }}
                  className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#262626] text-xs font-medium text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033] hover:text-[#FF0033] transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#262626] space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <Lock className="w-4 h-4 text-[#FF0033]" />
              <span>Proportional Scaler</span>
            </div>
            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <label htmlFor="ar-tw" className="block text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                  Target Width (px)
                </label>
                <input
                  id="ar-tw"
                  type="number"
                  min={1}
                  value={scaleTargetWidth}
                  onChange={(e) => setScaleTargetWidth(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
                />
              </div>
              <div className="rounded-xl bg-[#F5F5F5] dark:bg-[#0B0B0F] border border-[#E5E7EB] dark:border-[#262626] px-3.5 py-2.5">
                <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">Matching Height</p>
                <p className="font-mono text-sm font-bold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                  {scaledHeight !== null ? `${scaledHeight} px` : '—'}
                </p>
              </div>
            </div>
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
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">Aspect Ratio Result</h2>
            <CopyButton text={summary} label="Copy Result" />
          </div>

          {analysis.error ? (
            <p className="text-sm text-[#B91C1C] dark:text-[#FF4D6A] font-medium">{analysis.error}</p>
          ) : analysis.result ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Simplified Ratio</p>
                  <p className="mt-1 text-2xl font-extrabold font-mono text-[#FF0033] tabular-nums">
                    {analysis.result.simplified}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Decimal Ratio</p>
                  <p className="mt-1 text-2xl font-extrabold font-mono text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {analysis.result.decimal.toFixed(3)}:1
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4 text-sm space-y-1">
                <p className="text-[#171717] dark:text-[#F5F5F5]">
                  Orientation: <span className="font-semibold">{analysis.result.orientation}</span>
                </p>
                <p className="text-[#171717] dark:text-[#F5F5F5]">
                  Closest Format: <span className="font-semibold text-[#FF0033] dark:text-[#FF4D6A]">{analysis.result.matchedPreset}</span>
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-5 flex flex-col items-center justify-center min-h-[160px]">
                <div
                  className="bg-[#FF0033]/12 border-2 border-[#FF0033] rounded-lg flex items-center justify-center font-mono text-xs font-bold text-[#FF0033] tabular-nums"
                  style={{
                    width: analysis.result.decimal >= 1 ? '180px' : `${Math.max(48, Math.round(130 * analysis.result.decimal))}px`,
                    height: analysis.result.decimal >= 1 ? `${Math.max(40, Math.round(180 / analysis.result.decimal))}px` : '130px',
                  }}
                >
                  {analysis.result.simplified}
                </div>
                <p className="mt-3 text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                  {analysis.result.width} × {analysis.result.height} px
                </p>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </ToolPageLayout>
  );
};
