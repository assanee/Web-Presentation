"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";

interface NavBarProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function NavBar({ current, total, onPrev, onNext }: NavBarProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-8 py-4 flex items-center justify-between bg-bg/80 backdrop-blur-[20px] border-t border-border max-md:px-4 max-md:py-3">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 font-bold text-sm">
          <span className="w-7 h-7 rounded-[7px] bg-linear-to-br from-accent-cyan to-accent-purple flex items-center justify-center font-mono text-[11px] font-extrabold text-bg">
            HS
          </span>
          Humansoft API
        </div>
        <span className="font-mono text-xs text-text-label px-2.5 py-1 rounded-md bg-white/[0.03] border border-border">
          {current + 1} / {total}
        </span>
      </div>

      {/* Center — Progress */}
      <div className="flex-1 max-w-[400px] mx-6 max-md:mx-3">
        <div className="w-full h-[3px] bg-white/10 rounded overflow-hidden">
          <div
            className="h-full rounded progress-gradient transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={current === 0}
          className="w-10 h-10 rounded-[10px] bg-white/[0.04] border border-border text-text-secondary flex items-center justify-center cursor-pointer transition-all duration-250 hover:bg-accent-cyan/[0.08] hover:border-accent-cyan/25 hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/[0.04] disabled:hover:border-border disabled:hover:text-text-secondary"
          aria-label="Previous slide"
        >
          <ChevronLeftIcon className="w-[18px] h-[18px]" />
        </button>
        <button
          onClick={onNext}
          disabled={current === total - 1}
          className="w-10 h-10 rounded-[10px] bg-white/[0.04] border border-border text-text-secondary flex items-center justify-center cursor-pointer transition-all duration-250 hover:bg-accent-cyan/[0.08] hover:border-accent-cyan/25 hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/[0.04] disabled:hover:border-border disabled:hover:text-text-secondary"
          aria-label="Next slide"
        >
          <ChevronRightIcon className="w-[18px] h-[18px]" />
        </button>
        <div className="font-mono text-[10px] text-text-comment flex items-center gap-1.5 ml-2 max-md:hidden">
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-border text-[10px]">&larr;</kbd>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-border text-[10px]">&rarr;</kbd>
          navigate
        </div>
      </div>
    </div>
  );
}
