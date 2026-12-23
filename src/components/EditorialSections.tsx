import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import webinars from "@/assets/editorial/webinars.webp";
import guides from "@/assets/editorial/guides.webp";
import newsletter from "@/assets/editorial/newsletter.webp";
import community from "@/assets/editorial/community.webp";
import PressArchive from "./PressArchive";

const resources = [
  { name: "Webinars", image: webinars, href: "https://smartimmigrant.com/resources#webinars" },
  { name: "Guides", image: guides, href: "https://smartimmigrant.com/resources#guides" },
  { name: "Newsletter", image: newsletter, href: "https://smartimmigrant.com/resources#newsletter" },
  { name: "Community", image: community, href: "https://chat.whatsapp.com/FzA7UzViuGtCbYZecPCWzs" },
];

const section = "flex flex-col justify-center py-14 font-sans text-[#0c0c0d] sm:py-16 lg:min-h-svh";
const wrap = "mx-auto w-full max-w-[1230px] px-5 sm:px-8 lg:px-6";

function SectionHeader({ id, label, title, emphasis, description }: {
  id: string;
  label: string;
  title: string;
  emphasis: string;
  description: string;
}) {
  return (
    <header className="mx-auto mb-8 max-w-[980px] text-center sm:mb-10">
      <span className="text-base font-bold tracking-[0.14em] text-[#cf1657] uppercase sm:text-2xl">{label}</span>
      <h2 id={id} className="mt-3 text-[clamp(2rem,3.9vw,3.3rem)] leading-[1.08] font-bold tracking-[-0.032em] text-balance">
        {title} <em className="font-black tracking-[-0.028em] text-[#e31860]">{emphasis}</em>
      </h2>
      <p className="mx-auto mt-3 max-w-[580px] text-[15px] leading-[1.55] font-medium text-pretty text-[#52545d] sm:text-[15.5px]">
        {description}
      </p>
    </header>
  );
}

export function MediaPress() {
  return (
    <section className={`${section} bg-white`} id="press" aria-labelledby="press-title">
      <div className={wrap}>
        <SectionHeader
          id="press-title"
          label="Media & Press"
          title="Smart Immigrant"
          emphasis="in the news."
          description="Browse coverage of U.S. immigration, the technology behind Smart Immigrant, and founder Saiman Shetty’s journey."
        />
        <PressArchive />
      </div>
    </section>
  );
}

export function FreeResources() {
  return (
    <section className={`${section} bg-[#f8f2ee]`} id="resources" aria-labelledby="resources-title">
      <div className={wrap}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Eyebrow, 3-line headline, description, navy CTA */}
          <header className="lg:col-span-5">
            <span className="block text-[15px] font-bold uppercase tracking-[0.14em] text-[#cf1657] sm:text-[17px]">
              Free Resources
            </span>
            <h2
              id="resources-title"
              className="mt-4 text-[clamp(2.5rem,4.7vw,4rem)] leading-[1.03] font-bold tracking-[-0.035em] text-[#0c0c0d]"
            >
              <span className="block">Immigration</span>
              <span className="block">knowledge,</span>
              <em className="block font-black italic tracking-[-0.03em] text-[#e31860]">
                on the house.
              </em>
            </h2>
            <p className="mt-5 max-w-[400px] text-[15px] leading-[1.55] font-medium text-pretty text-[#4a484c] sm:text-[15.5px]">
              Watch a webinar, read a guide, or ask someone who’s been through the process. Get immigration updates in your inbox, too.
            </p>
            <a
              className="group mt-7 inline-flex h-[48px] w-fit items-center justify-center gap-2.5 rounded-full bg-[#030a49] px-7 text-[15px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(3,10,73,0.45)] hover:bg-[#101965] motion-safe:transition-all motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[.98]"
              href="https://smartimmigrant.com/onboarding/lead"
            >
              <span>Start for free</span>
              <ArrowRight
                size={17}
                strokeWidth={2.2}
                aria-hidden
                className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
              />
            </a>
          </header>

          {/* Right column: 2x2 raw full-bleed photo grid (no gradient overlays on images) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
            {resources.map(({ name, href, image }) => (
              <a
                href={href}
                key={name}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-[#ebe6e2] shadow-[0_10px_28px_-18px_rgba(20,10,20,0.22)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[.99]"
              >
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4 pt-3 sm:px-5 sm:pb-4.5">
                  <h3 className="text-[20px] leading-none font-bold tracking-[-0.02em] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.65),0_2px_14px_rgba(0,0,0,0.45)] sm:text-[22px]">
                    {name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#0c0c0d] shadow-[0_4px_12px_rgba(0,0,0,0.18)] sm:size-10"
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2.2}
                      className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-[1.5px] motion-safe:group-hover:-translate-y-[1.5px]"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
