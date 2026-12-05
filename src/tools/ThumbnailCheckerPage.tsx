import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  RotateCcw,
  ShieldCheck,
  Upload,
  XCircle,
} from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  inspectThumbnailMetrics,
  type ThumbnailCheckConfig,
  type ThumbnailInspection,
} from '../utils/calculators';

const DEFAULT_CONFIG: ThumbnailCheckConfig = {
  minWidth: 1280,
  minHeight: 720,
  targetRatioWidth: 16,
  targetRatioHeight: 9,
  maxFileSizeMB: 2,
  allowedFormats: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
};

interface UploadedImageMeta {
  fileName: string;
  width: number;
  height: number;
  fileSizeBytes: number;
  mimeType: string;
  previewUrl: string;
}

export const ThumbnailCheckerPage: React.FC = () => {
  const tool = getToolById('thumbnail-checker')!;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [config, setConfig] = useState<ThumbnailCheckConfig>(DEFAULT_CONFIG);
  const [imageMeta, setImageMeta] = useState<UploadedImageMeta | null>(null);
  const [inspection, setInspection] = useState<ThumbnailInspection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Re-evaluate automatically when configurable thresholds change
  useEffect(() => {
    if (imageMeta) {
      setInspection(
        inspectThumbnailMetrics(
          imageMeta.fileName,
          imageMeta.width,
          imageMeta.height,
          imageMeta.fileSizeBytes,
          imageMeta.mimeType,
          config
        )
      );
    }
  }, [imageMeta, config]);

  // Cleanup object URL on unmount or replace
  useEffect(() => {
    return () => {
      if (imageMeta?.previewUrl && imageMeta.previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(imageMeta.previewUrl);
      }
    };
  }, [imageMeta]);

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Please choose a valid image file (JPG, PNG, WebP, or GIF).');
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      const nextMeta: UploadedImageMeta = {
        fileName: file.name,
        width: img.naturalWidth,
        height: img.naturalHeight,
        fileSizeBytes: file.size,
        mimeType: file.type,
        previewUrl: objectUrl,
      };
      setImageMeta(nextMeta);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setError('Unable to read image dimensions. The file may be corrupted or unsupported.');
    };
    img.src = objectUrl;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const generateSampleThumbnail = () => {
    setError(null);
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1280, 720);
    grad.addColorStop(0, '#E62117');
    grad.addColorStop(1, '#FF7770');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 720);

    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.arc(1060, 170, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 68px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SAMPLE 1280 × 720', 96, 330);
    ctx.font = '500 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('16:9 Local Browser Test Thumbnail — RajYouTubeBox', 96, 405);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const previewUrl = URL.createObjectURL(blob);
        setImageMeta({
          fileName: 'sample-youtube-thumbnail-1280x720.jpg',
          width: 1280,
          height: 720,
          fileSizeBytes: blob.size,
          mimeType: 'image/jpeg',
          previewUrl,
        });
      },
      'image/jpeg',
      0.9
    );
  };

  const handleReset = () => {
    setImageMeta(null);
    setInspection(null);
    setConfig(DEFAULT_CONFIG);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const copySummary = inspection
    ? [
        'YouTube Thumbnail Inspection Report',
        `File: ${inspection.fileName}`,
        `Dimensions: ${inspection.width} × ${inspection.height} px`,
        `Aspect Ratio: ${inspection.simplifiedRatio} (${inspection.decimalRatio.toFixed(2)}:1)`,
        `Format: ${inspection.formatLabel}`,
        `File Size: ${inspection.fileSizeKB.toFixed(1)} KB (${inspection.fileSizeMB.toFixed(2)} MB)`,
        `Overall Status: ${inspection.checks.allPass ? 'Meets all configured checks' : 'Needs adjustments'}`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Aspect Ratio & Dimension Checks"
      formulaExpression="Aspect Ratio = (Width ÷ GCD) : (Height ÷ GCD)  |  Size (MB) = Bytes ÷ 1,048,576"
      formulaExplanation="The checker reads your image's natural pixel width and height directly in your browser, simplifies the ratio using the Greatest Common Divisor (GCD), and validates resolution, aspect ratio tolerance (±0.03), file size, and format against your configured standards."
      exampleCalculation={{
        inputs: [
          'Image Resolution = 1280 × 720 pixels',
          'File Size = 420 KB (0.41 MB)',
          'Format = JPG',
        ],
        steps: [
          'GCD(1280, 720) = 80',
          'Simplified Ratio = (1280 ÷ 80) : (720 ÷ 80) = 16:9 (1.78:1)',
          'Checks: 1280×720 ≥ 1280×720 (Pass), 16:9 matches target (Pass), 0.41 MB ≤ 2 MB (Pass)',
        ],
        outcome: 'Meets standard 16:9 HD YouTube thumbnail recommendations',
      }}
      howToUse={[
        'Drag and drop your thumbnail image into the upload box, or click Choose Image File to browse your device.',
        'Alternatively, click Load Sample 1280×720 Image to test how the checker inspects an image locally.',
        'Adjust the configurable recommendation thresholds (minimum width, height, target aspect ratio, or max file size) if your workflow uses custom specs.',
        'Review the instant pass/fail breakdown and copy the inspection report if sharing feedback with an editor or designer.',
      ]}
      faqs={[
        {
          question: 'Is my thumbnail uploaded to RajYouTubeBox servers?',
          answer:
            'No. Every image is read locally inside your browser using HTML5 File and Image APIs. Nothing is uploaded, stored, or transmitted over the network.',
        },
        {
          question: 'What is the standard YouTube thumbnail size and aspect ratio?',
          answer:
            'YouTube commonly recommends 1280 × 720 pixels (minimum width 640px), a 16:9 aspect ratio, a file size under 2 MB, and standard formats such as JPG, PNG, or GIF. You can customize any of these thresholds right inside the tool.',
        },
        {
          question: 'Why does a 1920 × 1080 thumbnail also pass?',
          answer:
            '1920 × 1080 has the exact same 16:9 aspect ratio as 1280 × 720 and exceeds the minimum 1280 × 720 pixel target. As long as the file size stays under the maximum limit (such as 2 MB), Full HD thumbnails work smoothly.',
        },
      ]}
    >
      <div className="space-y-6">
        {/* Privacy Guarantee Line */}
        <div className="flex items-center gap-2.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
          <span>
            <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
              100% Local Processing:
            </strong>{' '}
            Images are checked privately inside your browser and are never uploaded to any server.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload + Configurable Criteria */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                  dragActive
                    ? 'border-[#E62117] bg-[#FFF4F2] dark:bg-[#2B1719]'
                    : 'border-[#D9DCE3] dark:border-[#2F3748] bg-[#F8F9FB] dark:bg-[#141820]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="thumbnail-file-input"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center mx-auto mb-3">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                  Drop your thumbnail image here
                </p>
                <p className="mt-1 text-xs text-[#69717C] dark:text-[#9BA3B0]">
                  Supports JPG, PNG, WebP, and GIF
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <label
                    htmlFor="thumbnail-file-input"
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Choose Image File</span>
                  </label>
                  <button
                    type="button"
                    onClick={generateSampleThumbnail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#1A1F29] text-xs font-semibold text-[#20242B] dark:text-[#F3F5F8] hover:border-[#E62117]/50 transition-colors whitespace-nowrap"
                  >
                    <span>Load Sample 1280×720</span>
                  </button>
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

              {/* Configurable Recommendation Targets */}
              <div className="pt-4 border-t border-[#E9EAEE] dark:border-[#242A36] space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold text-[#20242B] dark:text-[#F3F5F8]">
                    Configurable Recommendations
                  </h2>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#69717C] hover:text-[#E62117] dark:hover:text-[#FF7770]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cfg-min-w"
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Min Width (px)
                    </label>
                    <input
                      id="cfg-min-w"
                      type="number"
                      min="1"
                      value={config.minWidth}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          minWidth: Math.max(1, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full h-9 px-3 rounded-lg bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cfg-min-h"
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Min Height (px)
                    </label>
                    <input
                      id="cfg-min-h"
                      type="number"
                      min="1"
                      value={config.minHeight}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          minHeight: Math.max(1, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full h-9 px-3 rounded-lg bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cfg-max-mb"
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Max Size (MB)
                    </label>
                    <input
                      id="cfg-max-mb"
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={config.maxFileSizeMB}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          maxFileSizeMB: Math.max(0.1, Number(e.target.value) || 0.1),
                        }))
                      }
                      className="w-full h-9 px-3 rounded-lg bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cfg-ratio"
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Target Aspect Ratio
                    </label>
                    <select
                      id="cfg-ratio"
                      value={`${config.targetRatioWidth}:${config.targetRatioHeight}`}
                      onChange={(e) => {
                        const [w, h] = e.target.value.split(':').map(Number);
                        setConfig((prev) => ({
                          ...prev,
                          targetRatioWidth: w,
                          targetRatioHeight: h,
                        }));
                      }}
                      className="w-full h-9 px-3 rounded-lg bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    >
                      <option value="16:9">16:9 (Standard)</option>
                      <option value="9:16">9:16 (Shorts)</option>
                      <option value="4:3">4:3 (Classic)</option>
                      <option value="1:1">1:1 (Square)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inspection Results Panel */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
              <div>
                <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  Thumbnail Inspection Results
                </h2>
                <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                  Dimensions, aspect ratio, format, and file size verification
                </p>
              </div>
              {inspection && <CopyButton text={copySummary} label="Copy Report" />}
            </div>

            {inspection && imageMeta ? (
              <div className="mt-6 space-y-6">
                {/* Preview */}
                <div className="rounded-xl overflow-hidden border border-[#E9EAEE] dark:border-[#242A36] bg-[#F8F9FB] dark:bg-[#141820]">
                  <img
                    src={imageMeta.previewUrl}
                    alt={`Uploaded thumbnail preview: ${inspection.fileName}`}
                    className="w-full max-h-64 object-contain mx-auto"
                  />
                </div>

                {/* Metric Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      Dimensions
                    </p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {inspection.width} × {inspection.height}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      Aspect Ratio
                    </p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {inspection.simplifiedRatio} ({inspection.decimalRatio.toFixed(2)}:1)
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      File Format
                    </p>
                    <p className="mt-1 text-sm font-bold font-mono text-[#20242B] dark:text-[#F3F5F8]">
                      {inspection.formatLabel}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0]">
                      File Size
                    </p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {inspection.fileSizeMB >= 1
                        ? `${inspection.fileSizeMB.toFixed(2)} MB`
                        : `${inspection.fileSizeKB.toFixed(1)} KB`}
                    </p>
                  </div>
                </div>

                {/* Checklist */}
                <div className="divide-y divide-[#E9EAEE] dark:divide-[#242A36] rounded-xl border border-[#E9EAEE] dark:border-[#242A36]">
                  {[
                    {
                      label: `Minimum Resolution (${config.minWidth} × ${config.minHeight} px)`,
                      pass: inspection.checks.dimensionsPass,
                      detail: `${inspection.width} × ${inspection.height} px`,
                    },
                    {
                      label: `Target Aspect Ratio (${config.targetRatioWidth}:${config.targetRatioHeight})`,
                      pass: inspection.checks.aspectRatioPass,
                      detail: `${inspection.simplifiedRatio} (${inspection.decimalRatio.toFixed(2)}:1)`,
                    },
                    {
                      label: `Maximum File Size (≤ ${config.maxFileSizeMB} MB)`,
                      pass: inspection.checks.fileSizePass,
                      detail: `${inspection.fileSizeMB.toFixed(2)} MB`,
                    },
                    {
                      label: 'Supported Web Image Format (JPG, PNG, WebP, GIF)',
                      pass: inspection.checks.formatPass,
                      detail: inspection.formatLabel,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        {row.pass ? (
                          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#E62117] shrink-0" />
                        )}
                        <span className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
                          {row.label}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold shrink-0 ${
                          row.pass
                            ? 'text-[#15803D] dark:text-[#4ADE80]'
                            : 'text-[#E62117] dark:text-[#FF7770]'
                        }`}
                      >
                        {row.pass ? 'Pass' : 'Check'} · {row.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-16 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] text-[#69717C] flex items-center justify-center mx-auto">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                  No thumbnail image selected yet
                </p>
                <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] max-w-sm mx-auto">
                  Upload any thumbnail file from your computer or click &ldquo;Load Sample
                  1280×720&rdquo; to inspect resolution, ratio, format, and size instantly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
