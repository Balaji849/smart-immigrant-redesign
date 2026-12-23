"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Github, Share2 } from "lucide-react";

export type ScrollNavLink = {
  label: string;
  href: string;
};

export type MorphingScrollNavbarProps = {
  brand?: ReactNode;
  links?: ScrollNavLink[];
  githubUrl?: string;
  socialUrl?: string;
  className?: string;
};

const DEFAULT_LINKS: ScrollNavLink[] = [
  { label: "How it works", href: "#how" },
  { label: "Control", href: "#control" },
  { label: "Assurance", href: "#assurance" },
  { label: "Developers", href: "#developers" },
  { label: "FAQ", href: "#faq" },
];

export function useMorphingScroll(links: ScrollNavLink[]) {
  const [atTop, setAtTop] = useState(true);
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [progress, setProgress] = useState(0);
  const [activeHref, setActiveHref] = useState(links[0]?.href ?? "");

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      setAtTop(y < 8);
      if (delta > 4) setDirection("down");
      else if (delta < -4) setDirection("up");

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      const marker = y + window.innerHeight * 0.34;
      let next = "";
      for (const link of links) {
        const hashIdx = link.href.indexOf("#");
        if (hashIdx === -1) continue;
        const id = link.href.slice(hashIdx + 1);
        if (!id) continue;
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) {
          next = link.href;
        }
      }
      setActiveHref(next || (links[0]?.href ?? ""));

      lastY = y;
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [links]);

  const floating = !atTop;
  const compact = floating && direction === "down";

  return { atTop, floating, compact, direction, progress, activeHref };
}

export function MorphingScrollNavbar({
  brand = (
    <>
      Return<span className="text-[#cf1657]">Split</span>
    </>
  ),
  links = DEFAULT_LINKS,
  githubUrl = "https://github.com",
  socialUrl = "https://x.com",
  className = "",
}: MorphingScrollNavbarProps) {
  const { floating, compact, progress, activeHref } = useMorphingScroll(links);

  return (
    <>
      {/* Scroll progress indicator bar */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[101] h-[2px] origin-left bg-gradient-to-r from-[#cf1657] to-[#ff4f8b] will-change-transform motion-reduce:transition-none"
      />

      {/* Morphing floating navigation shell (Tailwind CSS only) */}
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-3 font-sans text-[#0f0f11] sm:px-5 ${className}`}
      >
        <div
          className={[
            "pointer-events-auto flex w-full items-center justify-between border",
            "transition-[max-width,height,margin-top,padding,background-color,border-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.34,1.32,0.5,1)] motion-reduce:transition-none",
            compact
              ? "mt-3 h-[52px] max-w-[560px] gap-3 rounded-full border-black/10 bg-white/80 px-2.5 pl-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_14px_40px_-20px_rgba(12,12,24,0.42)] backdrop-blur-xl backdrop-saturate-[170%]"
              : floating
                ? "mt-3 h-[58px] max-w-[960px] gap-5 rounded-full border-black/10 bg-white/75 px-2.5 pl-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_14px_40px_-20px_rgba(12,12,24,0.42)] backdrop-blur-xl backdrop-saturate-[170%]"
                : "mt-0 h-[68px] max-w-[1180px] gap-5 rounded-[20px] border-transparent bg-transparent px-3 pl-5",
          ].join(" ")}
        >
          <a
            href="#top"
            aria-label="Go to top"
            className={`shrink-0 font-extrabold leading-none tracking-[-0.045em] transition-[font-size,transform] duration-[380ms] ease-[cubic-bezier(0.34,1.2,0.5,1)] hover:-translate-y-px motion-reduce:transition-none ${
              compact ? "text-[22px]" : "text-[25px]"
            }`}
          >
            {brand}
          </a>

          <div
            className={[
              "hidden items-center overflow-hidden transition-[max-width,opacity,transform,gap] duration-[420ms] ease-[cubic-bezier(0.34,1.2,0.5,1)] md:flex motion-reduce:transition-none",
              compact
                ? "pointer-events-none max-w-0 -translate-y-2 gap-0 opacity-0"
                : "max-w-[640px] translate-y-0 gap-7 opacity-100",
            ].join(" ")}
          >
            {links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "relative whitespace-nowrap text-[14px] font-medium transition-colors duration-150",
                    "after:absolute after:inset-x-0 after:-bottom-[5px] after:h-[2px] after:origin-left after:rounded-full after:bg-[#cf1657] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                    isActive
                      ? "text-[#0c0c0d] after:scale-x-100"
                      : "text-[#595b63] hover:text-[#0c0c0d] after:scale-x-0 hover:after:scale-x-100",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub in a new tab"
              className={[
                "inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white text-[#0f0f11] font-semibold whitespace-nowrap transition-[height,padding,font-size,transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-neutral-50 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none",
                compact ? "h-[36px] px-3 text-[12.5px]" : "h-[42px] px-4 text-[13.5px]",
              ].join(" ")}
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href={socialUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open social link in a new tab"
              className={[
                "inline-flex items-center justify-center rounded-full border border-black/10 bg-white text-[#0f0f11] transition-[height,width,transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-neutral-50 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none",
                compact ? "h-[36px] w-[36px]" : "h-[42px] w-[42px]",
              ].join(" ")}
            >
              <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
