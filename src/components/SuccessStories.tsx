"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";

interface StoryItem {
  id: string;
  number: string;
  badge: string;
  name: string;
  role: string;
  kind: "video" | "audio";
  image?: string;
  alt?: string;
  summary: string;
  duration: string;
}

const STORIES: StoryItem[] = [
  {
    id: "rohit-21",
    number: "21",
    badge: "EB-1A",
    name: "Rohit",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-21.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Rohit",
    summary:
      "Unedited client conversation covering evidence framing, peer-review letters, and final merits structure.",
    duration: "3:18",
  },
  {
    id: "anurag-22",
    number: "22",
    badge: "EB-1A",
    name: "Anurag",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-22-anurag.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Anurag",
    summary:
      "How Anurag structured original contributions and judging milestones into a petition-ready EB-1A narrative.",
    duration: "2:44",
  },
  {
    id: "ritambhara-23",
    number: "23",
    badge: "EB-1A",
    name: "Ritambhara",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-23-ritambhara.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Ritambhara",
    summary:
      "Ritambhara walks through building independent press, speaking, and leadership documentation without guesswork.",
    duration: "3:06",
  },
  {
    id: "ankit-24",
    number: "24",
    badge: "EB-1A",
    name: "Ankit",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-24-ankit.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Ankit",
    summary:
      "Ankit shares his timeline from initial profile gap review to filing a clear, well-evidenced petition.",
    duration: "2:53",
  },
  {
    id: "srinivas-01",
    number: "01",
    badge: "EB-1A",
    name: "Srinivas",
    role: "Smart Immigrant client",
    kind: "audio",
    summary:
      "Audio reflection from an SGC Member detailing how weekly advisor reviews kept his evidence sharp.",
    duration: "4:12",
  },
  {
    id: "mr-02",
    number: "02",
    badge: "EB-1A",
    name: "Mr.",
    role: "Smart Immigrant client",
    kind: "audio",
    summary:
      "Unedited SGC Member audio note covering final merits preparation and navigating RFE-free documentation.",
    duration: "3:40",
  },
];

function AudioCardArtwork() {
  const leftBars = [14, 28, 46, 22, 54, 34, 18];
  const rightBars = [18, 34, 54, 22, 46, 28, 14];

  return (
    <div className="story-card-media relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f2f1f5] via-[#ecebf1] to-[#e4e3ec]">
      <div className="flex items-center justify-center gap-[5px]" aria-hidden="true">
        <div className="flex items-center gap-[4px]">
          {leftBars.map((h, i) => (
            <span
              key={`l-${i}`}
              className="w-[3px] rounded-full bg-[#18181b]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>

        <div className="mx-1.5 flex h-[108px] w-[108px] shrink-0 flex-col items-center justify-between rounded-full bg-[#141416] py-[13px] text-center">
          <span className="text-[9.5px] font-bold leading-none tracking-[0.14em] text-white/90">
            SGC
          </span>
          <span className="text-[9px] font-bold leading-none tracking-[0.1em] text-white/90">
            MEMBER
          </span>
        </div>

        <div className="flex items-center gap-[4px]">
          {rightBars.map((h, i) => (
            <span
              key={`r-${i}`}
              className="w-[3px] rounded-full bg-[#18181b]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StoryCard({
  story,
  onSelect,
  duplicate = false,
}: {
  story: StoryItem;
  onSelect: (story: StoryItem) => void;
  duplicate?: boolean;
}) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      className="story-card group mr-5 w-[272px] shrink-0 sm:mr-6 sm:w-[288px] lg:w-[300px]"
    >
      <button
        type="button"
        tabIndex={duplicate ? -1 : 0}
        onClick={() => onSelect(story)}
        aria-label={`Play ${story.name}'s ${story.badge} ${story.kind} story`}
        className="block w-full cursor-pointer text-left focus-visible:outline-offset-4"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#f1f1f4]">
          {story.kind === "video" && story.image ? (
            <>
              <Image
                src={story.image}
                alt={duplicate ? "" : (story.alt ?? `${story.name} video recording`)}
                width={640}
                height={400}
                loading="eager"
                className="story-card-media h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
              />
            </>
          ) : (
            <AudioCardArtwork />
          )}

          {/* Top-left badge */}
          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[#111113]/85 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.03em] text-white backdrop-blur-[2px]">
            {story.badge}
          </span>

          {/* Center play button */}
          <span
            aria-hidden="true"
            className={`story-card-play absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_8px_22px_rgba(0,0,0,0.22)] ${
              story.kind === "audio" ? "h-[40px] w-[40px]" : "h-[46px] w-[46px]"
            }`}
          >
            <Play
              className="ml-0.5 h-3.5 w-3.5 fill-[#111113] text-[#111113]"
              strokeWidth={1.8}
            />
          </span>

          {/* Bottom-right oversized numeral in main Satoshi font */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-2.5 right-3.5 font-sans text-[32px] font-bold leading-none tracking-[-0.04em] text-white sm:text-[36px] ${
              story.kind === "audio"
                ? "[text-shadow:0_1px_10px_rgba(18,18,22,0.28)]"
                : "[text-shadow:0_2px_10px_rgba(0,0,0,0.42)]"
            }`}
          >
            {story.number}
          </span>
        </div>

        {/* Action link in main Satoshi font */}
        <div className="mt-4 flex items-center gap-2 font-sans text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#111113]">
          <span>Watch {story.name}&apos;s story</span>
          <ArrowRight
            className="story-card-arrow h-4 w-4 text-[#e31860]"
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </div>

        {/* Hairline divider and client metadata */}
        <div className="mt-3.5 border-t border-[#e7e7ea] pt-3">
          <p className="text-[13.5px] font-bold leading-snug text-[#111113]">
            {story.name}
          </p>
          <p className="mt-0.5 text-[12.5px] font-normal leading-snug text-[#686a73]">
            {story.role}
          </p>
        </div>
      </button>
    </article>
  );
}

export default function SuccessStories() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);

  useEffect(() => {
    if (!selectedStory) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedStory(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedStory]);

  return (
    <section
      id="testimonials"
      aria-labelledby="success-stories-heading"
      className="relative flex w-full flex-col justify-center overflow-x-clip bg-white py-16 sm:py-20 lg:min-h-[100svh] lg:py-20"
    >
      {/* Centered section header using main Satoshi font */}
      <div className="mx-auto w-full max-w-[1230px] px-5 text-center sm:px-8 lg:px-6">
        <div className="flex items-center justify-center gap-3">
         
          <span className="text-[24px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
            SUCCESS STORIES
          </span>
         
        </div>

        <h2
          id="success-stories-heading"
          className="mt-4 font-sans text-[clamp(2.2rem,4.6vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#0c0c0d]"
        >
          Outcomes, not{" "}
          <span className="font-black italic text-[#e31860] tracking-[-0.028em]">
            marketing copy.
          </span>
        </h2>

        <p className="mx-auto mt-3.5 max-w-[540px] text-[15.5px] font-medium leading-[1.54] text-[#52545d] sm:text-[16.5px]">
          Hear directly from professionals who built petition-ready profiles with us.
          <br className="hidden sm:inline" /> Every video is an unedited client recording.
        </p>
      </div>

      {/* Continuous seamless scrolling marquee of story videos & audio cards */}
      <div
        role="region"
        aria-label="Continuous client story recordings"
        className="story-marquee-viewport relative mt-12 w-full overflow-hidden py-2 sm:mt-14"
      >
        {/* Subtle left & right edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
        />

        <div
          className="story-marquee-track"
          data-paused={selectedStory ? "true" : "false"}
        >
          {STORIES.map((story) => (
            <StoryCard
              key={`set1-${story.id}`}
              story={story}
              onSelect={setSelectedStory}
            />
          ))}
          {STORIES.map((story) => (
            <StoryCard
              key={`set2-${story.id}`}
              story={story}
              onSelect={setSelectedStory}
              duplicate
            />
          ))}
        </div>
      </div>

      {/* Link to full Testimonials page */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3 px-5">
        <Link
          href="/testimonials"
          className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#111113] px-5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#2a2a2f]"
        >
          <span>View all testimonials &amp; case studies</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Frontend-only Story Preview Modal */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="relative w-full max-w-[540px] overflow-hidden rounded-3xl bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStory(null)}
              aria-label="Close story preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#111113] shadow-sm transition-colors hover:bg-[#f2f2f5]"
            >
              <X className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f1f4]">
              {selectedStory.kind === "video" && selectedStory.image ? (
                <Image
                  src={selectedStory.image}
                  alt={selectedStory.alt ?? `${selectedStory.name} video recording`}
                  width={640}
                  height={400}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <AudioCardArtwork />
              )}
              <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[#111113]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.03em] text-white">
                {selectedStory.badge} · {selectedStory.duration}
              </span>
            </div>

            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
                Story {selectedStory.number} ·{" "}
                {selectedStory.kind === "video" ? "Video recording" : "Audio recording"}
              </p>
              <h3
                id="story-modal-title"
                className="mt-1.5 font-sans text-[26px] font-bold leading-tight tracking-[-0.025em] text-[#0c0c0d]"
              >
                {selectedStory.name}&apos;s story
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4f515a]">
                {selectedStory.summary}
              </p>
              <p className="mt-4 rounded-xl bg-[#f7f7f9] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#5b5b62]">
                Frontend-only preview — no streaming video or audio file is attached in this build.
              </p>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="hero-btn-primary mt-5 inline-flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full px-6 text-[14.5px] font-medium text-white"
              >
                Back to stories
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
