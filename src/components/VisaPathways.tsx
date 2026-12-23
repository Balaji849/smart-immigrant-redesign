"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Clock,
  IdCard,
  Layers,
  Medal,
  Rocket,
  Scale,
  Shuffle,
  Star,
  X,
} from "lucide-react";
import { COMPARISON_ROWS, VISA_PATHWAYS, type PathwayId } from "@/data/visaPathways";
import ActionModal from "./ActionModal";
import PathwayGlassCard from "./PathwayGlassCard";
import styles from "./VisaPathways.module.css";

const tabIcons = { eb1a: Medal, o1a: Rocket, eb2niw: Layers };
const rowIcons = {
  visa: IdCard,
  employer: BriefcaseBusiness,
  self: Star,
  recognition: Award,
  timeline: Clock,
  flex: Shuffle,
};

export default function VisaPathways() {
  const [activeId, setActiveId] = useState<PathwayId>("eb1a");
  const [evaluating, setEvaluating] = useState(false);
  const overview = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = VISA_PATHWAYS.find((pathway) => pathway.id === activeId)!;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = VISA_PATHWAYS.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % count; break;
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActiveId(VISA_PATHWAYS[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <section id="visa-pathways" aria-labelledby="visa-pathways-heading" className={styles.section}>
      <div className="mx-auto max-w-[1230px] px-4 sm:px-8 lg:px-6">
        <header className="mb-5 sm:mb-6">
          <span className={styles.eyebrow}>Visa Pathways</span>
          <h2
            id="visa-pathways-heading"
            className="mt-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-bold tracking-[-0.032em] text-balance"
          >
            Three doors. <em className="whitespace-nowrap italic">One strategy</em> tailored to you.
          </h2>
          <p className="mt-1.5 max-w-[520px] text-[13px] leading-relaxed text-[#59514f]">
            Understand the differences between extraordinary-ability,
            employment-based, and national-interest pathways based on your
            background and long-term goals.
          </p>
        </header>

        <div role="tablist" aria-label="Choose a visa pathway" className={styles.tabs}>
          {VISA_PATHWAYS.map((pathway, index) => {
            const selected = pathway.id === activeId;
            const Icon = tabIcons[pathway.id];
            return (
              <button
                key={pathway.id}
                ref={(button) => { tabs.current[index] = button; }}
                type="button"
                id={`pathway-tab-${pathway.id}`}
                role="tab"
                aria-selected={selected}
                aria-controls="pathway-panel"
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => setActiveId(pathway.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className={styles.tabIcon}><Icon aria-hidden strokeWidth={1.7} /></span>
                <span>
                  <strong>{pathway.code}</strong>
                  <span className="sr-only sm:not-sr-only">{pathway.shortTitle}</span>
                </span>
                {selected ? (
                  <span className={styles.check}><Check size={14} strokeWidth={3} aria-hidden /></span>
                ) : (
                  <ChevronRight className={styles.chevron} size={18} aria-hidden />
                )}
              </button>
            );
          })}
        </div>

        <div className={styles.panels}>
          {/* Left Panel: All pathway details, hairline rows, 3-metric box, glass card & CTAs */}
          <div
            id="pathway-panel"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`pathway-tab-${active.id}`}
            className={styles.details}
          >
            <div className={styles.topRow}>
              <div className={styles.topCopy}>
                <span className={styles.badge}>
                  <IdCard size={14} aria-hidden /> {active.badgeLabel}
                </span>
                <h3 className={styles.heading}>
                  {active.subheadline}
                  <span>{active.code}</span>
                </h3>
                <p className={styles.description}>{active.description}</p>
              </div>
              <PathwayGlassCard pathwayId={active.id} />
            </div>

            <dl className={styles.specs}>
              {active.details.map(({ label, value }) => (
                <div key={label} className={styles.specRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <dl className={styles.metrics}>
              {active.metrics.map(({ label, value }) => (
                <div key={label}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.actions} aria-live="polite">
              <button type="button" className={styles.primary} onClick={() => setEvaluating(true)}>
                {active.ctaLabel} <ArrowRight size={15} aria-hidden />
              </button>
              <button type="button" className={styles.read} onClick={() => overview.current?.showModal()}>
                <span><BookOpen size={14} aria-hidden /></span> Read overview
              </button>
            </div>
          </div>

          {/* Right Panel: Live Compare Pathways Matrix + Full-Width Navy Action */}
          <div className={styles.compare}>
            <div className={styles.compareHead}>
              <h3 id="pathway-comparison">
                <Scale size={19} aria-hidden /> Compare Pathways
              </h3>
              <span className={styles.highlighted}>→ {active.code} highlighted</span>
            </div>

            <table aria-labelledby="pathway-comparison">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  {VISA_PATHWAYS.map((pathway) => (
                    <th scope="col" key={pathway.id}>
                      <button
                        type="button"
                        aria-pressed={pathway.id === activeId}
                        onClick={() => setActiveId(pathway.id)}
                      >
                        {pathway.code}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => {
                  const Icon = rowIcons[row.icon];
                  return (
                    <tr key={row.id}>
                      <th scope="row">
                        <span>
                          <Icon size={15} strokeWidth={1.7} aria-hidden />
                          {row.label}
                        </span>
                      </th>
                      {VISA_PATHWAYS.map(({ id }) => (
                        <td key={id} className={id === activeId ? styles.selected : undefined}>
                          {row.id === "timeline" ? row.values[id].replace("–", "\u2060–\u2060") : row.values[id]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <button
              type="button"
              className={styles.compareCta}
              onClick={() => setEvaluating(true)}
            >
              <span>Find your visa pathway</span>
              <ArrowRight size={15} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={overview}
        aria-labelledby="pathway-overview-title"
        className={styles.overview}
        onClick={(event) => {
          if (event.target === event.currentTarget) overview.current?.close();
        }}
      >
        <div className="p-6">
          <button
            type="button"
            aria-label="Close pathway overview"
            onClick={() => overview.current?.close()}
            className="absolute top-4 right-4 grid size-9 cursor-pointer place-items-center rounded-full bg-[#f2f3f8] text-[#030a49]"
          >
            <X size={17} aria-hidden />
          </button>
          <span className={styles.badge}>{active.badgeLabel}</span>
          <h3 id="pathway-overview-title" className="mt-4 text-xl leading-tight font-bold">
            {active.code} · {active.subheadline}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#504b4c]">{active.overviewSummary}</p>
          <dl className="my-4 divide-y divide-[#ece5e0]">
            {active.details.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 text-[13px]">
                <dt className="font-bold text-[#030a49]">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="mb-5 grid grid-cols-3 divide-x divide-[#e4dbd4] rounded-xl bg-[#f8f3ee] py-3 text-center">
            {active.metrics.map(({ label, value }) => (
              <div key={label} className="px-1">
                <dt className="text-sm font-bold">{value}</dt>
                <dd className="text-[11px] text-[#665f5b]">{label}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className={styles.primary} onClick={() => overview.current?.close()}>
            Back to pathways
          </button>
        </div>
      </dialog>

      <ActionModal modal={evaluating ? "evaluation" : null} onClose={() => setEvaluating(false)} />
    </section>
  );
}
