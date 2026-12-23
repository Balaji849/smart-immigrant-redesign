"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface AnnouncementBarProps {
  onExploreClick: () => void;
}

export default function AnnouncementBar({ onExploreClick }: AnnouncementBarProps) {
  return (
    <div
      role="region"
      aria-label="Community announcement"
      className="announcement-gradient relative z-40 flex min-h-[42px] w-full shrink-0 items-center justify-center px-4 py-1.5 text-center sm:h-[clamp(40px,5.2vh,48px)] sm:py-0"
    >
      <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[12.5px] font-medium leading-snug tracking-[-0.005em] text-white/95 sm:text-[14px] md:text-[14.5px]">
        <span>
          Real people. Real cases. Real answers in an Immigration Community from people who&apos;ve done it.
        </span>
        <button
          type="button"
          onClick={onExploreClick}
          className="group inline-flex cursor-pointer items-center gap-1 whitespace-nowrap font-semibold text-white transition-opacity duration-150 hover:opacity-85"
        >
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <span className="underline decoration-white/85 decoration-[1.25px] underline-offset-[3px]">
            Explore More
          </span>
        </button>
      </p>
    </div>
  );
}
