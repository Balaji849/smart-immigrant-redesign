"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FounderStory() {
  const prefersReduced = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: "some" as const },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section
      id="about"
      aria-labelledby="founder-story-heading"
      className="relative flex w-full flex-col justify-center overflow-x-clip bg-[#f7efea] py-14 sm:py-16 lg:min-h-[100svh] lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8 lg:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#e6ddd5] bg-white shadow-[0_20px_50px_-28px_rgba(32,20,16,0.18)] lg:grid-cols-12">
          {/* Left Column: Grounded Saiman Shetty transparent cutout portrait */}
          <div className="relative flex items-end justify-center overflow-hidden bg-[#f5f1ec] px-6 pt-8 sm:pt-10 lg:col-span-5 lg:px-4 lg:pt-10">
            <motion.div
              className="relative h-[380px] w-full max-w-[360px] sm:h-[440px] sm:max-w-[400px] lg:h-[520px] lg:max-w-[430px]"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 28, scale: 1.04 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              <Image
                src="/images/founder/saiman-shetty.webp"
                alt="Saiman Shetty, Founder of Smart Immigrant, holding a U.S. flag and citizenship certificate folder"
                fill
                sizes="(max-width: 1024px) 100vw, 430px"
                className="object-contain object-bottom"
              />
            </motion.div>
          </div>

          {/* Right Column: White upper-left + sweeping diagonal warm sand panel */}
          <div className="relative flex flex-col justify-center overflow-hidden bg-white px-7 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:px-14 lg:py-14">
            {/* Signature diagonal warm sand backdrop accent */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className="pointer-events-none absolute inset-0 bg-[#ddd3c2]"
              style={{
                clipPath: "polygon(34% 0, 100% 0, 100% 100%, 0 100%, 0 70%)",
              }}
            />

            <div className="relative z-10 max-w-[500px]">
              {/* Founder name label with animated underline bar */}
              <motion.div {...reveal(0.08)}>
                <p className="text-[13px] font-bold tracking-[-0.01em] text-[#141418]">
                  Saiman Shetty
                </p>
                <motion.span
                  aria-hidden="true"
                  className="mt-2 block h-[1.5px] w-16 origin-left bg-[#141418]"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
                />
              </motion.div>

              {/* Headline */}
              <motion.h2
                id="founder-story-heading"
                {...reveal(0.16)}
                className="mt-5 font-sans text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#0e0e12]"
              >
                <span className="block">The story behind</span>
                <span className="block font-black italic text-[#b94d38] tracking-[-0.028em]">
                  Smart Immigrant
                </span>
              </motion.h2>

              {/* Credentials subtitle */}
              <motion.p
                {...reveal(0.24)}
                className="mt-2.5 text-[13px] font-medium italic text-[#5c554c]"
              >
                Founder · EB-1A · ex Tesla, Lyft
              </motion.p>

              {/* Editorial founder bio paragraphs */}
              <motion.p
                {...reveal(0.32)}
                className="mt-5 text-[14.5px] font-normal leading-[1.68] text-[#2c2824] sm:text-[15px]"
              >
                Saiman Shetty, an esteemed alumnus of Tesla and Lyft and a
                firsthand EB-1A Green Card recipient, is the visionary founder of
                Smart Immigrant. Leveraging his personal mastery of the intricate
                US immigration ecosystem, Saiman spearheaded a mission to
                strategically empower high-impact global talent in successfully
                navigating the EB-1A, O-1A, and NIW achievement-based pathways.
              </motion.p>

              <motion.p
                {...reveal(0.4)}
                className="mt-4 text-[14.5px] font-normal leading-[1.68] text-[#2c2824] sm:text-[15px]"
              >
                He currently dedicates his expertise to mentoring both
                high-potential students and seasoned professionals, instituting
                structured profile-building strategies and providing
                comprehensive educational assets essential for complex global
                mobility objectives. Established in 2021 as Smart Green Card,
                the platform has since evolved into Smart Immigrant,
                strategically expanding its global footprint to facilitate
                career mobility and long-term residency through an unwavering
                focus on merit-based achievement and meticulously structured
                planning.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
