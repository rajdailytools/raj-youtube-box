import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ToolItem } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolItem;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 hover:border-[#FF7770]/70 dark:hover:border-[#FF7770]/50 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0] whitespace-nowrap">
            Free · Instant
          </span>
        </div>

        <p className="text-xs font-medium text-[#E62117] dark:text-[#FF7770] mb-1.5">
          {tool.categoryName}
        </p>

        <h3 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8] group-hover:text-[#E62117] dark:group-hover:text-[#FF7770] transition-colors">
          <Link to={tool.path} className="focus:outline-none">
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E9EAEE] dark:border-[#242A36] flex items-center justify-between">
        <Link
          to={tool.path}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] group-hover:text-[#E62117] dark:group-hover:text-[#FF7770] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
};
