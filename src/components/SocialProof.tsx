import React from "react";
import Image from "next/image";

const AVATARS = [
  { src: "/images/avatars/avatar-1.jpg", alt: "Smart Immigrant client smiling in charcoal blazer" },
  { src: "/images/avatars/avatar-2.jpg", alt: "Smart Immigrant client smiling in navy blazer" },
  { src: "/images/avatars/avatar-3.jpg", alt: "Smart Immigrant client smiling in cream blouse" },
  { src: "/images/avatars/avatar-4.jpg", alt: "Smart Immigrant client smiling wearing eyeglasses" },
  { src: "/images/avatars/avatar-5.jpg", alt: "Smart Immigrant client smiling in dark navy blazer" },
];

export default function SocialProof() {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
      {/* Five overlapping realistic professional headshots without white borders */}
      <div
        className="flex shrink-0 items-center -space-x-2.5 sm:-space-x-3"
        aria-label="Global professionals helped by Smart Immigrant"
      >
        {AVATARS.map((avatar, index) => (
          <div
            key={avatar.src}
            className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3)] sm:h-[52px] sm:w-[52px]"
            style={{ zIndex: index + 1 }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              width={104}
              height={104}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ))}
      </div>

      {/* Subtle vertical white divider */}
      <div
        aria-hidden="true"
        className="hidden h-10 w-[1px] shrink-0 bg-white/65 sm:block"
      />

      {/* Social proof copy */}
      <div className="text-left leading-tight text-white [text-shadow:0_1px_12px_rgba(24,8,20,0.48)]">
        <p className="text-[19px] font-bold tracking-[-0.02em] sm:text-[21px]">
          10,000+ professionals
        </p>
        <p className="mt-0.5 text-[13.5px] font-normal text-white/95 sm:text-[14.5px]">
          across 40+ countries · since 2021
        </p>
      </div>
    </div>
  );
}
