import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolItem;
  currency?: string;
}

const CURRENCY_AWARE_TOOL_IDS = new Set(['earnings', 'revenue-goal', 'rpm-cpm']);

export const ToolCard: React.FC<ToolCardProps> = ({ tool, currency }) => {
  const targetPath =
    currency && CURRENCY_AWARE_TOOL_IDS.has(tool.id)
      ? `${tool.path}?currency=${encodeURIComponent(currency)}`
      : tool.path;

  const toolTypeLabel = tool.toolType.charAt(0).toUpperCase() + tool.toolType.slice(1);

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 hover:border-[#FF0033]/60 dark:hover:border-[#FF0033]/50 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#FF0033] dark:text-[#FF4D6A] flex items-center justify-center shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] whitespace-nowrap">
            {toolTypeLabel} · Free
          </span>
        </div>

        <p className="text-xs font-medium text-[#FF0033] dark:text-[#FF4D6A] mb-1.5">
          {tool.categoryName}
        </p>

        <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5] group-hover:text-[#FF0033] dark:group-hover:text-[#FF4D6A] transition-colors">
          <Link to={targetPath} className="focus:outline-none">
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E5E7EB] dark:border-[#262626] flex items-center justify-between">
        <Link
          to={targetPath}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] group-hover:text-[#FF0033] dark:group-hover:text-[#FF4D6A] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        {currency && CURRENCY_AWARE_TOOL_IDS.has(tool.id) && (
          <span className="text-[11px] font-mono font-semibold text-[#6B7280] dark:text-[#9CA3AF]">
            {currency}
          </span>
        )}
      </div>
    </article>
  );
};
