"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_DATA } from "@/data/siteData";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

export function Hero() {
  return (
    <section className="w-full m-0 p-0 overflow-hidden bg-[var(--background)]">
      {/* Two-column editorial split on tablet/desktop, stacked on mobile */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Left Column */}
        <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#f4f4f4] block">
          <Image
            src={HERO_DATA.leftImage}
            alt={HERO_DATA.leftImageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-full object-cover object-center block"
          />
          <PlaceholderSpecBadge src={HERO_DATA.leftImage} ratio="9:16" dimensions="1080 × 1920 px" />
        </div>

        {/* Right Column with Centered Overlay Headline */}
        <Link
          href={HERO_DATA.link}
          className="relative w-full aspect-[9/16] overflow-hidden bg-[#f4f4f4] block"
        >
          <Image
            src={HERO_DATA.rightImage}
            alt={HERO_DATA.rightImageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-full object-cover object-center block"
          />
          <PlaceholderSpecBadge src={HERO_DATA.rightImage} ratio="9:16" dimensions="1080 × 1920 px" />

          {/* Centered Overlay Headline */}
          <div className="absolute inset-0 flex items-center justify-center p-[1.5rem] md:p-[2.5rem] text-center pointer-events-none">
            <h2 className="text-fluid-lg md:text-fluid-xl font-normal text-white font-heading tracking-wide mb-[0.75rem] [text-shadow:0_2px_12px_rgba(0,0,0,0.7)]">
              {HERO_DATA.overlayTitle}
            </h2>
          </div>
        </Link>
      </div>
    </section>
  );
}
