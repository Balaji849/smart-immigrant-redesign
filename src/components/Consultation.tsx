import Image from "next/image";
import { ArrowRight, Clock3, MessagesSquare, Plus, Route } from "lucide-react";
import professionals from "@/assets/Explore your immigration options with greater clarity.webp";

const benefits = [
  { Icon: Clock3, title: "30 minutes", detail: "Free initial call" },
  { Icon: MessagesSquare, title: "Honest feedback", detail: "No sales pitch" },
  { Icon: Route, title: "Next steps", detail: "Based on your goals" },
];

export default function Consultation() {
  return (
    <section id="consultation" aria-labelledby="consultation-title" className="bg-[#f8f2ee] pb-16 font-sans text-[#0c0c0d] lg:pb-24">
      <div className="mx-auto max-w-[1230px] px-5 sm:px-8 lg:px-6">
        <div className="grid items-center gap-x-10 gap-y-8 rounded-[26px] border border-[#e6ddd5] bg-white p-5 shadow-[0_20px_50px_-30px_#392a2826] sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
          <div>
            <p className="text-sm font-bold tracking-[.14em] text-[#cf1657] uppercase sm:text-base">Ready when you are</p>
            <h2 id="consultation-title" className="mt-4 max-w-[22ch] text-[clamp(2rem,4vw,3.55rem)] leading-[1.07] font-bold tracking-[-.035em] text-balance">
              Explore your immigration options with <em className="font-black text-[#e31860]">greater clarity.</em>
            </h2>
            <p className="mt-5 max-w-[49ch] text-[15.5px] leading-relaxed font-medium text-[#52545d]">
              Talk through your experience and goals with our team. We’ll help you compare pathways and decide what to work on next.
            </p>
            <a href="https://smartimmigrant.com/consultation" className="group mt-7 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[#030a49] px-3 text-center text-sm font-bold text-white shadow-[0_10px_24px_-12px_#030a4966] hover:bg-[#121c68] motion-safe:transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[.98] sm:w-fit sm:gap-3 sm:px-6 sm:text-[15px]">
              Book a free consultation
              <ArrowRight size={18} aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </a>
          </div>
          <div className="group w-full max-w-[380px] justify-self-center overflow-hidden rounded-[20px] bg-[#f4e8d4] shadow-[0_24px_44px_-24px_#30262055] lg:w-[32vw]">
            <Image src={professionals} alt="Professionals in healthcare, business and photography" className="h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-col justify-between gap-5 border-t border-[#e8e2df] pt-7 lg:col-span-2 lg:flex-row lg:items-start">
            <ul className="grid flex-1 gap-5 sm:grid-cols-3">
              {benefits.map(({ Icon, title, detail }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#fdf0f5] text-[#cf1657]"><Icon size={21} aria-hidden /></span>
                  <div>
                    <p className="font-bold tracking-tight">{title}</p>
                    <p className="text-[13px] font-medium text-[#595963]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <details className="group text-sm lg:w-[230px]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 border-t border-[#e8e2df] font-bold text-[#030a49] hover:text-[#cf1657] lg:justify-end lg:border-0 [&::-webkit-details-marker]:hidden">
                What should I prepare?
                <Plus size={18} aria-hidden className="group-open:rotate-45 motion-safe:transition-transform" />
              </summary>
              <p className="mt-2 leading-relaxed text-[#52545d]">Have your résumé handy. Think of two achievements you’d like to discuss and any questions about your timeline.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
