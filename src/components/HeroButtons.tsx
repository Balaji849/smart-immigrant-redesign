"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface HeroButtonsProps {
  onStartEvaluation: () => void;
  onBookConsult: () => void;
}

export default function HeroButtons({
  onStartEvaluation,
  onBookConsult,
}: HeroButtonsProps) {
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
      <button
        type="button"
        onClick={onStartEvaluation}
        className="hero-btn-primary group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-[14px] font-medium leading-tight tracking-[-0.01em] text-white min-[360px]:px-6 min-[360px]:text-[14.5px] sm:h-[clamp(46px,6.4vh,54px)] sm:gap-2.5 sm:px-7 sm:py-0 sm:text-[15.5px]"
      >
        <span>Start your profile evaluation</span>
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={onBookConsult}
        className="hero-btn-secondary inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border-[1.75px] border-[#0f0f11] bg-white/25 px-4 py-2.5 text-center text-[14px] font-bold leading-tight tracking-[-0.01em] text-[#0b0b0c] backdrop-blur-[2px] min-[360px]:px-6 min-[360px]:text-[14.5px] sm:h-[clamp(46px,6.4vh,54px)] sm:px-7 sm:py-0 sm:text-[15.5px] lg:bg-transparent lg:backdrop-blur-none"
      >
        Book a free consultation
      </button>
    </div>
  );
}
