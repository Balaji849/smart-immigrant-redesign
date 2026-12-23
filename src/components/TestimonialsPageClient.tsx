"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Play, Quote, X } from "lucide-react";
import AnnouncementBar from "./AnnouncementBar";
import Navbar, { type ModalKind } from "./Navbar";
import ActionModal from "./ActionModal";
import SiteFooter from "./SiteFooter";
import {
  CASE_STUDIES,
  COMMUNITY_ROSTER,
  FEATURED_STORIES,
  IMPACT_STATS,
  WRITTEN_TESTIMONIALS,
  type CaseStudy,
  type VideoStory,
} from "@/data/testimonials";

function AudioWaveformMini() {
  const leftBars = [12, 24, 40, 20, 48, 30, 16];
  const rightBars = [16, 30, 48, 20, 40, 24, 12];

  return (
    <div className="story-card-media relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f2f1f5] via-[#ecebf1] to-[#e4e3ec]">
      <div className="flex items-center justify-center gap-[5px]" aria-hidden="true">
        <div className="flex items-center gap-[3.5px]">
          {leftBars.map((h, i) => (
            <span
              key={`tl-${i}`}
              className="w-[3px] rounded-full bg-[#18181b]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <div className="mx-1.5 flex h-[96px] w-[96px] shrink-0 flex-col items-center justify-between rounded-full bg-[#141416] py-[11px] text-center">
          <span className="text-[9px] font-bold leading-none tracking-[0.14em] text-white/90">
            SGC
          </span>
          <span className="text-[8.5px] font-bold leading-none tracking-[0.1em] text-white/90">
            MEMBER
          </span>
        </div>
        <div className="flex items-center gap-[3.5px]">
          {rightBars.map((h, i) => (
            <span
              key={`tr-${i}`}
              className="w-[3px] rounded-full bg-[#18181b]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TestimonialStoryCard({
  story,
  onSelect,
  duplicate = false,
}: {
  story: VideoStory;
  onSelect: (story: VideoStory) => void;
  duplicate?: boolean;
}) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      className="story-card group mr-5 w-[272px] shrink-0 sm:mr-6 sm:w-[292px]"
    >
      <button
        type="button"
        tabIndex={duplicate ? -1 : 0}
        onClick={() => onSelect(story)}
        aria-label={`Play ${story.fullName}'s ${story.badge} ${story.kind} story`}
        className="block w-full cursor-pointer text-left focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#f1f1f4]">
          {story.kind === "video" && story.image ? (
            <>
              <Image
                src={story.image}
                alt={duplicate ? "" : (story.alt ?? story.fullName)}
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
            <AudioWaveformMini />
          )}

          <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-[#111113]/85 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.03em] text-white">
            {story.badge}
          </span>

          <span
            aria-hidden="true"
            className={`story-card-play absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_8px_22px_rgba(0,0,0,0.22)] ${
              story.kind === "audio" ? "h-[38px] w-[38px]" : "h-[46px] w-[46px]"
            }`}
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-[#111113] text-[#111113]" strokeWidth={1.8} />
          </span>

          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-2.5 right-3.5 font-sans text-[32px] font-bold leading-none tracking-[-0.04em] text-white ${
              story.kind === "audio"
                ? "[text-shadow:0_1px_10px_rgba(18,18,22,0.28)]"
                : "[text-shadow:0_2px_10px_rgba(0,0,0,0.42)]"
            }`}
          >
            {story.number}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[16.5px] font-bold tracking-[-0.015em] text-[#111113]">
          <span>{story.fullName}</span>
          <ArrowRight className="story-card-arrow h-4 w-4 text-[#e31860]" strokeWidth={2.1} aria-hidden="true" />
        </div>
        <p className="mt-1 text-[13px] text-[#666870]">
          {story.name} · {story.role}
        </p>
      </button>
    </article>
  );
}

export default function TestimonialsPageClient() {
  const [modal, setModal] = useState<ModalKind>(null);
  const [selectedStory, setSelectedStory] = useState<VideoStory | null>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [visibleCases, setVisibleCases] = useState(4);

  useEffect(() => {
    if (!selectedStory && !selectedCase) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedStory(null);
        setSelectedCase(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedStory, selectedCase]);

  const shownCases = CASE_STUDIES.slice(0, visibleCases);
  const hasMoreCases = visibleCases < CASE_STUDIES.length;

  return (
    <div className="min-h-[100svh] w-full bg-white text-[#0f0f11]">
      {/* First screen: Announcement Bar + full-height Hero from top to bottom */}
      <div className="flex min-h-[100svh] w-full flex-col">
        <AnnouncementBar onExploreClick={() => setModal("community")} />

        {/* Section 1: Testimonials Hero (raw background photograph with smooth top-to-bottom shutter reveal) */}
        <section className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#1a130e]">
          <div
            aria-hidden="true"
            className="hero-shutter-reveal pointer-events-none absolute inset-0 overflow-hidden"
          >
            <Image
              src="/images/testimonials-hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[72%_32%]"
            />
          </div>

          <div className="relative z-30 shrink-0 pt-4 sm:pt-[clamp(14px,2.8vh,26px)]">
            <Navbar onOpenModal={setModal} activePath="/testimonials" />
          </div>

          <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1230px] flex-1 flex-col justify-center px-5 pb-12 pt-10 sm:px-8 lg:px-6 lg:pb-[clamp(28px,5vh,56px)] lg:pt-[clamp(16px,3vh,36px)]">
            <div className="max-w-[540px]">
              <div className="hero-enter mb-4 flex items-center gap-3 sm:mb-5">
                <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#ff4c86]" />
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#ff8ab0]">
                  Testimonials &amp; Outcomes
                </span>
              </div>

              <h1 className="hero-enter hero-enter-delay-1 font-sans text-[clamp(2.35rem,min(4.6vw,8vh),3.95rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white">
                <span className="block">Built Around</span>
                <span className="block font-black italic text-[#ff4f8b]">
                  Real Professional
                </span>
                <span className="block">Outcomes</span>
              </h1>

              <p className="hero-enter hero-enter-delay-2 mt-5 max-w-[440px] text-[15.5px] font-medium leading-[1.58] text-white/90 sm:text-[17px]">
                Stories, sessions, and case studies from professionals navigating
                immigration and long-term global mobility with Smart Immigrant.
              </p>

              <div className="hero-enter hero-enter-delay-3 mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
                <a
                  href="#case-studies"
                  className="hero-btn-primary group inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-white"
                >
                  <span>Read case breakdowns</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => setModal("consult")}
                  className="inline-flex h-[50px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-white/80 bg-black/20 px-7 text-[15px] font-semibold text-white backdrop-blur-[2px] transition-colors duration-150 hover:bg-white/20"
                >
                  Book a free consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main id="main-content">
        {/* Section 2: 6-Cell Editorial Impact Stats Grid */}
        <section
          aria-label="Smart Immigrant impact metrics"
          className="w-full border-b border-[#e8e8ec] bg-[#fbfbfc]"
        >
          <div className="mx-auto w-full max-w-[1230px] px-5 py-12 sm:px-8 sm:py-16 lg:px-6">
            <div className="grid grid-cols-1 divide-y divide-[#e6e6eb] rounded-3xl border border-[#e6e6eb] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={stat.number}
                  className={`p-7 sm:p-8 ${
                    idx % 2 === 1 ? "sm:border-l sm:border-[#e6e6eb]" : ""
                  } ${
                    idx >= 2 ? "sm:border-t sm:border-[#e6e6eb]" : ""
                  } ${
                    idx % 3 !== 0 ? "lg:border-l lg:border-[#e6e6eb]" : "lg:border-l-0"
                  } ${
                    idx < 3 ? "lg:border-t-0" : "lg:border-t lg:border-[#e6e6eb]"
                  }`}
                >
                  <span className="text-[12px] font-bold tracking-[0.14em] text-[#cf1657]">
                    {stat.number}
                  </span>
                  <p className="mt-3 font-sans text-[clamp(2rem,3vw,2.75rem)] font-bold leading-none tracking-[-0.035em] text-[#0c0c0d]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[15.5px] font-bold text-[#151518]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#666870]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Video Stories Continuous Marquee + Client Directory */}
        <section
          id="video-stories"
          aria-labelledby="video-stories-heading"
          className="w-full overflow-x-clip bg-white py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-[1230px] px-5 text-center sm:px-8 lg:px-6">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
                Video Stories
              </span>
              <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
            </div>

            <h2
              id="video-stories-heading"
              className="mx-auto mt-4 max-w-[780px] font-sans text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0c0c0d]"
            >
              Immigration Success Stories From{" "}
              <span className="font-black italic text-[#e31860]">
                Global Professionals
              </span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-[590px] text-[15.5px] font-medium leading-[1.56] text-[#52545d] sm:text-[16.5px]">
              Hear directly from professionals discussing immigration pathways,
              profile-building strategies, and long-term global mobility goals.
            </p>
          </div>

          <div
            role="region"
            aria-label="Continuous client story recordings"
            className="story-marquee-viewport relative mt-12 w-full overflow-hidden py-2"
          >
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
              {FEATURED_STORIES.map((story) => (
                <TestimonialStoryCard
                  key={`t1-${story.id}`}
                  story={story}
                  onSelect={setSelectedStory}
                />
              ))}
              {FEATURED_STORIES.map((story) => (
                <TestimonialStoryCard
                  key={`t2-${story.id}`}
                  story={story}
                  onSelect={setSelectedStory}
                  duplicate
                />
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 px-5">
            <button
              type="button"
              onClick={() => setModal("community")}
              className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#111113] px-5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#2a2a2f]"
            >
              <span>The Other Immigration Journey</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Complete client roster chips from smartimmigrant.com/testimonials */}
          <div className="mx-auto mt-12 w-full max-w-[1060px] px-5 sm:px-8">
            <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7a7c84]">
              More featured EB-1A client stories
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {COMMUNITY_ROSTER.map((member) => (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => setModal("community")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e8e8ec] bg-[#fafafb] px-3.5 py-1.5 text-[13px] font-medium text-[#222226] transition-colors duration-150 hover:border-[#e31860]/40 hover:bg-[#fdf2f6] hover:text-[#b9124d]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e31860]" aria-hidden="true" />
                  <span>{member.name}</span>
                  <span className="text-[11px] font-semibold text-[#787a82]">
                    {member.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Written Testimonials ("In their words") */}
        <section
          aria-labelledby="in-their-words-heading"
          className="w-full border-y border-[#ececf0] bg-[#faf9fa] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-[1230px] px-5 sm:px-8 lg:px-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
                  In Their Words
                </span>
                <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
              </div>

              <h2
                id="in-their-words-heading"
                className="mx-auto mt-4 max-w-[700px] font-sans text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0c0c0d]"
              >
                What Professionals Say About{" "}
                <span className="font-black italic text-[#e31860]">
                  Smart Immigrant
                </span>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WRITTEN_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e7e7ec] border-t-2 border-t-[#e31860] bg-white p-7 shadow-[0_8px_24px_-16px_rgba(20,10,20,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote
                        className="h-5 w-5 text-[#e31860]/70"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="inline-flex items-center rounded-full bg-[#fdf1f5] px-2.5 py-0.5 text-[11px] font-bold tracking-[0.04em] text-[#c71452]">
                        {item.pathway}
                      </span>
                    </div>
                    <p className="mt-5 text-[15.5px] leading-[1.6] text-[#222226]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#efefef] pt-4">
                    <p className="text-[14px] font-bold text-[#111113]">{item.name}</p>
                    <p className="mt-0.5 text-[12.5px] text-[#6a6c75]">{item.context}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Case Studies & Strategic Breakdowns */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="w-full bg-white py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-[1230px] px-5 sm:px-8 lg:px-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
                  Case Studies
                </span>
                <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#e31860]" />
              </div>

              <h2
                id="case-studies-heading"
                className="mx-auto mt-4 font-sans text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0c0c0d]"
              >
                Case Studies &amp;{" "}
                <span className="font-black italic text-[#e31860]">
                  Strategic Breakdowns
                </span>
              </h2>

              <p className="mx-auto mt-3.5 max-w-[590px] text-[15.5px] font-medium leading-[1.56] text-[#52545d] sm:text-[16.5px]">
                Explore how professionals approached profile positioning,
                documentation strategy, and immigration pathway planning.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {shownCases.map((study) => (
                <article
                  key={study.id}
                  className="story-card group rounded-2xl border border-[#e6e6eb] bg-white p-6 transition-colors duration-150 hover:border-[#d5d5dc] hover:shadow-[0_14px_34px_-18px_rgba(20,10,20,0.16)] sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                    {/* Left numeral & badge */}
                    <div className="flex flex-row items-center gap-4 lg:col-span-2 lg:flex-col lg:items-start lg:gap-2.5">
                      <span className="font-sans text-[38px] font-bold leading-none tracking-[-0.04em] text-[#e31860] sm:text-[44px]">
                        {study.number}
                      </span>
                      <span className="inline-flex items-center rounded-xl bg-[#111113] px-3 py-1.5 text-[11px] font-semibold leading-tight tracking-[0.02em] text-white">
                        {study.badge}
                      </span>
                    </div>

                    {/* Center narrative */}
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-[#666870]">
                        <span className="font-semibold text-[#18181b]">{study.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.date}</span>
                      </div>

                      <h3 className="mt-2 font-sans text-[clamp(1.3rem,2vw,1.65rem)] font-bold leading-[1.2] tracking-[-0.025em] text-[#0c0c0d]">
                        {study.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-[1.6] text-[#4c4e57]">
                        {study.summary}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedCase(study)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[14.5px] font-bold text-[#cf1657] transition-colors hover:text-[#a80f44]"
                      >
                        <span>Read the breakdown</span>
                        <ArrowRight
                          className="story-card-arrow h-4 w-4"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Right structured metadata */}
                    <dl className="grid grid-cols-1 gap-3.5 border-t border-[#ececf0] pt-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-1">
                      {study.meta.map((entry) => (
                        <div key={entry.label}>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a7c84]">
                            {entry.label}
                          </dt>
                          <dd className="mt-0.5 text-[14px] font-semibold text-[#141416]">
                            {entry.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              ))}
            </div>

            {hasMoreCases && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCases(CASE_STUDIES.length)}
                  className="hero-btn-secondary inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#111113] bg-white px-7 text-[14.5px] font-bold text-[#0c0c0d]"
                >
                  Load more ({CASE_STUDIES.length - visibleCases} remaining)
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 6: Final CTA Band */}
        <section
          aria-labelledby="final-cta-heading"
          className="announcement-gradient w-full py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-[820px] px-5 text-center sm:px-8">
            <h2
              id="final-cta-heading"
              className="font-sans text-[clamp(2rem,4.2vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Approach Immigration With Clearer Direction
            </h2>
            <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.58] text-white/90 sm:text-[17px]">
              Connect with Smart Immigrant for structured guidance tailored to your
              professional background and immigration goals.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setModal("consult")}
                className="group inline-flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-8 text-[15.5px] font-bold text-[#0c0c0d] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.3)] transition-transform duration-150 hover:-translate-y-[1.5px] active:translate-y-0"
              >
                <span>Book Your Free Consultation</span>
                <ArrowRight
                  className="h-4 w-4 text-[#e31860] transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* Story preview modal */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ts-story-modal-title"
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
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#111113] shadow-sm hover:bg-[#f2f2f5]"
            >
              <X className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f1f4]">
              {selectedStory.kind === "video" && selectedStory.image ? (
                <Image
                  src={selectedStory.image}
                  alt={selectedStory.alt ?? selectedStory.fullName}
                  width={640}
                  height={400}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <AudioWaveformMini />
              )}
              <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[#111113]/85 px-3 py-1 text-[11px] font-semibold text-white">
                {selectedStory.badge} · {selectedStory.duration}
              </span>
            </div>

            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
                Story {selectedStory.number} ·{" "}
                {selectedStory.kind === "video" ? "Video recording" : "Audio recording"}
              </p>
              <h3
                id="ts-story-modal-title"
                className="mt-1.5 font-sans text-[26px] font-bold tracking-[-0.025em] text-[#0c0c0d]"
              >
                {selectedStory.fullName}&apos;s story
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4f515a]">
                {selectedStory.summary}
              </p>
              <p className="mt-4 rounded-xl bg-[#f7f7f9] px-3.5 py-2.5 text-[12.5px] text-[#5b5b62]">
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

      {/* Case study breakdown modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="relative max-h-[88svh] w-full max-w-[600px] overflow-y-auto rounded-3xl bg-white p-7 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close case breakdown"
              className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f4f4f6] text-[#111113] hover:bg-[#e7e7ec]"
            >
              <X className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-sans text-[13px] font-bold text-[#cf1657]">
                Case Study {selectedCase.number}
              </span>
              <span aria-hidden="true" className="text-[#c5c5cc]">·</span>
              <span className="inline-flex items-center rounded-full bg-[#111113] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                {selectedCase.badge}
              </span>
            </div>

            <h3
              id="case-modal-title"
              className="mt-3 pr-8 font-sans text-[24px] font-bold leading-snug tracking-[-0.025em] text-[#0c0c0d]"
            >
              {selectedCase.title}
            </h3>
            <p className="mt-1 text-[13.5px] font-medium text-[#666870]">
              {selectedCase.role} · {selectedCase.date}
            </p>

            <p className="mt-4 text-[15px] leading-[1.6] text-[#3f4149]">
              {selectedCase.summary}
            </p>

            <div className="mt-5 rounded-2xl border border-[#ececf0] bg-[#fafafb] p-4">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#111113]">
                Strategic highlights
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedCase.criteriaHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#222226]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#e31860]"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-[14px] font-semibold text-[#111113]">
              Outcome: <span className="font-normal text-[#4a4c54]">{selectedCase.outcome}</span>
            </p>

            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              className="hero-btn-primary mt-6 inline-flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full px-6 text-[15px] font-medium text-white"
            >
              Close breakdown
            </button>
          </div>
        </div>
      )}

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
