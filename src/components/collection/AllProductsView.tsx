"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Product, ProductSize } from "@/types";
import { DEFAULT_PRODUCT_SIZES } from "@/data/products";
import { CollectionProductCard } from "./CollectionProductCard";

type SortOption =
  | "featured"
  | "title-asc"
  | "title-desc"
  | "price-asc"
  | "price-desc";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "title-asc": "Alphabetically, A-Z",
  "title-desc": "Alphabetically, Z-A",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
};

interface AllProductsViewProps {
  products: Product[];
}

export function AllProductsView({ products }: AllProductsViewProps) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category")?.trim() || "";

  const [selectedSizes, setSelectedSizes] = useState<ProductSize[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const sizeRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sizeRef.current && !sizeRef.current.contains(e.target as Node)) {
        setIsSizeOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSizeOpen(false);
        setIsSortOpen(false);
        setIsMobileFilterOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleSize = (size: ProductSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const filteredAndSorted = useMemo(() => {
    const byCategory = activeCategory
      ? products.filter(
          (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
        )
      : products;

    const filtered =
      selectedSizes.length === 0
        ? byCategory
        : byCategory.filter((p) => {
            const pSizes = p.sizes ?? DEFAULT_PRODUCT_SIZES;
            return selectedSizes.some((s) => pSizes.includes(s));
          });

    const copy = [...filtered];
    switch (sortBy) {
      case "title-asc":
        return copy.sort((a, b) => a.title.localeCompare(b.title));
      case "title-desc":
        return copy.sort((a, b) => b.title.localeCompare(a.title));
      case "price-asc":
        return copy.sort((a, b) => a.priceNumber - b.priceNumber);
      case "price-desc":
        return copy.sort((a, b) => b.priceNumber - a.priceNumber);
      case "featured":
      default:
        return copy;
    }
  }, [products, activeCategory, selectedSizes, sortBy]);

  return (
    <section className="w-full bg-[var(--background)] pt-[1.5rem] md:pt-[2.5rem] pb-[var(--fluid-section-py)]">
      {/* Top 1px Divider */}
      <div className="w-full h-[1px] bg-[#e6e6e6]" />

      {/* Filter, Item Count & Sort Bar */}
      <div className="w-full px-[var(--fluid-gutter)] py-[1rem]">
        {/* Mobile Filter Trigger (< 768px) */}
        <div className="flex md:hidden items-center justify-between gap-[0.5rem]">
          <div className="flex items-center gap-[0.625rem]">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-[0.5rem] text-fluid-xs uppercase tracking-[0.06em] text-black font-sans py-[0.375rem] cursor-pointer"
            >
              <SlidersHorizontal className="w-[0.95rem] h-[0.95rem]" strokeWidth={1.5} />
              <span>
                Filter{selectedSizes.length > 0 ? ` (${selectedSizes.length})` : ""}
              </span>
            </button>
            {activeCategory && (
              <Link
                href="/collections/all-products"
                className="inline-flex items-center gap-[0.3rem] px-[0.55rem] py-[0.15rem] bg-[#EFE9DC] text-black text-fluid-2xs font-sans"
                aria-label={`Clear ${activeCategory} filter`}
              >
                <span>{activeCategory}</span>
                <X className="w-[0.7rem] h-[0.7rem]" strokeWidth={1.5} />
              </Link>
            )}
          </div>
          <span className="text-fluid-2xs text-[#666] font-sans">
            {filteredAndSorted.length} {filteredAndSorted.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Desktop & Tablet Filter/Sort Bar (>= 768px) */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left: Size Filter Popover + Optional Active Category Chip */}
          <div className="flex items-center gap-[1rem]">
            <div ref={sizeRef} className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSizeOpen((prev) => !prev);
                setIsSortOpen(false);
              }}
              aria-expanded={isSizeOpen}
              className="flex items-center gap-[0.375rem] text-fluid-xs text-black font-sans py-[0.375rem] cursor-pointer hover:opacity-70 transition-opacity"
            >
              <span>
                Size{selectedSizes.length > 0 ? ` (${selectedSizes.length})` : ""}
              </span>
              <ChevronDown
                className={`w-[0.875rem] h-[0.875rem] transition-transform duration-200 ${
                  isSizeOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>

            {isSizeOpen && (
              <div className="absolute top-full left-0 mt-[0.5rem] bg-white border border-[#e6e6e6] shadow-xl p-[1rem] min-w-[16rem] z-30 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between mb-[0.75rem]">
                  <span className="text-fluid-2xs uppercase tracking-wider text-[#666] font-sans">
                    Filter by Size
                  </span>
                  {selectedSizes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSizes([])}
                      className="text-fluid-2xs underline text-black cursor-pointer hover:opacity-70"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {DEFAULT_PRODUCT_SIZES.map((size) => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={`px-[0.75rem] py-[0.375rem] text-fluid-2xs border transition-colors cursor-pointer font-sans ${
                          active
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-[#d6d6d6] hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            </div>

            {activeCategory && (
              <Link
                href="/collections/all-products"
                className="inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.2rem] bg-[#EFE9DC] text-black text-fluid-2xs font-sans hover:bg-black hover:text-[#FAF6EE] transition-colors"
                aria-label={`Clear ${activeCategory} filter`}
              >
                <span>{activeCategory}</span>
                <X className="w-[0.75rem] h-[0.75rem]" strokeWidth={1.5} />
              </Link>
            )}
          </div>

          {/* Right: Count + Sort Popover */}
          <div className="flex items-center gap-[1.5rem]">
            <span className="text-fluid-xs text-[#666666] font-sans">
              {filteredAndSorted.length} {filteredAndSorted.length === 1 ? "item" : "items"}
            </span>

            <div ref={sortRef} className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSortOpen((prev) => !prev);
                  setIsSizeOpen(false);
                }}
                aria-expanded={isSortOpen}
                className="flex items-center gap-[0.375rem] text-fluid-xs text-black font-sans py-[0.375rem] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <span>Sort</span>
                <ChevronDown
                  className={`w-[0.875rem] h-[0.875rem] transition-transform duration-200 ${
                    isSortOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              {isSortOpen && (
                <div className="absolute top-full right-0 mt-[0.5rem] bg-white border border-[#e6e6e6] shadow-xl py-[0.5rem] min-w-[13.5rem] z-30 animate-in fade-in zoom-in-95 duration-150">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option);
                        setIsSortOpen(false);
                      }}
                      className={`w-full text-left px-[1rem] py-[0.5rem] text-fluid-xs font-sans transition-colors cursor-pointer ${
                        sortBy === option
                          ? "bg-[#f4f4f4] text-black font-medium"
                          : "text-[#444] hover:bg-[#fafafa] hover:text-black"
                      }`}
                    >
                      {SORT_LABELS[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid: 3 Columns Desktop, 2 Columns Tablet & Mobile */}
      <div className="w-full px-[0.75rem] md:px-0">
        {filteredAndSorted.length === 0 ? (
          <div className="py-[5rem] text-center">
            <p className="text-fluid-sm text-[#666] font-sans mb-[1rem]">
              No products match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedSizes([])}
              className="border border-black px-[1.5rem] py-[0.625rem] text-fluid-xs uppercase tracking-wider text-black hover:bg-black hover:text-white transition-colors cursor-pointer font-sans"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="w-full grid grid-cols-2 lg:grid-cols-3 gap-x-[0.75rem] gap-y-[1.75rem] md:gap-x-[1rem] md:gap-y-[2.5rem]">
            {filteredAndSorted.map((product) => (
              <CollectionProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filter & Sort Drawer */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter and sort products"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-200"
            onClick={() => setIsMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-[85vw] max-w-[22rem] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between px-[1.25rem] py-[1rem] border-b border-[#e6e6e6]">
              <span className="text-fluid-sm uppercase tracking-wider font-medium text-black font-sans">
                Filter &amp; Sort
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="p-[0.375rem] text-black cursor-pointer"
              >
                <X className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.35} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-[1.25rem] space-y-[1.75rem]">
              {/* Size Filter */}
              <div>
                <div className="flex items-center justify-between mb-[0.75rem]">
                  <span className="text-fluid-xs uppercase tracking-wider text-black font-medium font-sans">
                    Size
                  </span>
                  {selectedSizes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSizes([])}
                      className="text-fluid-2xs underline text-[#555] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {DEFAULT_PRODUCT_SIZES.map((size) => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={`px-[0.875rem] py-[0.5rem] text-fluid-xs border transition-colors cursor-pointer font-sans ${
                          active
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-[#d6d6d6]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <p className="text-fluid-xs uppercase tracking-wider text-black font-medium mb-[0.75rem] font-sans">
                  Sort by
                </p>
                <div className="space-y-[0.25rem]">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSortBy(option)}
                      className={`w-full text-left px-[0.75rem] py-[0.5rem] text-fluid-xs font-sans transition-colors cursor-pointer ${
                        sortBy === option
                          ? "bg-black text-white"
                          : "text-[#444] hover:bg-[#f4f4f4]"
                      }`}
                    >
                      {SORT_LABELS[option]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-[1.25rem] border-t border-[#e6e6e6]">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full bg-black text-white py-[0.875rem] text-fluid-xs uppercase tracking-wider font-medium cursor-pointer font-sans"
              >
                View {filteredAndSorted.length} {filteredAndSorted.length === 1 ? "Item" : "Items"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
