import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E9EAEE] dark:divide-[#242A36] rounded-2xl border border-[#E9EAEE] dark:border-[#242A36] bg-white dark:bg-[#1A1F29] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-[#F8F9FB] dark:hover:bg-[#1F2532] transition-colors"
            >
              <span className="text-[15px] font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#69717C] dark:text-[#9BA3B0] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#E62117] dark:text-[#FF7770]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
