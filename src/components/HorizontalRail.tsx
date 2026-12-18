import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HorizontalRailProps {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  description?: string;
  rightControls?: React.ReactNode;
  resetKey?: string;
}

export const HorizontalRail: React.FC<HorizontalRailProps> = ({
  children,
  eyebrow,
  title,
  description,
  rightControls,
  resetKey,
}) => {
  const railRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'smooth' });
    const timer = setTimeout(updateScrollState, 280);
    return () => clearTimeout(timer);
  }, [resetKey, updateScrollState]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7c4a2d] dark:text-emerald-400">
            {eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#2a1810] sm:text-3xl dark:text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#6b4f3a] dark:text-slate-400">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {rightControls}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label={`Scroll ${title} left`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd1c0] bg-white text-[#5d3822] shadow-xs transition-all active:scale-95 hover:border-[#7c4a2d] hover:bg-[#f6efe6] disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label={`Scroll ${title} right`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd1c0] bg-white text-[#5d3822] shadow-xs transition-all active:scale-95 hover:border-[#7c4a2d] hover:bg-[#f6efe6] disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-side scrolling track */}
      <div
        ref={railRef}
        onScroll={updateScrollState}
        className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 scroll-smooth sm:mx-0 sm:gap-5 sm:px-0"
      >
        {children}
      </div>

      {/* Scroll indicator bar */}
      <div className="mt-2 flex items-center gap-3">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#e8dccd] dark:bg-slate-800/80">
          <div
            className="h-full rounded-full bg-[#7c4a2d] transition-[width] duration-200 dark:bg-emerald-500"
            style={{ width: `${Math.max(14, Math.round(progress * 100))}%` }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#7d5f4a] dark:text-slate-500">
          Swipe or use arrows
        </span>
      </div>
    </div>
  );
};
