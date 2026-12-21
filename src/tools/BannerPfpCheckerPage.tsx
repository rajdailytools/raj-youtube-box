import React, { useState } from 'react';
import { CheckCircle2, ImagePlus, RotateCcw, AlertTriangle } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolById } from '../data/tools';

interface LoadedImg {
  url: string;
  width: number;
  height: number;
  sizeMB: number;
  name: string;
}

export const BannerPfpCheckerPage: React.FC = () => {
  const tool = getToolById('banner-pfp-checker')!;
  const [banner, setBanner] = useState<LoadedImg | null>(null);
  const [pfp, setPfp] = useState<LoadedImg | null>(null);
  const [showOverlay, setShowOverlay] = useState(true);

  const loadFile = (file: File, setter: (v: LoadedImg) => void) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setter({
        url,
        width: img.naturalWidth,
        height: img.naturalHeight,
        sizeMB: file.size / (1024 * 1024),
        name: file.name,
      });
    };
    img.src = url;
  };

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="YouTube Channel Art Specifications"
      formulaExpression="Banner: 2560×1440 px · Safe Zone (All Devices): 1546×423 px · Avatar: 800×800 px"
      formulaExplanation="YouTube displays the full 2560×1440 banner on TVs, a wide middle band on desktop (2560×423), and only the central 1546×423 area on mobile phones. Profile pictures are cropped into a circle."
      exampleCalculation={{
        inputs: ['Channel Banner = 2560 × 1440 px (JPG/PNG)', 'Max Banner Size = 6 MB'],
        steps: ['Center logo & text inside 1546 × 423 px (60.4% width × 29.4% height)', 'Test avatar inside circular crop mask'],
        outcome: 'Zero cropped text across Mobile, Desktop, and TV',
      }}
      howToUse={[
        'Select your channel banner image locally (nothing is uploaded to a server).',
        'Toggle the safe-zone guide overlay to inspect Mobile, Desktop, and TV visible bounds.',
        'Optionally select your profile picture to preview the circular crop and tiny comment size.',
      ]}
      faqs={[
        {
          question: 'Are my banner or avatar images uploaded anywhere?',
          answer: 'No. Previews are rendered strictly inside your browser using local object URLs.',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="glass-panel rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Channel Banner Safe-Zone Preview (2560×1440)</h2>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/75">Runs 100% locally in your browser · Max recommended 6 MB</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-neon-red text-xs font-bold cursor-pointer">
                <ImagePlus className="w-4 h-4" />
                <span>Choose Banner</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) loadFile(f, setBanner);
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => setShowOverlay((s) => !s)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-xs font-semibold text-[#0F172A] dark:text-white"
              >
                {showOverlay ? 'Hide Guides' : 'Show Guides'}
              </button>
              {banner && (
                <button
                  type="button"
                  onClick={() => setBanner(null)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs text-[#475569] dark:text-[#CBD5E1]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-white/15 flex items-center justify-center">
            {banner ? (
              <img src={banner.url} alt="Channel banner preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center px-6 text-[#CBD5E1]">
                <p className="text-sm font-semibold">Upload a 2560×1440 banner to test safe areas</p>
                <p className="text-xs mt-1 text-[#CBD5E1]/65">Safe guide overlays appear immediately below</p>
              </div>
            )}

            {showOverlay && (
              <>
                {/* Desktop strip: 423/1440 = 29.375% height centered */}
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[29.4%] border-y-2 border-dashed border-[#00C8FF] bg-[#00C8FF]/10 pointer-events-none flex items-start justify-end px-2 py-0.5"
                >
                  <span className="text-[10px] font-mono font-bold text-[#00F5FF] bg-[#050711]/75 px-1.5 rounded">
                    Desktop 2560×423
                  </span>
                </div>
                {/* All-device safe zone: 1546/2560 = 60.4% width, 423/1440 = 29.4% height */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60.4%] h-[29.4%] border-2 border-[#FF1744] bg-[#FF0033]/12 pointer-events-none flex items-center justify-center"
                >
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-white bg-[#FF0033]/90 px-2.5 py-0.5 rounded-full shadow">
                    All-Device Safe Zone (1546×423)
                  </span>
                </div>
              </>
            )}
          </div>

          {banner && (
            <div className="flex flex-wrap gap-3 text-xs">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono ${banner.width >= 2048 && banner.height >= 1152 ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/35' : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/35'}`}>
                {banner.width >= 2048 && banner.height >= 1152 ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                {banner.width} × {banner.height} px
              </span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono ${banner.sizeMB <= 6 ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/35' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/35'}`}>
                {banner.sizeMB.toFixed(2)} MB {banner.sizeMB <= 6 ? '(≤ 6 MB OK)' : '(Over 6 MB limit)'}
              </span>
            </div>
          )}
        </div>

        {/* Profile Picture Circular Crop Preview */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Profile Picture Circular Crop Test (800×800)</h2>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]/75">Verify readability across channel page, feed, and comment sizes</p>
            </div>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#00C8FF]/60 bg-[#00C8FF]/10 text-[#0284C7] dark:text-[#00F5FF] text-xs font-bold cursor-pointer hover:bg-[#00C8FF]/20 transition-colors">
              <ImagePlus className="w-4 h-4" />
              <span>Choose Avatar</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) loadFile(f, setPfp);
                }}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-end gap-8 pt-2">
            {[
              { label: 'Channel (128px)', cls: 'w-32 h-32' },
              { label: 'Mobile (64px)', cls: 'w-16 h-16' },
              { label: 'Feed (40px)', cls: 'w-10 h-10' },
              { label: 'Comment (28px)', cls: 'w-7 h-7' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <div className={`${s.cls} rounded-full overflow-hidden border-2 border-[#A020F0]/60 bg-slate-800 flex items-center justify-center shadow-[0_0_16px_rgba(160,32,240,0.35)]`}>
                  {pfp ? (
                    <img src={pfp.url} alt={s.label} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[10px] font-bold text-[#CBD5E1]/60">PFP</span>
                  )}
                </div>
                <span className="text-[11px] font-mono text-[#475569] dark:text-[#CBD5E1]/80">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
