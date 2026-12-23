"use client";

import React, { useEffect } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import type { ModalKind } from "./Navbar";

interface ActionModalProps {
  modal: ModalKind;
  onClose: () => void;
}

const MODAL_CONTENT: Record<
  Exclude<ModalKind, null>,
  { badge: string; title: string; body: string; highlights: string[]; cta: string }
> = {
  evaluation: {
    badge: "Profile Evaluation",
    title: "Start your extraordinary ability evaluation",
    body: "Share your background across EB-1A, O-1A, or EB-2 NIW criteria to map your strongest evidence and next milestones.",
    highlights: [
      "Benchmark against USCIS final merits standards",
      "Identify highest-leverage evidence gaps",
      "Receive a structured timeline & positioning brief",
    ],
    cta: "Close preview",
  },
  consult: {
    badge: "Free Consultation",
    title: "Book a strategy consultation",
    body: "Connect with an immigration strategist to review your visa pathway, timeline, and long-term permanent residency plan.",
    highlights: [
      "30-minute 1:1 roadmap call",
      "EB-1A, O-1A & EB-2 NIW pathway comparison",
      "No-obligation eligibility overview",
    ],
    cta: "Close preview",
  },
  signin: {
    badge: "Client Portal",
    title: "Sign in to Smart Immigrant",
    body: "This is a frontend-only interface preview. Authentication and account access are not enabled in this build.",
    highlights: [
      "Case milestones & document tracker",
      "Community threads & case breakdowns",
      "Advisor feedback workspace",
    ],
    cta: "Back to landing page",
  },
  community: {
    badge: "Immigration Community",
    title: "Real people. Real cases. Real answers.",
    body: "Join 10,000+ founders, researchers, and engineers across 40+ countries sharing firsthand EB-1A, O-1A, and NIW lessons since 2021.",
    highlights: [
      "Peer-reviewed petition timelines",
      "Weekly Q&A sessions with past approvals",
      "Curated guides & evidence playbooks",
    ],
    cta: "Back to landing page",
  },
};

export default function ActionModal({ modal, onClose }: ActionModalProps) {
  useEffect(() => {
    if (!modal) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const content = MODAL_CONTENT[modal];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] rounded-3xl bg-white p-7 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f4f4f6] text-[#111113] transition-colors hover:bg-[#e7e7ec]"
        >
          <X className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
        </button>

        <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf0f5] px-3 py-1 text-[12px] font-bold tracking-[0.01em] text-[#cf1454]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e31860]" aria-hidden="true" />
          {content.badge}
        </span>

        <h2
          id="modal-title"
          className="mt-4 text-[24px] font-bold leading-tight tracking-[-0.025em] text-[#0c0c0d]"
        >
          {content.title}
        </h2>

        <p className="mt-2.5 text-[15px] leading-relaxed text-[#45454b]">
          {content.body}
        </p>

        <ul className="mt-5 space-y-2.5">
          {content.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#1d1d21]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#df185c]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-xl bg-[#f7f7f9] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#5b5b62]">
          Frontend-only preview — no backend, login, or booking submission is connected.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="hero-btn-primary mt-5 inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium text-white"
        >
          <span>{content.cta}</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
