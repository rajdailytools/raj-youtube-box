import React, { useEffect, useRef, useState } from 'react';
import { Info, Moon, Sun, Upload, X } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolById } from '../data/tools';

const DEFAULT_TITLE = 'How I Color Grade 4K Video in 5 Minutes (Beginner Guide)';
const DEFAULT_CHANNEL = 'Creator Studio';
const DEFAULT_DURATION = '11:42';

export const ThumbnailPreviewPage: React.FC = () => {
  const tool = getToolById('thumbnail-preview')!;
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [channelName, setChannelName] = useState(DEFAULT_CHANNEL);
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  const [previewDark, setPreviewDark] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setFileName(file.name);
    const img = new window.Image();
    img.onload = () => setDimensions({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = url;
  };

  const clearImage = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(null);
    setFileName('');
    setDimensions(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const renderThumbGraphic = (sizeClass: string, badgeClass = 'text-[11px] px-1.5 py-0.5') => (
    <div className={`relative w-full aspect-video rounded-xl overflow-hidden bg-[#171717] ${sizeClass}`}>
      {imageUrl ? (
        <img src={imageUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#262626] via-[#171717] to-[#B91C1C]/70 text-white p-4 text-center">
          <span className="text-[11px] font-mono uppercase tracking-wider text-white/75">
            Sample 16:9 Canvas
          </span>
          <span className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-tight leading-tight">
            UPLOAD YOUR THUMBNAIL
          </span>
          <span className="mt-1 text-xs text-white/80">1280 × 720 recommended</span>
        </div>
      )}
      <span
        className={`absolute bottom-1.5 right-1.5 rounded bg-black/85 text-white font-mono font-semibold tabular-nums ${badgeClass}`}
      >
        {duration || '0:00'}
      </span>
    </div>
  );

  const surfaceCls = previewDark
    ? 'bg-[#0F0F0F] text-[#F1F1F1] border-[#262626]'
    : 'bg-white text-[#0F0F0F] border-[#E5E7EB]';
  const mutedCls = previewDark ? 'text-[#AAAAAA]' : 'text-[#606060]';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Local Browser Preview Specifications"
      formulaExpression="Recommended: 1280 × 720 px (16:9)  ·  Safe Area: Avoid bottom-right timestamp corner"
      formulaExplanation="Viewers encounter thumbnails at very different scales—large on desktop home feeds, compact on suggested sidebars, and tightly wrapped on mobile screens. Previewing your exact image across all three layouts helps catch unreadable text or graphics covered by the video duration badge."
      exampleCalculation={{
        inputs: ['Local JPG, PNG, WebP, or GIF image', 'Draft video title + duration badge'],
        steps: [
          'Load the selected file in memory using URL.createObjectURL (zero server upload).',
          'Render side-by-side cards simulating Home Feed, Suggested Sidebar, and Mobile Feed.',
          'Toggle preview surface between Light and Dark YouTube themes.',
        ],
        outcome: 'Instant visual legibility check before uploading to YouTube Studio',
      }}
      howToUse={[
        'Click Upload Thumbnail to select a local image (nothing leaves your device).',
        'Type your planned video title, channel name, and duration timestamp.',
        'Switch between Light and Dark preview modes to check contrast in both themes.',
        'Inspect whether the bottom-right duration badge covers any key text or face in your thumbnail.',
      ]}
      faqs={[
        {
          question: 'Is my unpublished thumbnail uploaded to any server?',
          answer:
            'No. This previewer uses browser-local Blob URLs exclusively. Your image stays on your device and is cleared as soon as you refresh or remove it.',
        },
        {
          question: 'Why does my thumbnail look cramped on the sidebar view?',
          answer:
            'The desktop Up Next sidebar shrinks thumbnails to roughly 168px wide. If text is unreadable there, simplify the design to fewer words and higher contrast.',
        },
        {
          question: 'What if I want to verify exact file size and 2MB limits?',
          answer:
            'Pair this previewer with our YouTube Thumbnail Size Checker tool to inspect exact byte size, pixel ratio, and format compliance.',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-4 space-y-2">
              <span className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Thumbnail Image (Local Only)
              </span>
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => handleFile(e.target.files?.[0])}
                className="sr-only"
                id="thumb-preview-file"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="thumb-preview-file"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF0033] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>{imageUrl ? 'Replace Image' : 'Upload Thumbnail'}</span>
                </label>
                {imageUrl && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              {fileName && (
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate font-mono">
                  {fileName} {dimensions ? `· ${dimensions.w}×${dimensions.h}px` : ''}
                </p>
              )}
            </div>

            <div className="lg:col-span-4">
              <label htmlFor="tp-title" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Draft Title
              </label>
              <input
                id="tp-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tp-channel" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Channel
              </label>
              <input
                id="tp-channel"
                type="text"
                value={channelName}
                onChange={(e) => setChannelName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm focus:border-[#FF0033] outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="tp-dur" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Duration
              </label>
              <input
                id="tp-dur"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="11:42"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E5E7EB] dark:border-[#262626] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              <Info className="w-4 h-4 text-[#FF0033] shrink-0" />
              <span>Preview mockup uses neutral labels—your image is processed strictly inside your browser.</span>
            </div>
            <button
              type="button"
              onClick={() => setPreviewDark((v) => !v)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 transition-colors"
            >
              {previewDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{previewDark ? 'Switch to Light Feed' : 'Switch to Dark Feed'}</span>
            </button>
          </div>
        </div>

        {/* Feed Mockup Surfaces */}
        <div className={`rounded-2xl border p-6 sm:p-7 transition-colors ${surfaceCls}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Desktop Home Feed */}
            <div className="lg:col-span-5">
              <p className={`text-xs font-semibold uppercase tracking-wide mb-3 ${mutedCls}`}>
                Desktop Home Feed
              </p>
              <div className="max-w-[360px]">
                {renderThumbGraphic('')}
                <div className="flex items-start gap-3 mt-3">
                  <div className="w-9 h-9 rounded-full bg-[#FF0033] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {(channelName || 'C').charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug line-clamp-2">
                      {title || 'Untitled Video'}
                    </h3>
                    <p className={`text-xs mt-1 ${mutedCls}`}>
                      {channelName || 'Channel'}
                    </p>
                    <p className={`text-xs ${mutedCls}`}>Sample Feed Layout</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggested Sidebar */}
            <div className="lg:col-span-4">
              <p className={`text-xs font-semibold uppercase tracking-wide mb-3 ${mutedCls}`}>
                Suggested Sidebar (Compact)
              </p>
              <div className="flex items-start gap-3 max-w-[360px]">
                <div className="w-[132px] min-[390px]:w-[168px] shrink-0">
                  {renderThumbGraphic('rounded-lg', 'text-[10px] px-1 py-0.5')}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[13px] font-semibold leading-snug line-clamp-2">
                    {title || 'Untitled Video'}
                  </h3>
                  <p className={`text-[11px] mt-1 truncate ${mutedCls}`}>
                    {channelName || 'Channel'}
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Feed */}
            <div className="lg:col-span-3">
              <p className={`text-xs font-semibold uppercase tracking-wide mb-3 ${mutedCls}`}>
                Mobile App View
              </p>
              <div className={`max-w-[260px] rounded-2xl border p-2.5 ${previewDark ? 'border-[#303030] bg-[#000000]' : 'border-[#E5E7EB] bg-[#FAFAFA]'}`}>
                {renderThumbGraphic('rounded-lg', 'text-[10px] px-1 py-0.5')}
                <div className="flex items-start gap-2.5 mt-2.5 px-1 pb-1">
                  <div className="w-7 h-7 rounded-full bg-[#FF0033] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {(channelName || 'C').charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold leading-snug line-clamp-2">
                      {title || 'Untitled Video'}
                    </h3>
                    <p className={`text-[11px] mt-0.5 truncate ${mutedCls}`}>
                      {channelName || 'Channel'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
