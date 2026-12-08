import React from "react";
import Image from "next/image";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

export function ContactContent() {
  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)]">
      {/* Fluid two-column editorial contact grid */}
      <div className="w-full px-[var(--fluid-gutter)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-[2.25rem] md:gap-y-[3rem] gap-x-[1.5rem] lg:gap-x-[1.875rem] items-start">
          {/* Column 1: Editorial Atelier / Studio */}
          <div className="group w-full">
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#f3f3f3]">
              <Image
                src="/placeholder-landscape.svg"
                alt="Lorem ipsum atelier"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <PlaceholderSpecBadge
                src="/placeholder-landscape.svg"
                ratio="3:2"
                dimensions="1500 × 1000 px"
              />
            </div>
            <div className="mt-[2rem] text-start">
              <p className="text-fluid-base text-[#1c1c1c] font-sans">
                Email :{" "}
                <a
                  href="mailto:lorem@lovelasa.com"
                  className="hover:underline transition-all underline-offset-4"
                >
                  lorem@lovelasa.com
                </a>
                <br />
                Phone no. :{" "}
                <a
                  href="tel:+919876543210"
                  className="hover:underline transition-all underline-offset-4"
                >
                  +91 98765 43210
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Flagship Store / Atelier Location */}
          <div className="group w-full">
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#f3f3f3]">
              <Image
                src="/placeholder-landscape.svg"
                alt="Lorem ipsum store location"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <PlaceholderSpecBadge
                src="/placeholder-landscape.svg"
                ratio="3:2"
                dimensions="1500 × 1000 px"
              />
            </div>
            <div className="mt-[2rem] text-start">
              <p className="text-fluid-sm uppercase tracking-[0.18em] text-[#1c1c1c] font-sans font-medium mb-[1rem] sm:mb-[1.25rem]">
                LOREM IPSUM STORE
              </p>
              <p className="text-fluid-base text-[#1c1c1c] font-sans">
                Lorem ipsum dolor sit amet,
                <br />
                Consectetur adipiscing elit 110024
                <br />
                Phone no. :{" "}
                <a
                  href="tel:+919876543210"
                  className="hover:underline transition-all underline-offset-4"
                >
                  +91 98765 43210
                </a>
                <br />
                Locate us{" "}
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline transition-all underline-offset-4 font-normal"
                >
                  here.
                </a>
                <br />
                TUE - SUN : 11am - 7:30pm
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}