"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MEGA_MENU_DATA } from "@/data/siteData";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute top-full left-0 w-full bg-white border-b border-[#e6e6e6] shadow-sm z-40 transition-all duration-300"
      onMouseLeave={onClose}
    >
      <div className="w-full px-[var(--fluid-gutter)] py-[2rem] grid grid-cols-12 gap-[2rem]">
        {/* Categories Column */}
        <div className="col-span-3 border-r border-[#f0f0f0] pr-[1.5rem]">
          <p className="text-fluid-2xs tracking-brand uppercase text-black font-semibold mb-[1rem]">
            Collections
          </p>
          <ul className="space-y-[0.625rem]">
            {MEGA_MENU_DATA.categories.map((cat) => (
              <li key={cat.label}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="text-fluid-xs text-[#444] hover:text-black hover:translate-x-1 inline-block transition-transform duration-150"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured Products Columns */}
        <div className="col-span-9 pl-[1rem]">
          <p className="text-fluid-2xs tracking-brand uppercase text-black font-semibold mb-[1rem]">
            Featured Pieces
          </p>
          <div className="grid grid-cols-3 gap-[1.5rem]">
            {MEGA_MENU_DATA.featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                href={prod.href}
                onClick={onClose}
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-[#f7f7f7] overflow-hidden mb-[0.75rem]">
                  <Image
                    src={prod.primaryImage}
                    alt={prod.alt}
                    fill
                    sizes="(max-width: 1200px) 25vw, 30vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {prod.secondaryHoverImage && (
                    <Image
                      src={prod.secondaryHoverImage}
                      alt={prod.alt}
                      fill
                      sizes="(max-width: 1200px) 25vw, 30vw"
                      className="object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  )}
                </div>
                <h4 className="text-fluid-xs font-normal text-black truncate group-hover:underline">
                  {prod.title}
                </h4>
                <p className="text-fluid-2xs text-[#666] mt-[0.125rem]">{prod.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
