import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, getToolsInCategory } from '../data/tools';
import { CircularOrb } from './CircularOrb';
import { CategoryIcon } from './ToolIcon';

export const CategoryCarousel: React.FC = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);

  const totalPages = Math.ceil(CATEGORIES.length / 5);

  // Slow, smooth continuous horizontal auto-scroll (respects prefers-reduced-motion)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const el = scrollerRef.current;
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      if (el && !paused && !isDraggingRef.current) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 10) {
          // Very slow smooth speed (~24px/sec)
          const next = el.scrollLeft + dt * 0.024;
          el.scrollLeft = next >= maxScroll - 1 ? 0 : next;
          const pct = el.scrollLeft / maxScroll;
          setActiveDot(Math.min(totalPages - 1, Math.round(pct * (totalPages - 1))));
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused, totalPages]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    setPaused(true);
    const stepSize = Math.max(260, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * stepSize, behavior: 'smooth' });
  };

  const jumpToPage = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    setPaused(true);
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = totalPages > 1 ? (idx / (totalPages - 1)) * maxScroll : 0;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveDot(idx);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setActiveDot(Math.min(totalPages - 1, Math.round((el.scrollLeft / maxScroll) * (totalPages - 1))));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || e.pointerType === 'touch') return;
    isDraggingRef.current = true;
    setPaused(true);
    dragStartXRef.current = e.clientX;
    dragScrollLeftRef.current = el.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!isDraggingRef.current || !el) return;
    el.scrollLeft = dragScrollLeftRef.current - (e.clientX - dragStartXRef.current);
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      aria-labelledby="popular-categories-heading"
      className="py-10 sm:py-14 relative w-full max-w-full overflow-x-clip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-6 rounded-md bg-[#FF0033] text-white shadow-[0_0_14px_rgba(255,0,51,0.65)] shrink-0">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <div>
              <h2
                id="popular-categories-heading"
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white"
              >
                Popular YouTube Tool Categories
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]/80">
                15 circular 3D creator categories · Hover or swipe to pause &amp; browse
              </p>
            </div>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-[#FF0033] dark:text-white border border-[#FF0033]/60 bg-white dark:bg-[#080D24] hover:bg-[#FF0033] hover:text-white hover:shadow-[0_0_18px_rgba(255,0,51,0.55)] transition-all whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Carousel Track with Left / Right Arrows */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll categories left"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-300 dark:border-[#FF1744]/60 bg-white/95 dark:bg-[#080D24]/92 text-[#0F172A] dark:text-white hover:border-[#00C8FF] hover:shadow-[0_0_18px_rgba(255,0,51,0.55)] transition-all absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setTimeout(() => setPaused(false), 3500)}
            className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto no-scrollbar px-2 sm:px-10 pt-5 pb-4 cursor-grab active:cursor-grabbing select-none"
          >
            {CATEGORIES.map((category, idx) => {
              const count = getToolsInCategory(category.id).length;
              return (
                <Link
                  key={category.id}
                  to={`/categories/${category.id}`}
                  draggable={false}
                  className="group flex flex-col items-center text-center w-[132px] sm:w-[152px] shrink-0 focus-visible:outline-none"
                >
                  <CircularOrb accent={category.accent} size="xl" crown={idx === 2}>
                    <CategoryIcon
                      name={category.iconName}
                      className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-[0_2px_10px_rgba(255,255,255,0.28)]"
                    />
                  </CircularOrb>

                  <h3 className="mt-3.5 text-[13px] sm:text-sm font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF0033] dark:group-hover:text-[#00F5FF] transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-mono font-semibold text-[#475569] dark:text-[#CBD5E1]/85 tabular-nums">
                    {count} {count === 1 ? 'Tool' : 'Tools'}
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B] dark:text-[#94A3B8] line-clamp-2 leading-tight">
                    {category.shortDesc}
                  </p>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll categories right"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-300 dark:border-[#FF1744]/60 bg-white/95 dark:bg-[#080D24]/92 text-[#0F172A] dark:text-white hover:border-[#00C8FF] hover:shadow-[0_0_18px_rgba(255,0,51,0.55)] transition-all absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Indicators */}
        <div className="flex items-center justify-center gap-2 mt-3" role="tablist" aria-label="Category carousel pages">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeDot === idx}
              aria-label={`Category page ${idx + 1}`}
              onClick={() => jumpToPage(idx)}
              className={`h-2 rounded-full transition-all ${
                activeDot === idx
                  ? 'w-6 bg-[#FF0033] shadow-[0_0_12px_rgba(255,0,51,0.85)]'
                  : 'w-2 bg-slate-300 dark:bg-white/30 hover:bg-[#00C8FF]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
