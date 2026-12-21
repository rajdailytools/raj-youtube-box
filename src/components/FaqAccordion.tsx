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
    <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-2xl glass-panel overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              <span className="text-[15px] font-bold text-[#0F172A] dark:text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 dark:text-[#CBD5E1] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#FF0033] dark:text-[#00F5FF]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
