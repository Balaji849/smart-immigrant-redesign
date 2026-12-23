"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ActionModal from "./ActionModal";
import type { ModalKind } from "./Navbar";

interface AudienceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  evidence: { label: string; value: string }[];
}

const AUDIENCES: AudienceItem[] = [
  {
    id: "researchers",
    index: "01",
    title: "Researchers & Scientists",
    description:
      "Academics and innovators advancing their fields through publications, citations, patents, and peer-reviewed contributions.",
    tags: ["Citations", "Patents", "Peer review"],
    image: "/images/who-we-help/researchers.webp",
    alt: "Two researchers examining a microscope in a bright laboratory",
    evidence: [
      { label: "Original contributions", value: "14 cited works" },
      { label: "Critical role", value: "Lead engineer" },
      { label: "Press", value: "6 placements" },
      { label: "Judging", value: "4 panels" },
    ],
  },
  {
    id: "engineers",
    index: "02",
    title: "Engineers & Tech Professionals",
    description:
      "Staff engineers, AI leaders, and architects scaling high-impact systems, open-source platforms, and commercial products.",
    tags: ["Original work", "Judging", "Critical role"],
    image: "/images/who-we-help/engineers.webp",
    alt: "Two engineers collaborating over technical architecture on a laptop",
    evidence: [
      { label: "Original contributions", value: "2 patent filings" },
      { label: "Critical role", value: "Staff architect" },
      { label: "High salary", value: "Top 5% band" },
      { label: "Judging", value: "12 peer reviews" },
    ],
  },
  {
    id: "founders",
    index: "03",
    title: "Founders & Entrepreneurs",
    description:
      "Company builders recognized for venture-backed growth, industry disruption, executive leadership, and major media features.",
    tags: ["Venture scale", "Press", "Leadership"],
    image: "/images/who-we-help/founders.webp",
    alt: "Two startup founders reviewing product strategy on a tablet",
    evidence: [
      { label: "Critical role", value: "Co-founder & CEO" },
      { label: "Press", value: "8 major features" },
      { label: "Original contributions", value: "Series A platform" },
      { label: "Judging", value: "5 pitch panels" },
    ],
  },
  {
    id: "artists",
    index: "04",
    title: "Artists, Designers & Media",
    description:
      "Creative directors, filmmakers, and product designers whose exhibitions, awards, and published work shape modern culture.",
    tags: ["Exhibitions", "Awards", "Press"],
    image: "/images/who-we-help/artists.png",
    alt: "Creative artist and designer working on a digital pen display with a camera on her desk",
    evidence: [
      { label: "Artistic display", value: "3 showcases" },
      { label: "Awards", value: "4 juried honors" },
      { label: "Press", value: "7 editorial pieces" },
      { label: "Leading role", value: "Design director" },
    ],
  },
  {
    id: "medical",
    index: "05",
    title: "Medical & Healthcare",
    description:
      "Physicians, clinical researchers, and regulatory specialists driving breakthroughs in patient outcomes, trials, and compliance.",
    tags: ["Clinical trials", "Publications", "Critical role"],
    image: "/images/who-we-help/medical.webp",
    alt: "Two healthcare specialists reviewing clinical charts on a tablet",
    evidence: [
      { label: "Scholarly articles", value: "12+ papers" },
      { label: "Original contributions", value: "Regulatory lead" },
      { label: "Judging", value: "6 journal reviews" },
      { label: "Press", value: "5 citations" },
    ],
  },
];

export default function WhoWeHelp() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState<ModalKind>(null);

  const active = AUDIENCES[activeIndex];
  const totalLabel = String(AUDIENCES.length).padStart(2, "0");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((idx + 1) % AUDIENCES.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((idx - 1 + AUDIENCES.length) % AUDIENCES.length);
    }
  };

  return (
    <section
      id="who-we-help"
      aria-labelledby="who-we-help-heading"
      className="relative flex w-full flex-col justify-center bg-[#f8f2ee] py-14 sm:py-16 lg:min-h-[100svh] lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1230px] px-5 sm:px-8 lg:px-6">
        {/* Centered section header matching SUCCESS STORIES */}
        <div className="mx-auto max-w-[980px] text-center">
          <div className="flex items-center justify-center gap-3">
         
            <span className="text-[24px] font-bold uppercase tracking-[0.14em] text-[#cf1657]">
              Who We Help
            </span>
          
          </div>

          <h2
            id="who-we-help-heading"
            className="mt-3.5 font-sans text-[clamp(2.1rem,4.1vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.032em] text-[#0c0c0d] lg:whitespace-nowrap"
          >
            Built for outstanding{" "}
            <span className="font-black italic text-[#e31860] tracking-[-0.028em]">
              global talent.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.55] text-[#4c4849] sm:text-[15.5px]">
            Smart Immigrant as No.1 Global Immigration consultant guides
            professionals across industries navigate immigration, permanent
            residency, global mobility pathways, and{" "}
            <span className="whitespace-nowrap font-semibold text-[#cf1657]">
              EB-1A Visa
            </span>{" "}
            opportunities through strategic{" "}
            <span className="font-semibold text-[#cf1657]">guidance.</span>
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left column: Interactive Category List */}
          <div className="lg:col-span-6">
            {/* Interactive 01–05 Tab List */}
            <div
              role="tablist"
              aria-label="Immigration talent categories"
              aria-orientation="vertical"
              className="border-t border-[#e3d8d2]"
            >
              {AUDIENCES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    id={`audience-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`audience-panel-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`group flex w-full cursor-pointer items-center justify-between border-b py-4 text-left transition-colors duration-150 sm:py-5 ${
                      isActive
                        ? "border-[#e31860]/40 bg-white/45 px-3 -mx-3 rounded-lg"
                        : "border-[#e3d8d2] hover:text-[#111113]"
                    }`}
                  >
                    <span className="flex items-center gap-4 sm:gap-5">
                      <span
                        className={`text-[12px] font-semibold tracking-[0.06em] transition-colors ${
                          isActive ? "text-[#cf1657]" : "text-[#8a807e]"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-sans text-[19px] tracking-[-0.02em] transition-colors sm:text-[22px] ${
                          isActive
                            ? "font-bold text-[#0c0c0d]"
                            : "font-medium text-[#5d5657] group-hover:text-[#0c0c0d]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4.5 w-4.5 shrink-0 transition-transform duration-150 ${
                        isActive
                          ? "translate-x-1 text-[#e31860]"
                          : "text-[#6b6362] group-hover:translate-x-0.5 group-hover:text-[#0c0c0d]"
                      }`}
                      strokeWidth={isActive ? 2.2 : 1.7}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Studio cutout visual + white qualifying evidence card */}
          <div className="lg:col-span-6 lg:pl-4">
            <div
              key={active.id}
              id={`audience-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`audience-tab-${active.id}`}
              className="tab-panel-fade"
            >
              {/* Clean transparent cutout resting directly atop the white detail card */}
              <div className="relative mx-auto -mb-2 h-[185px] w-full max-w-[340px] sm:h-[205px] sm:max-w-[380px]">
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Detail & Sample Evidence Card */}
              <div className="relative z-10 rounded-2xl border border-[#e7ddd8] bg-white p-6 shadow-[0_14px_34px_-22px_rgba(32,14,22,0.16)] sm:p-7">
                <p className="text-[12px] font-bold tracking-[0.12em] text-[#cf1657]">
                  {active.index} / {totalLabel}
                </p>

                <h3 className="mt-2.5 font-sans text-[clamp(1.6rem,2.4vw,2rem)] font-bold leading-tight tracking-[-0.025em] text-[#0c0c0d]">
                  {active.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.58] text-[#4c4849]">
                  {active.description}
                </p>

                {/* Criteria tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-[#fceef2] px-3.5 py-1 text-[12.5px] font-semibold text-[#7d243b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Inner sample evidence box */}
                <div className="mt-6 rounded-xl border border-[#efe6e1] bg-[#f8f2ee] p-5">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7c5358]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#e31860]"
                    />
                    Sample Evidence: Qualifying Criteria
                  </p>

                  <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    {active.evidence.map((row) => (
                      <div key={row.label}>
                        <dt className="text-[12.5px] font-medium text-[#6f6664]">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 text-[15px] font-bold text-[#0c0c0d]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered bottom CTA */}
        <div className="mt-9 flex justify-center sm:mt-10">
          <button
            type="button"
            onClick={() => setModal("evaluation")}
            className="group inline-flex h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#111113] px-8 text-[15px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(17,17,19,0.45)] transition-all duration-150 hover:-translate-y-[1.5px] hover:bg-[#232328] active:translate-y-0"
          >
            <span>Get your profile evaluated</span>
            <ArrowRight
              className="h-4 w-4 text-[#ff4f8b] transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Hidden preload links ensure instant tab switches with zero blank frames */}
      <div aria-hidden="true" className="sr-only">
        {AUDIENCES.map((item) => (
          <Image
            key={`preload-${item.id}`}
            src={item.image}
            alt=""
            width={16}
            height={10}
            loading="eager"
          />
        ))}
      </div>

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </section>
  );
}
