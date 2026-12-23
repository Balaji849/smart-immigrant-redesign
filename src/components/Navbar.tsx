"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useMorphingScroll } from "@/components/ui/morphing-scroll-navbar";

export type ModalKind =
  | "evaluation"
  | "consult"
  | "signin"
  | "community"
  | null;

interface NavbarProps {
  onOpenModal: (kind: Exclude<ModalKind, null>) => void;
  activePath?: string;
}

interface DropdownItem {
  label: string;
  description: string;
  href: string;
}

const SERVICES_ITEMS: DropdownItem[] = [
  {
    label: "EB-1A Extraordinary Ability",
    description: "End-to-end profile building & petition strategy",
    href: "/#visa-pathways",
  },
  {
    label: "O-1A Visa Advisory",
    description: "Fast-track extraordinary ability work visa roadmap",
    href: "/#visa-pathways",
  },
  {
    label: "EB-2 NIW Strategy",
    description: "National Interest Waiver positioning for leaders",
    href: "/#visa-pathways",
  },
  {
    label: "Profile Evaluation",
    description: "Honest criteria gap review before you file",
    href: "#evaluation",
  },
];

const RESOURCES_ITEMS: DropdownItem[] = [
  {
    label: "Free Resources",
    description: "Webinars, guides, newsletter and community",
    href: "/#resources",
  },
  {
    label: "Immigration Community",
    description: "Real cases & answers from past petitioners",
    href: "#community",
  },
  {
    label: "EB-1A Criteria Guide",
    description: "How USCIS evaluates extraordinary ability",
    href: "#resources-guide",
  },
  {
    label: "Case Frameworks",
    description: "Evidence checklists & narrative structures",
    href: "#resources-frameworks",
  },
  {
    label: "Visa Glossary",
    description: "Plain-English definitions of key terms",
    href: "#glossary",
  },
];

const NAV_LINKS = [
  { label: "Blogs", href: "#blogs" },
  { label: "Press", href: "/#press" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Glossary", href: "#glossary" },
  { label: "FAQ", href: "#faq" },
  { label: "About us", href: "/#about" },
  { label: "Contact us", href: "#contact" },
  { label: "H-1B", href: "#h1b" },
];

function SmartImmigrantLogo({ compact, floating }: { compact: boolean; floating: boolean }) {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center rounded-full py-1 pr-1 transition-[transform,opacity] duration-300 hover:-translate-y-px hover:opacity-90 focus-visible:outline-offset-4 motion-reduce:transition-none"
      aria-label="Smart Immigrant home"
    >
      <Image
        src="/images/logo.webp"
        alt="Smart Immigrant"
        width={600}
        height={185}
        priority
        className={`w-auto object-contain transition-[height] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          compact
            ? "h-[26px] sm:h-[28px]"
            : floating
              ? "h-[30px] sm:h-[31px]"
              : "h-[31px] sm:h-[34px] xl:h-[36px]"
        }`}
      />
    </Link>
  );
}

export default function Navbar({ onOpenModal, activePath = "/" }: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<"services" | "resources" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"services" | "resources" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const [restingTop, setRestingTop] = useState<number | null>(null);

  const trackedLinks = useMemo(
    () => [
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Who We Help", href: "/#who-we-help" },
      { label: "Our Approach", href: "/#our-approach" },
      { label: "Visa Pathways", href: "/#visa-pathways" },
      { label: "About us", href: "/#about" },
      { label: "Press", href: "/#press" },
      { label: "Resources", href: "/#resources" },
    ],
    []
  );

  const { floating, compact, progress, activeHref } = useMorphingScroll(trackedLinks);
  const [linksClipped, setLinksClipped] = useState(false);

  useEffect(() => {
    const spacer = spacerRef.current;
    if (!spacer) return;
    const measure = () => {
      const top = Math.round(spacer.getBoundingClientRect().top + window.scrollY);
      setRestingTop(top);
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    const bar = document.querySelector('[aria-label="Community announcement"]');
    if (ro && bar) ro.observe(bar);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (compact) {
      setOpenDropdown(null);
      setLinksClipped(true);
      return;
    }
    const timer = window.setTimeout(() => setLinksClipped(false), 440);
    return () => window.clearTimeout(timer);
  }, [compact]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleDropdown = (name: "services" | "resources") => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const isLinkActive = (href: string) => {
    if (activePath === "/testimonials" && href === "/testimonials") return true;
    if (activePath === "/" && floating && href.startsWith("/#") && activeHref === href) {
      return true;
    }
    return false;
  };

  return (
    <>
      {/* Scroll progress indicator bar pinned to top of viewport */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[101] h-[2px] origin-left bg-gradient-to-r from-[#cf1657] to-[#ff4f8b] will-change-transform motion-reduce:transition-none"
      />

      {/* Layout spacer matching the resting navbar height so hero framing never shifts */}
      <div
        ref={spacerRef}
        aria-hidden="true"
        className="h-[60px] w-full shrink-0 sm:h-[clamp(60px,8vh,70px)] xl:h-[clamp(60px,8.2vh,72px)]"
      />

      {/* Morphing fixed floating navigation bar (pure Tailwind CSS) */}
      <header
        style={!floating && restingTop !== null ? { top: `${restingTop}px` } : undefined}
        className={[
          "pointer-events-none fixed inset-x-0 z-[100] flex justify-center px-2.5 min-[320px]:px-3 sm:px-6 lg:px-8",
          "transition-[top] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          floating
            ? "top-3"
            : "top-[calc(42px+16px)] sm:top-[calc(clamp(40px,5.2vh,48px)+clamp(14px,2.8vh,26px))]",
        ].join(" ")}
      >
        <div
          ref={navRef}
          className={[
            "pointer-events-auto relative w-full",
            "transition-[max-width] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            compact
              ? "max-w-[500px] sm:max-w-[560px]"
              : floating
                ? "max-w-[1200px]"
                : "max-w-[1230px]",
          ].join(" ")}
        >
          <nav
            aria-label="Primary navigation"
            className={[
              "flex w-full items-center justify-between rounded-full border",
              "transition-[height,padding,background-color,border-color,box-shadow,gap] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              compact
                ? "h-[52px] gap-3 border-black/10 bg-white/80 pl-4 pr-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_14px_40px_-20px_rgba(12,12,24,0.45)] backdrop-blur-xl backdrop-saturate-[170%]"
                : floating
                  ? "h-[58px] gap-3 border-black/10 bg-white/82 pl-5 pr-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_14px_40px_-20px_rgba(12,12,24,0.42)] backdrop-blur-xl backdrop-saturate-[170%]"
                  : "nav-pill-shadow h-[60px] border-transparent bg-white/[0.97] pl-4 pr-3 backdrop-blur-md sm:h-[clamp(60px,8vh,70px)] sm:pl-5 sm:pr-3.5 xl:h-[clamp(60px,8.2vh,72px)] xl:pl-5 xl:pr-3.5",
            ].join(" ")}
          >
            {/* Left: Brand logo */}
            <SmartImmigrantLogo compact={compact} floating={floating} />

            {/* Center: Desktop links (collapse smoothly when scrolling down, restore on scroll up) */}
            <ul
              aria-hidden={compact || undefined}
              className={[
                "hidden min-w-0 items-center xl:flex",
                "transition-[max-width,opacity,transform,gap] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                compact
                  ? "pointer-events-none max-w-0 -translate-y-2 gap-0 overflow-hidden opacity-0"
                  : floating
                    ? `max-w-[780px] translate-y-0 gap-2 opacity-100 ${linksClipped ? "overflow-hidden" : ""}`
                    : `max-w-[780px] translate-y-0 gap-2.5 opacity-100 ${linksClipped ? "overflow-hidden" : ""}`,
              ].join(" ")}
            >
              {/* Services dropdown */}
              <li className="relative">
                <button
                  type="button"
                  tabIndex={compact ? -1 : 0}
                  aria-expanded={openDropdown === "services"}
                  aria-haspopup="menu"
                  onClick={() => toggleDropdown("services")}
                  className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-2 text-[14px] font-medium tracking-[-0.01em] text-[#1a1a1c] transition-colors duration-150 hover:text-[#df185c]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#3a3a3e] transition-transform duration-150 ${
                      openDropdown === "services" ? "rotate-180 text-[#df185c]" : ""
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {openDropdown === "services" && !compact && (
                  <div
                    role="menu"
                    aria-label="Services submenu"
                    className="absolute left-0 top-[calc(100%+14px)] z-50 w-[300px] rounded-2xl border border-black/[0.06] bg-white p-2 shadow-[0_20px_50px_-14px_rgba(20,10,20,0.22)]"
                  >
                    {SERVICES_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={(e) => {
                          setOpenDropdown(null);
                          if (item.href.startsWith("/")) return;
                          e.preventDefault();
                          onOpenModal("evaluation");
                        }}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#fdf2f6]"
                      >
                        <span className="block text-[14px] font-semibold text-[#111113]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5a5a60]">
                          {item.description}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </li>

              {/* Resources dropdown */}
              <li className="relative">
                <button
                  type="button"
                  tabIndex={compact ? -1 : 0}
                  aria-expanded={openDropdown === "resources"}
                  aria-haspopup="menu"
                  onClick={() => toggleDropdown("resources")}
                  className={[
                    "relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 hover:text-[#df185c]",
                    "after:absolute after:inset-x-1.5 after:bottom-[3px] after:h-[2px] after:origin-left after:rounded-full after:bg-[#cf1657] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                    isLinkActive("/#resources")
                      ? "text-[#cf1657] after:scale-x-100"
                      : "text-[#1a1a1c] after:scale-x-0",
                  ].join(" ")}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#3a3a3e] transition-transform duration-150 ${
                      openDropdown === "resources" ? "rotate-180 text-[#df185c]" : ""
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {openDropdown === "resources" && !compact && (
                  <div
                    role="menu"
                    aria-label="Resources submenu"
                    className="absolute left-0 top-[calc(100%+14px)] z-50 w-[290px] rounded-2xl border border-black/[0.06] bg-white p-2 shadow-[0_20px_50px_-14px_rgba(20,10,20,0.22)]"
                  >
                    {RESOURCES_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={(e) => {
                          setOpenDropdown(null);
                          if (item.href.startsWith("/")) return;
                          e.preventDefault();
                          onOpenModal("community");
                        }}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#fdf2f6]"
                      >
                        <span className="block text-[14px] font-semibold text-[#111113]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5a5a60]">
                          {item.description}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </li>

              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                const linkClasses = [
                  "relative whitespace-nowrap rounded-full px-1 py-2 text-[14px] tracking-[-0.01em] transition-colors duration-150 hover:text-[#df185c]",
                  "after:absolute after:inset-x-1 after:bottom-[3px] after:h-[2px] after:origin-left after:rounded-full after:bg-[#cf1657] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                  active
                    ? "font-bold text-[#cf1657] after:scale-x-100"
                    : "font-medium text-[#1a1a1c] after:scale-x-0 hover:after:scale-x-100",
                ].join(" ");

                return (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link
                        href={link.href}
                        tabIndex={compact ? -1 : 0}
                        aria-current={active ? "location" : undefined}
                        onClick={() => setOpenDropdown(null)}
                        className={linkClasses}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        tabIndex={compact ? -1 : 0}
                        onClick={(e) => {
                          e.preventDefault();
                          setOpenDropdown(null);
                          onOpenModal(link.label === "Contact us" ? "consult" : "community");
                        }}
                        className={linkClasses}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Right: CTA buttons (desktop) */}
            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              <button
                type="button"
                onClick={() => onOpenModal("signin")}
                className={[
                  "inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#f4f4f6] font-medium tracking-[-0.01em] text-[#141416] hover:-translate-y-px hover:bg-[#e9eaee] active:translate-y-0 active:scale-[0.97]",
                  "transition-[height,padding,font-size,background-color,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  compact
                    ? "h-[36px] px-4 text-[12.5px]"
                    : floating
                      ? "h-[38px] px-4 text-[13px]"
                      : "h-[42px] px-5 text-[14px]",
                ].join(" ")}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenModal("consult")}
                className={[
                  "group inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#d61657] to-[#e41b60] font-medium tracking-[-0.01em] text-white shadow-[0_6px_18px_-6px_rgba(216,22,87,0.45)] hover:-translate-y-px hover:brightness-95 active:translate-y-0 active:scale-[0.97]",
                  "transition-[height,padding,font-size,filter,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  compact
                    ? "h-[36px] px-4 text-[12.5px]"
                    : floating
                      ? "h-[40px] px-4 text-[13.5px]"
                      : "h-[44px] px-5 text-[14px]",
                ].join(" ")}
              >
                <span>{compact ? "Free Consult" : "Book a Free Consult"}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Mobile & Tablet right controls */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={() => onOpenModal("consult")}
                className={[
                  "hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#d61657] to-[#e41b60] font-medium text-white shadow-[0_4px_14px_-4px_rgba(216,22,87,0.4)] transition-[height,padding,font-size,opacity] duration-300 hover:opacity-95 sm:inline-flex motion-reduce:transition-none",
                  compact ? "h-[36px] px-3.5 text-[12.5px]" : "h-[40px] px-4 text-[13.5px]",
                ].join(" ")}
              >
                <span>{compact ? "Free Consult" : "Book a Free Consult"}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={[
                  "inline-flex cursor-pointer items-center justify-center rounded-full bg-[#f4f4f6] text-[#111113] transition-[height,width,background-color] duration-300 hover:bg-[#e8e8ec] motion-reduce:transition-none",
                  compact ? "h-[36px] w-[36px]" : "h-11 w-11",
                ].join(" ")}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>

          {/* Mobile / Tablet Navigation Drawer */}
          {mobileOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-[calc(100%+10px)] z-50 max-h-[calc(100svh-120px)] overflow-y-auto rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_24px_60px_-14px_rgba(16,8,16,0.28)] xl:hidden"
            >
              <div className="space-y-1">
                {/* Collapsible Services */}
                <button
                  type="button"
                  aria-expanded={mobileSection === "services"}
                  onClick={() =>
                    setMobileSection((prev) => (prev === "services" ? null : "services"))
                  }
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-3 text-left text-[15.5px] font-semibold text-[#111113] hover:bg-[#f7f7f9]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "services" ? "rotate-180 text-[#df185c]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSection === "services" && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#f4bfd1] pb-2 pl-3">
                    {SERVICES_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (item.href.startsWith("/")) return;
                          e.preventDefault();
                          onOpenModal("evaluation");
                        }}
                        className="flex min-h-[44px] flex-col justify-center rounded-lg px-2 py-1.5 hover:bg-[#fdf2f6]"
                      >
                        <span className="text-[14px] font-semibold text-[#111113]">
                          {item.label}
                        </span>
                        <span className="text-[12.5px] text-[#5c5c63]">{item.description}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Collapsible Resources */}
                <button
                  type="button"
                  aria-expanded={mobileSection === "resources"}
                  onClick={() =>
                    setMobileSection((prev) => (prev === "resources" ? null : "resources"))
                  }
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-3 text-left text-[15.5px] font-semibold text-[#111113] hover:bg-[#f7f7f9]"
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "resources" ? "rotate-180 text-[#df185c]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSection === "resources" && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#f4bfd1] pb-2 pl-3">
                    {RESOURCES_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (item.href.startsWith("/")) return;
                          e.preventDefault();
                          onOpenModal("community");
                        }}
                        className="flex min-h-[44px] flex-col justify-center rounded-lg px-2 py-1.5 hover:bg-[#fdf2f6]"
                      >
                        <span className="text-[14px] font-semibold text-[#111113]">
                          {item.label}
                        </span>
                        <span className="text-[12.5px] text-[#5c5c63]">{item.description}</span>
                      </a>
                    ))}
                  </div>
                )}

                {NAV_LINKS.map((link) =>
                  link.href.startsWith("/") ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      aria-current={activePath === link.href ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-xl px-3 text-[15.5px] hover:bg-[#f7f7f9] ${
                        activePath === link.href
                          ? "font-bold text-[#df185c]"
                          : "font-medium text-[#18181b]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        onOpenModal(link.label === "Contact us" ? "consult" : "community");
                      }}
                      className="flex min-h-[44px] items-center rounded-xl px-3 text-[15.5px] font-medium text-[#18181b] hover:bg-[#f7f7f9]"
                    >
                      {link.label}
                    </a>
                  )
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-black/[0.06] pt-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal("signin");
                  }}
                  className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#f4f4f6] px-5 text-[15px] font-medium text-[#141416] hover:bg-[#e9eaee]"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal("consult");
                  }}
                  className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d61657] to-[#e41b60] px-5 text-[15px] font-medium text-white"
                >
                  <span>Book a Free Consult</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
