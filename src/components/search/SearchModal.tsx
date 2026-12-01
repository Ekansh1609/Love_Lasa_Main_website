"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import {
  FEATURED_PRODUCTS_GRID_1,
  FEATURED_PRODUCTS_GRID_2,
  MEGA_MENU_DATA,
} from "@/data/siteData";
import { Product } from "@/types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_SEARCH_PRODUCTS: Product[] = [
  ...FEATURED_PRODUCTS_GRID_1,
  ...FEATURED_PRODUCTS_GRID_2,
  ...MEGA_MENU_DATA.featuredProducts,
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = query.trim()
    ? ALL_SEARCH_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.category?.toLowerCase().includes(query.toLowerCase())
      )
    : ALL_SEARCH_PRODUCTS.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Centered Modal Container: Exact Live Size 66vw / max-w-[672px] with slide-in animation */}
      <div className="relative w-full sm:w-[66vw] max-w-[672px] bg-white shadow-2xl z-10 overflow-hidden animate-in zoom-in-95 duration-300 ease-out border border-[#e6e6e6]">
        <div className="p-6 md:p-8">
          {/* Search Input Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-black">
            <div className="flex items-center gap-3 flex-1">
              <Search size={22} className="text-black" strokeWidth={1} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, materials..."
                className="w-full text-[16px] md:text-[18px] text-black placeholder:text-[#999] focus:outline-none bg-transparent font-sans"
              />
            </div>
            <button
              onClick={onClose}
              aria-label="Close search"
              className="p-1 text-black hover:opacity-70 transition-opacity ml-4 cursor-pointer"
            >
              <X size={20} strokeWidth={1.2} />
            </button>
          </div>

          {/* Results section */}
          <div className="mt-6 max-h-[55vh] overflow-y-auto">
            <p className="text-[11px] uppercase tracking-brand text-[#777] mb-4 font-sans font-medium">
              {query.trim()
                ? `Results (${filteredProducts.length})`
                : "Featured Selections"}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filteredProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={prod.href}
                  onClick={onClose}
                  className="group block p-2 rounded hover:bg-[#fafafa] transition-colors"
                >
                  <div className="relative aspect-[3/4] bg-[#f2f2f2] overflow-hidden mb-2">
                    <Image
                      src={prod.primaryImage}
                      alt={prod.alt}
                      fill
                      sizes="160px"
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
                    />
                  </div>
                  <h5 className="text-[12px] font-normal text-black truncate group-hover:underline font-heading">
                    {prod.title}
                  </h5>
                  <p className="text-[11px] text-[#666] mt-0.5 font-sans">{prod.price}</p>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-10 text-center text-[#666] text-[13px] font-sans">
                No pieces found matching &quot;{query}&quot;.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
