import React from 'react';
import { Download } from 'lucide-react';

interface DownloadButtonProps {
  content: string;
  fileName: string;
  label?: string;
  mimeType?: string;
  className?: string;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  content,
  fileName,
  label = 'Download .txt',
  mimeType = 'text/plain;charset=utf-8',
  className = '',
}) => {
  const handleDownload = () => {
    if (!content) return;
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={!content}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#E5E7EB] dark:border-[#262626] bg-white dark:bg-[#171717] text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50 hover:text-[#FF0033] dark:hover:text-[#FF4D6A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 ${className}`}
    >
      <Download className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
};
