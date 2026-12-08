import React from "react";

interface PlaceholderSpecBadgeProps {
  /** When provided, badge renders only while using a /placeholder-* asset */
  src?: string;
  ratio: string;
  dimensions: string;
  compact?: boolean;
}

/**
 * Displays the required aspect ratio and recommended pixel dimensions
 * on placeholder image slots so clients know exact asset specs.
 * Automatically hides once a non-placeholder image is supplied.
 */
export function PlaceholderSpecBadge({
  src,
  ratio,
  dimensions,
  compact = false,
}: PlaceholderSpecBadgeProps) {
  if (src && !src.startsWith("/placeholder-")) return null;

  return (
    <div
      className={`pointer-events-none absolute z-10 bg-black/75 text-[#FAF6EE] backdrop-blur-xs font-sans tracking-wide select-none ${
        compact
          ? "top-[0.375rem] left-[0.375rem] px-[0.4rem] py-[0.2rem] text-[0.5625rem] leading-[1.25]"
          : "top-[0.625rem] left-[0.625rem] px-[0.6rem] py-[0.325rem] text-[0.6875rem] leading-[1.3]"
      }`}
    >
      <span className="font-semibold uppercase">{ratio}</span>
      <span className="mx-[0.35rem] opacity-60">•</span>
      <span className="opacity-95">{dimensions}</span>
    </div>
  );
}
