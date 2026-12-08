"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/products";
import { PlaceholderSpecBadge } from "../ui/PlaceholderSpecBadge";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_SEARCH_PRODUCTS = ALL_PRODUCTS;

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim().toLowerCase();
  const filteredProducts = trimmedQuery
    ? ALL_SEARCH_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmedQuery) ||
          p.category?.toLowerCase().includes(trimmedQuery)
      )
    : ALL_SEARCH_PRODUCTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[1rem]"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Centered Modal Container */}
      <div className="relative w-full sm:w-[66vw] max-w-[44rem] bg-[var(--background)] shadow-2xl z-10 overflow-hidden animate-in zoom-in-95 duration-300 ease-out border border-[var(--color-border)]">
        <div className="p-[1.5rem] md:p-[2rem]">
          {/* Search Input Bar */}
          <div className="flex items-center justify-between pb-[1rem] border-b border-black">
            <div className="flex items-center gap-[0.75rem] flex-1">
              <Search className="w-[1.375rem] h-[1.375rem] text-black shrink-0" strokeWidth={1} />
              <input
                ref={inputRef}
                type="text"
                maxLength={120}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, materials..."
                aria-label="Search products"
                className="w-full text-fluid-md text-black placeholder:text-[#999] focus:outline-none bg-transparent font-sans"
              />
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close search"
              className="p-[0.25rem] text-black hover:opacity-70 transition-opacity ml-[1rem] cursor-pointer"
            >
              <X className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.2} />
            </button>
          </div>

          {/* Results section */}
          <div className="mt-[1.5rem] max-h-[55vh] overflow-y-auto">
            <p className="text-fluid-2xs uppercase tracking-brand text-[#777] mb-[1rem] font-sans font-medium">
              {trimmedQuery
                ? `Results (${filteredProducts.length})`
                : "Featured Selections"}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-[1rem]">
              {filteredProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={prod.href}
                  onClick={handleClose}
                  className="group block p-[0.5rem] rounded hover:bg-[#fafafa] transition-colors"
                >
                  <div className="relative aspect-[3/4] bg-[#f2f2f2] overflow-hidden mb-[0.5rem]">
                    <Image
                      src={prod.primaryImage}
                      alt={prod.alt}
                      fill
                      sizes="180px"
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
                    />
                    <PlaceholderSpecBadge
                      src={prod.primaryImage}
                      ratio="3:4"
                      dimensions="1600 × 2000"
                      compact
                    />
                  </div>
                  <h5 className="text-fluid-xs font-normal text-black truncate group-hover:underline font-heading">
                    {prod.title}
                  </h5>
                  <p className="text-fluid-2xs text-[#666] mt-[0.125rem] font-sans">{prod.price}</p>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-[2.5rem] text-center text-[#666] text-fluid-sm font-sans">
                No pieces found matching &quot;{query.trim()}&quot;.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
