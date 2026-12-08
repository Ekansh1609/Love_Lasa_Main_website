"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MEGA_MENU_DATA } from "@/data/siteData";
import { PlaceholderSpecBadge } from "../ui/PlaceholderSpecBadge";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute top-full left-0 w-full bg-[var(--background)] border-b border-[var(--color-border)] shadow-sm z-40 transition-all duration-200"
      onMouseLeave={onClose}
    >
      <div className="w-full px-[var(--fluid-gutter)] py-[1.25rem] flex items-start gap-[2.5rem]">
        {/* Categories Column */}
        <div className="w-[12rem] shrink-0 border-r border-[var(--color-border)] pr-[1.5rem]">
          <p className="text-[0.6875rem] tracking-[0.16em] uppercase text-black font-semibold mb-[0.625rem]">
            Collections
          </p>
          <ul className="space-y-[0.375rem]">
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

        {/* Compact Featured Pieces */}
        <div className="flex-1 max-w-[36rem]">
          <p className="text-[0.6875rem] tracking-[0.16em] uppercase text-black font-semibold mb-[0.625rem]">
            Featured Pieces
          </p>
          <div className="grid grid-cols-3 gap-[1rem]">
            {MEGA_MENU_DATA.featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                href={prod.href}
                onClick={onClose}
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-[#ECE5D8] overflow-hidden mb-[0.45rem]">
                  <Image
                    src={prod.primaryImage}
                    alt={prod.alt}
                    fill
                    sizes="180px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {prod.secondaryHoverImage && (
                    <Image
                      src={prod.secondaryHoverImage}
                      alt={prod.alt}
                      fill
                      sizes="180px"
                      className="object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  )}
                  <PlaceholderSpecBadge
                    src={prod.primaryImage}
                    ratio="3:4"
                    dimensions="1600 × 2000"
                    compact
                  />
                </div>
                <h4 className="text-[0.75rem] font-normal text-black truncate group-hover:underline">
                  {prod.title}
                </h4>
                <p className="text-[0.6875rem] text-[#666] mt-[0.1rem]">{prod.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
