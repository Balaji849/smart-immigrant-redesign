"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  Award,
  ChartNoAxesColumnIncreasing,
  FileCheck2,
  FolderCheck,
  Search,
  TrendingUp,
} from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

interface StepNode {
  id: string;
  title: string;
  detail: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
}

const LEFT_STEPS: StepNode[] = [
  {
    id: "evaluate",
    title: "Evaluate",
    detail: "Review your profile",
    icon: Search,
  },
  {
    id: "recognize",
    title: "Recognize",
    detail: "Build visibility in your field",
    icon: Award,
  },
  {
    id: "track",
    title: "Track",
    detail: "Follow your milestones",
    icon: ChartNoAxesColumnIncreasing,
  },
];

const RIGHT_STEPS: StepNode[] = [
  {
    id: "strengthen",
    title: "Strengthen",
    detail: "Highlight achievements",
    icon: TrendingUp,
  },
  {
    id: "guide",
    title: "Guide",
    detail: "Organize evidence",
    icon: FolderCheck,
  },
  {
    id: "present",
    title: "Present",
    detail: "Petition-ready package",
    icon: FileCheck2,
  },
];

function CircleNode({
  step,
  nodeRef,
  align,
}: {
  step: StepNode;
  nodeRef: React.RefObject<HTMLDivElement | null>;
  align: "left" | "right";
}) {
  const Icon = step.icon;
  const isLeft = align === "left";

  return (
    <div
      className={`relative z-10 flex items-center gap-3.5 ${
        isLeft ? "flex-row justify-end" : "flex-row-reverse justify-end"
      }`}
    >
      {/* Clean outer label so the inner curved beam zone stays unobstructed */}
      <div className={`hidden sm:block ${isLeft ? "text-right" : "text-left"}`}>
        <h3 className="font-sans text-[15.5px] font-bold leading-tight tracking-[-0.015em] text-[#0c0c0d] lg:text-[16.5px]">
          {step.title}
        </h3>
        <p className="mt-0.5 text-[12.5px] leading-snug text-[#666870] lg:text-[13px]">
          {step.detail}
        </p>
      </div>

      {/* Elevated Magic UI circular icon node */}
      <div
        ref={nodeRef}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200/90 bg-white text-[#e31860] shadow-[0_0_20px_-12px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:scale-105 min-[360px]:h-[54px] min-[360px]:w-[54px] sm:h-[60px] sm:w-[60px]"
      >
        <Icon className="h-4 w-4 min-[360px]:h-[22px] min-[360px]:w-[22px] sm:h-6 sm:w-6" strokeWidth={2.1} aria-hidden />
      </div>
    </div>
  );
}

export default function OurApproach() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  const left1Ref = useRef<HTMLDivElement>(null);
  const left2Ref = useRef<HTMLDivElement>(null);
  const left3Ref = useRef<HTMLDivElement>(null);
  const right1Ref = useRef<HTMLDivElement>(null);
  const right2Ref = useRef<HTMLDivElement>(null);
  const right3Ref = useRef<HTMLDivElement>(null);

  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className="relative flex w-full flex-col justify-center overflow-x-clip bg-white py-12 text-[#0c0c0d] sm:py-14 lg:min-h-[100svh] lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1230px] px-3 min-[360px]:px-5 sm:px-8 lg:px-6">
        {/* Centered section header matching SUCCESS STORIES & WHO WE HELP */}
        <header className="mx-auto max-w-[980px] text-center">
          <div className="flex items-center justify-center gap-3">
           
            <span className="text-[24px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
              Our Approach
            </span>
           
          </div>

          <h2
            id="approach-heading"
            className="mt-3 font-sans text-[clamp(2rem,3.9vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.032em] text-[#0c0c0d] lg:whitespace-nowrap"
          >
            Your immigration journey,{" "}
            <span className="font-black italic text-[#e31860] tracking-[-0.028em]">
              connected.
            </span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-[580px] text-[15px] font-medium leading-[1.52] text-[#52545d] sm:text-[15.5px]">
            From your first profile review to long-term planning, we help you
            identify the achievements that matter and gather the evidence to
            support them.
          </p>
        </header>

        {/* Magic UI Animated Beam Diagram: 3 left nodes · Center Hub · 3 right nodes */}
        <div
          ref={containerRef}
          className="relative mx-auto mt-8 flex w-full max-w-[1060px] items-center justify-between overflow-hidden rounded-3xl border border-[#ececf0] bg-[#fcfcfd] px-2.5 py-6 shadow-[0_14px_40px_-24px_rgba(20,10,20,0.12)] min-[360px]:px-5 min-[360px]:py-8 sm:mt-10 sm:px-10 sm:py-10 lg:px-14 lg:py-11"
        >
          <div className="relative z-10 flex w-full items-center justify-between gap-2 min-[360px]:gap-6 sm:gap-10">
            {/* Left column: 3 circular nodes */}
            <div className="flex flex-col justify-between gap-6 min-[360px]:gap-7 sm:gap-9 lg:gap-10">
              <CircleNode step={LEFT_STEPS[0]} nodeRef={left1Ref} align="left" />
              <CircleNode step={LEFT_STEPS[1]} nodeRef={left2Ref} align="left" />
              <CircleNode step={LEFT_STEPS[2]} nodeRef={left3Ref} align="left" />
            </div>

            {/* Center Hub: edge-to-edge circular Smart Immigrant flamingo emblem (no white margin or ring) */}
            <div
              ref={hubRef}
              className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_10px_28px_-8px_rgba(227,24,96,0.35)] min-[360px]:h-[78px] min-[360px]:w-[78px] sm:h-[88px] sm:w-[88px]"
              aria-label="Smart Immigrant hub"
            >
              <Image
                src="/images/flamingo.png"
                alt="Smart Immigrant"
                width={197}
                height={197}
                className="h-full w-full scale-[1.03] rounded-full object-cover"
              />
            </div>

            {/* Right column: 3 circular nodes */}
            <div className="flex flex-col justify-between gap-7 sm:gap-9 lg:gap-10">
              <CircleNode step={RIGHT_STEPS[0]} nodeRef={right1Ref} align="right" />
              <CircleNode step={RIGHT_STEPS[1]} nodeRef={right2Ref} align="right" />
              <CircleNode step={RIGHT_STEPS[2]} nodeRef={right3Ref} align="right" />
            </div>
          </div>

          {/* Left 3 curved beams flowing INTO center hub */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={left1Ref}
            toRef={hubRef}
            curvature={-75}
            endYOffset={-10}
            duration={3.2}
            delay={0}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={left2Ref}
            toRef={hubRef}
            curvature={0}
            duration={3.2}
            delay={0.9}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={left3Ref}
            toRef={hubRef}
            curvature={75}
            endYOffset={10}
            duration={3.2}
            delay={1.8}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />

          {/* Right 3 curved beams flowing OUT OF center hub (reverse) */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={right1Ref}
            toRef={hubRef}
            curvature={-75}
            endYOffset={-10}
            reverse
            duration={3.2}
            delay={0.45}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={right2Ref}
            toRef={hubRef}
            curvature={0}
            reverse
            duration={3.2}
            delay={1.35}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={right3Ref}
            toRef={hubRef}
            curvature={75}
            endYOffset={10}
            reverse
            duration={3.2}
            delay={2.25}
            pathColor="#d4d4d8"
            pathOpacity={0.75}
            pathWidth={2.2}
            gradientStartColor="#ffaa40"
            gradientStopColor="#e31860"
          />
        </div>

        {/* Mobile compact legend (since labels hide beside circles under sm) */}
        <ul className="mt-6 grid grid-cols-1 gap-2.5 min-[340px]:grid-cols-2 min-[360px]:gap-3 sm:hidden">
          {[...LEFT_STEPS, ...RIGHT_STEPS].map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={`m-${step.id}`}
                className="flex items-center gap-2.5 rounded-xl border border-[#ececf0] bg-[#fcfcfd] px-3 py-2.5"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#e31860]" strokeWidth={2.2} aria-hidden />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-[#0c0c0d]">{step.title}</p>
                  <p className="truncate text-[11.5px] text-[#666870]">{step.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
