import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { getCategoryById } from '../data/tools';
import { ToolIcon } from './ToolIcon';
import { CircularOrb } from './CircularOrb';
import { useSavedTools } from '../hooks/useSavedTools';

interface ToolCardProps {
  tool: ToolItem;
  currency?: string;
}

const CURRENCY_AWARE_TOOL_IDS = new Set(['earnings', 'revenue-goal', 'rpm-cpm']);

export const ToolCard: React.FC<ToolCardProps> = ({ tool, currency }) => {
  const { isSaved, toggleSaveTool } = useSavedTools();
  const saved = isSaved(tool.id);
  const category = getCategoryById(tool.category);
  const accent = tool.accent || category?.accent || 'red';

  const targetPath =
    currency && CURRENCY_AWARE_TOOL_IDS.has(tool.id)
      ? `${tool.path}?currency=${encodeURIComponent(currency)}`
      : tool.path;

  const toolTypeLabel = tool.toolType.charAt(0).toUpperCase() + tool.toolType.slice(1);

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl glass-panel p-5 sm:p-6 hover:-translate-y-0.5 transition-all">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <CircularOrb accent={accent} size="sm">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </CircularOrb>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold text-[#475569] dark:text-[#CBD5E1]/75 whitespace-nowrap">
              {toolTypeLabel}
            </span>
            <button
              type="button"
              onClick={() => toggleSaveTool(tool.id)}
              aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                saved
                  ? 'border-[#FF1744] bg-[#FF0033]/20 text-[#FF1744] shadow-[0_0_12px_rgba(255,23,68,0.45)]'
                  : 'border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-400 dark:text-[#CBD5E1]/70 hover:text-[#FF1744] hover:border-[#FF1744]/50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <p className="text-[11px] font-bold text-[#FF0033] dark:text-[#00F5FF] mb-1">
          {tool.categoryName}
        </p>

        <h3 className="text-[15px] sm:text-base font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors leading-snug">
          <Link to={targetPath} className="focus:outline-none">
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/80 leading-relaxed">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
        <Link
          to={targetPath}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#FF5E7E] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        {currency && CURRENCY_AWARE_TOOL_IDS.has(tool.id) && (
          <span className="text-[11px] font-mono font-bold text-[#0284C7] dark:text-[#00F5FF]">
            {currency}
          </span>
        )}
      </div>
    </article>
  );
};
