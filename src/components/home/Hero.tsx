"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_DATA } from "@/data/siteData";

export function Hero() {
  return (
    <section className="w-full m-0 p-0 overflow-hidden bg-black">
      {/* 2 columns on Tablet (>=768px) and Desktop, stacked on Mobile (<768px) */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[480px] md:min-h-[600px] lg:min-h-[750px] xl:min-h-[850px]">
        {/* Left Column: Autoplaying Muted Looping Video (Natural portrait proportion on mobile: 640px height) */}
        <div className="relative w-full h-[620px] sm:h-[680px] md:h-full min-h-[480px] bg-neutral-900 overflow-hidden">
          <video
            src={HERO_DATA.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center block"
          />
        </div>

        {/* Right Column: Editorial Hero Image with Centered Overlay Text */}
        <Link
          href={HERO_DATA.link}
          className="relative w-full h-[500px] sm:h-[580px] md:h-full min-h-[480px] block overflow-hidden bg-neutral-950"
        >
          <Image
            src={HERO_DATA.rightImage}
            alt={HERO_DATA.rightImageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-full object-cover object-center block"
          />

          {/* Centered Overlay Headline (Exact Live Site: 11.2px on mobile, 16px on desktop, Cabin font) */}
          <div className="absolute inset-0 flex items-center justify-center p-6 md:p-10 text-center">
            <h2 className="text-[11.2px] md:text-[16px] font-normal text-white font-heading tracking-normal leading-[1.2] mb-3">
              {HERO_DATA.overlayTitle}
            </h2>
          </div>
        </Link>
      </div>
    </section>
  );
}
