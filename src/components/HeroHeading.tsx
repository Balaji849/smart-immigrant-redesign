"use client";

import React from "react";
import { Highlighter } from "@/components/ui/highlighter";

export default function HeroHeading() {
  return (
    <h1 className="font-sans text-[clamp(2.1rem,min(4.05vw,7.4vh),3.68rem)] font-bold leading-[1.09] tracking-[-0.032em] text-[#0b0b0c]">
      <span className="block sm:whitespace-nowrap">
        Your{" "}
        <Highlighter
          action="underline"
          color="#ff2b6e"
          strokeWidth={3.5}
          iterations={2}
          animationDuration={750}
          padding={2}
          multiline={true}
        >
          <span className="font-black italic text-[#e31860] tracking-[-0.028em]">
            extraordinary ability
          </span>
        </Highlighter>
      </span>
      <span className="mt-[0.06em] block">deserves the right</span>
      <span className="mt-[0.1em] block">
        <Highlighter
          action="highlight"
          color="#e31860"
          iterations={2}
          animationDuration={900}
          padding={4}
          multiline={true}
        >
          <span className="inline-block px-2 pb-[0.18em] pt-[0.04em] leading-[1.06] text-white">
            immigration strategy
          </span>
        </Highlighter>
        <span className="ml-0.5 text-[#0b0b0c]">.</span>
      </span>
    </h1>
  );
}
