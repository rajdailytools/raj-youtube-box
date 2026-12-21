import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { getCategoryById } from '../data/tools';
import { CircularOrb } from './CircularOrb';
import { ToolIcon } from './ToolIcon';
import { useSavedTools } from '../hooks/useSavedTools';

interface CircularToolCardProps {
  tool: ToolItem;
  currency?: string;
}

const CURRENCY_AWARE_TOOL_IDS = new Set(['earnings', 'revenue-goal', 'rpm-cpm']);

export const CircularToolCard: React.FC<CircularToolCardProps> = ({ tool, currency }) => {
  const { isSaved, toggleSaveTool } = useSavedTools();
  const saved = isSaved(tool.id);
  const category = getCategoryById(tool.category);
  const accent = tool.accent || category?.accent || 'red';

  const targetPath =
    currency && CURRENCY_AWARE_TOOL_IDS.has(tool.id)
      ? `${tool.path}?currency=${encodeURIComponent(currency)}`
      : tool.path;

  return (
    <div className="group relative flex flex-col items-center text-center p-5 rounded-2xl glass-panel transition-all hover:-translate-y-1">
      <button
        type="button"
        onClick={() => toggleSaveTool(tool.id)}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
          saved
            ? 'border-[#FF1744] bg-[#FF0033]/20 text-[#FF1744] shadow-[0_0_12px_rgba(255,23,68,0.5)]'
            : 'border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-400 dark:text-[#CBD5E1]/70 hover:text-[#FF1744] hover:border-[#FF1744]/60'
        }`}
      >
        <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
      </button>

      <Link
        to={targetPath}
        className="flex flex-col items-center focus-visible:outline-none w-full"
      >
        <CircularOrb accent={accent} size="lg">
          <ToolIcon
            name={tool.iconName}
            className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_10px_rgba(255,255,255,0.28)]"
          />
        </CircularOrb>

        <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors leading-snug">
          {tool.shortName}
        </h3>
        <p className="mt-1.5 text-xs text-[#475569] dark:text-[#CBD5E1]/80 line-clamp-2 leading-relaxed max-w-[230px]">
          {tool.description}
        </p>

        <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#FF0033] dark:text-[#00F5FF] group-hover:gap-1.5 transition-all">
          <span>Open Tool</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </Link>
    </div>
  );
};
