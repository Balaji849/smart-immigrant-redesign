"use client";

import React, { useState } from "react";
import Image from "next/image";
import AnnouncementBar from "./AnnouncementBar";
import Navbar, { type ModalKind } from "./Navbar";
import HeroHeading from "./HeroHeading";
import HeroButtons from "./HeroButtons";
import SocialProof from "./SocialProof";
import ActionModal from "./ActionModal";

export default function HeroSection() {
  const [modal, setModal] = useState<ModalKind>(null);

  return (
    <div
      id="top"
      className="flex min-h-[100svh] w-full flex-col bg-[#160812] lg:h-[100svh] lg:overflow-hidden"
    >
      {/* Full-width top announcement bar */}
      <AnnouncementBar onExploreClick={() => setModal("community")} />

      {/* Full-width Hero Section with Golden Gate Bridge sunset photograph */}
      <section
        aria-label="Smart Immigrant hero"
        className="relative flex min-h-0 w-full flex-1 flex-col overflow-x-clip bg-[#2b1024]"
      >
        {/* Background sunset photograph */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-sunset.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[42%_58%] [filter:saturate(1.26)_contrast(1.04)_brightness(1.02)] sm:object-[42%_55%]"
          />

          {/* Gentle bottom-right dark feather solely for crisp white social-proof contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 46% 32% at 86% 92%, rgba(36, 12, 24, 0.45) 0%, rgba(36, 12, 24, 0) 100%)",
            }}
          />
        </div>

        {/* Floating Pill Navbar */}
        <div className="shrink-0 pt-4 sm:pt-[clamp(14px,2.8vh,26px)]">
          <Navbar onOpenModal={setModal} />
        </div>

        {/* Main Hero Content */}
        <main
          id="main-content"
          className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1230px] flex-1 flex-col justify-between px-3.5 pb-9 pt-8 min-[360px]:px-5 min-[360px]:pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:justify-center lg:px-6 lg:pb-[clamp(24px,4vh,48px)] lg:pt-[clamp(16px,3vh,36px)]"
        >
          {/* Left-aligned main hero stack */}
          <div className="max-w-[840px] lg:pl-2 lg:pb-[clamp(0px,2vh,24px)]">
            {/* Immigration category pill badge */}
            <div className="hero-enter mb-4 sm:mb-[clamp(14px,2.4vh,24px)]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-bold tracking-[0.01em] text-[#0f0f11] shadow-[0_6px_18px_-6px_rgba(30,10,24,0.16)] sm:px-4 sm:py-[6px] sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-[#e31860]"
                />
                EB-1A · O-1A · EB-2 NIW
              </span>
            </div>

            {/* Three-line bold headline with pink italic highlight & hand-drawn underlines */}
            <div className="hero-enter hero-enter-delay-1">
              <HeroHeading />
            </div>

            {/* Primary & secondary CTA buttons */}
            <div className="hero-enter hero-enter-delay-2 mt-6 sm:mt-[clamp(22px,4.2vh,40px)]">
              <HeroButtons
                onStartEvaluation={() => setModal("evaluation")}
                onBookConsult={() => setModal("consult")}
              />
            </div>

            {/* Supporting description */}
            <p className="hero-enter hero-enter-delay-3 mt-5 max-w-[495px] text-[15.5px] font-medium leading-[1.54] tracking-[-0.008em] text-[#111113] [text-shadow:0_1px_14px_rgba(255,222,204,0.48)] sm:mt-[clamp(18px,3.2vh,32px)] sm:text-[clamp(15px,2vh,17px)] lg:text-[#121214]">
              We help extraordinary talent build stronger immigration profiles, unlock
              global mobility, permanent residency opportunities, and{" "}
              <span className="whitespace-nowrap">long-term</span> EB-1A visa pathways
              worldwide.
            </p>
          </div>

          {/* Bottom-right Social Proof (overlaid on desktop so it adds zero vertical height) */}
          <div className="hero-enter hero-enter-delay-3 mt-9 flex w-full justify-start lg:absolute lg:bottom-[clamp(22px,4.4vh,46px)] lg:right-6 lg:mt-0 lg:w-auto lg:justify-end">
            <SocialProof />
          </div>
        </main>
      </section>

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
