import React, { useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolById } from '../data/tools';

export const ThumbnailSafeAreaPage: React.FC = () => {
  const tool = getToolById('thumbnail-safe-area')!;
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [showTimestamp, setShowTimestamp] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showHoverIcons, setShowHoverIcons] = useState(false);

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Thumbnail Safe-Zone Overlays"
      formulaExpression="Keep key text & faces away from the bottom-right 22% × 18% duration badge zone"
      formulaExplanation="YouTube automatically draws a dark timestamp pill in the bottom-right corner and optional Watch Later / Queue icons in the top-right on hover. Checking overlays locally prevents covered numbers or faces."
      exampleCalculation={{
        inputs: ['Thumbnail = 1280 × 720 px (16:9)'],
        steps: ['Enable Timestamp Badge + Rule-of-Thirds Grid', 'Ensure text stops left of the duration pill'],
        outcome: 'Clear, unobstructed thumbnail text on desktop and mobile',
      }}
      howToUse={[
        'Choose your thumbnail image locally in the browser.',
        'Toggle the Duration Timestamp, Rule-of-Thirds Grid, and Hover Icons overlays.',
        'Adjust your design if any key word or focal point touches the red danger zone.',
      ]}
      faqs={[
        {
          question: 'Does this upload my thumbnail to a server?',
          answer: 'Never. The image stays strictly in your browser memory.',
        },
      ]}
    >
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-neon-red text-xs font-bold cursor-pointer">
              <ImagePlus className="w-4 h-4" />
              <span>Choose Thumbnail</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setImgUrl(URL.createObjectURL(f));
                }}
              />
            </label>
            {imgUrl && (
              <button type="button" onClick={() => setImgUrl(null)} className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs text-[#475569] dark:text-[#CBD5E1]">
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0F172A] dark:text-[#CBD5E1]">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showTimestamp} onChange={(e) => setShowTimestamp(e.target.checked)} className="accent-[#FF0033]" />
              Timestamp Pill
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} className="accent-[#00C8FF]" />
              Rule of Thirds
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showHoverIcons} onChange={(e) => setShowHoverIcons(e.target.checked)} className="accent-[#A020F0]" />
              Hover Icons
            </label>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-white/15 flex items-center justify-center">
            {imgUrl ? (
              <img src={imgUrl} alt="Thumbnail safe area check" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center px-6 text-[#CBD5E1]">
                <p className="text-sm font-semibold">Select a 1280×720 thumbnail to inspect overlays</p>
                <p className="text-xs mt-1 text-[#CBD5E1]/65">Simulated YouTube UI badges are shown below</p>
              </div>
            )}

            {showGrid && (
              <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="border border-[#00C8FF]/45" />
                ))}
              </div>
            )}

            {showHoverIcons && (
              <div className="absolute top-3 right-3 flex flex-col gap-1.5 pointer-events-none">
                <div className="w-8 h-8 rounded bg-black/80 text-white text-[10px] font-bold flex items-center justify-center border border-white/20">
                  WL
                </div>
                <div className="w-8 h-8 rounded bg-black/80 text-white text-[10px] font-bold flex items-center justify-center border border-white/20">
                  +Q
                </div>
              </div>
            )}

            {showTimestamp && (
              <>
                <div className="absolute bottom-0 right-0 w-[22%] h-[18%] border-t-2 border-l-2 border-dashed border-[#FF1744] bg-[#FF0033]/18 pointer-events-none flex items-start justify-start p-1">
                  <span className="text-[9px] font-mono font-bold text-white bg-[#FF0033]/85 px-1 rounded">Danger Zone</span>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/85 text-white font-mono text-xs sm:text-sm font-bold tracking-wide pointer-events-none">
                  12:48
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
