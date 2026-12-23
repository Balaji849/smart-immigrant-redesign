"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { pressStories } from "@/data/press";
import { pressImages } from "@/data/pressImages";

const topics = ["All news", "Immigration", "Founder", "Technology"] as const;
const previewSize = 4;
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function Article({ story }: { story: typeof pressStories[number] }) {
  const { publication, image, date, title, href } = story;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="group flex min-w-0 flex-col rounded-[22px] border border-[#e7e5e5] bg-white p-2.5 shadow-[0_12px_28px_-20px_#392a2830] hover:border-[#efb6ca] motion-safe:transition-transform motion-safe:hover:-translate-y-1 motion-safe:active:scale-[.99]">
      <div className="aspect-video overflow-hidden rounded-[14px] bg-[#f8f2ee]">
        <Image src={pressImages[image]} alt="" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-[#030a49]">
          {publication}
          <ArrowUpRight size={18} aria-hidden className="shrink-0 group-hover:text-[#cf1657]" />
        </div>
        <h3 className="mt-2 mb-5 text-[18px] leading-[1.28] font-bold tracking-[-.022em] text-pretty">{title}</h3>
        <time className="mt-auto text-[13px] font-medium text-[#646470]" dateTime={date}>{dateFormat.format(new Date(date))}</time>
      </div>
    </a>
  );
}

export default function PressArchive() {
  const [topic, setTopic] = useState<typeof topics[number]>("All news");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const term = query.trim().toLowerCase();
  const matches = pressStories.filter(story =>
    (topic === "All news" || story.category === topic) &&
    `${story.publication} ${story.title} ${story.date}`.toLowerCase().includes(term)
  );
  const showAll = expanded || !!term;
  const stories = showAll ? matches : matches.slice(0, previewSize);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex" role="group" aria-label="Filter news by topic">
          {topics.map(name => (
            <button key={name} type="button" aria-pressed={topic === name}
              onClick={() => setTopic(name)}
              className="min-h-11 cursor-pointer rounded-full border border-[#e3e3ea] px-3 text-sm font-bold text-[#030a49] transition-colors hover:border-[#030a49] aria-pressed:border-[#030a49] aria-pressed:bg-[#030a49] aria-pressed:text-white sm:px-5">
              {name} <span className="ml-1 text-xs tabular-nums opacity-75">
                {name === "All news" ? pressStories.length : pressStories.filter(story => story.category === name).length}
              </span>
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2.5 rounded-full border border-[#dedee6] px-4 text-sm text-[#51515e] focus-within:ring-2 focus-within:ring-[#cf1657]">
          <Search size={17} aria-hidden />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)}
            aria-label="Search news by headline, publication or year" placeholder="Search news or publication"
            className="min-w-0 flex-1 text-[#191921] placeholder:text-[#656572] focus-visible:outline-none lg:w-52" />
        </label>
      </div>
      <p role="status" className="sr-only">Showing {stories.length} of {matches.length} stories</p>
      <div id="press-stories" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {stories.map(story => <Article key={story.href} story={story} />)}
      </div>
      {matches.length === 0 && (
        <div className="py-10 text-center">
          <p>No stories match this search.</p>
          <button type="button" onClick={() => { setQuery(""); setTopic("All news"); }}
            className="mx-auto mt-2 flex min-h-11 cursor-pointer items-center gap-2 font-bold text-[#cf1657]">
            <X size={16} aria-hidden /> Clear filters
          </button>
        </div>
      )}
      {!term && matches.length > previewSize && (
        <button type="button" aria-controls="press-stories" aria-expanded={expanded}
          onClick={event => {
            setExpanded(!expanded);
            if (expanded) {
              document.getElementById("press")?.scrollIntoView({ behavior: "instant" });
            } else if (event.detail === 0) {
              requestAnimationFrame(() => document.querySelectorAll<HTMLAnchorElement>("#press-stories a")[previewSize]?.focus());
            }
          }}
          className="mx-auto mt-8 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#030a49] px-6 text-sm font-bold text-white hover:bg-[#101965] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[.98]">
          {expanded ? "Show fewer stories" : `Show all ${matches.length} stories`}
          <ChevronDown size={17} aria-hidden className={expanded ? "rotate-180" : ""} />
        </button>
      )}
    </div>
  );
}
