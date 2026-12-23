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
      className="announcement-gradient relative z-40 flex min-h-[42px] w-full shrink-0 items-center justify-center px-2.5 py-1.5 text-center sm:h-[clamp(40px,5.2vh,48px)] sm:px-4 sm:py-0"
    >
      <p className="text-[10px] font-medium leading-[1.35] tracking-[-0.015em] text-white/95 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-2.5 sm:text-[14px] sm:leading-snug sm:tracking-[-0.005em] md:text-[14.5px]">
        <span>
          Real people. Real cases. Real answers in an Immigration Community from people who&apos;ve done it.
        </span>{" "}
        <button
          type="button"
          onClick={onExploreClick}
          className="group inline-flex cursor-pointer items-center gap-0.5 whitespace-nowrap align-baseline font-semibold text-white transition-opacity duration-150 hover:opacity-85 sm:gap-1"
        >
          <ArrowRight
            className="h-2.5 w-2.5 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <span className="underline decoration-white/85 decoration-[1px] underline-offset-[2px] sm:decoration-[1.25px] sm:underline-offset-[3px]">
            Explore More
          </span>
        </button>
      </p>
    </div>
  );
}
