"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

interface WishlistButtonProps {
  productId: string;
  productTitle: string;
  variant?: "icon" | "button";
  className?: string;
}

export function WishlistButton({
  productId,
  productTitle,
  variant = "icon",
  className = "",
}: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    void toggleWishlist(productId);
  };

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        className={`w-full h-[var(--fluid-input-h)] border border-[var(--color-border)] hover:border-black bg-transparent text-black text-fluid-xs uppercase tracking-[0.08em] font-normal transition-colors cursor-pointer font-sans flex items-center justify-center gap-[0.5rem] ${className}`}
      >
        <Heart
          className={`w-[1rem] h-[1rem] transition-colors ${
            saved ? "fill-[#7A1C24] text-[#7A1C24]" : "text-black"
          }`}
          strokeWidth={1.5}
        />
        <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productTitle} from wishlist` : `Save ${productTitle} to wishlist`}
      className={`w-[2.25rem] h-[2.25rem] rounded-full bg-white/90 text-black shadow-sm flex items-center justify-center hover:bg-white transition-all duration-200 cursor-pointer z-10 ${className}`}
    >
      <Heart
        className={`w-[1rem] h-[1rem] transition-colors ${
          saved ? "fill-[#7A1C24] text-[#7A1C24]" : "text-black"
        }`}
        strokeWidth={1.5}
      />
    </button>
  );
}
