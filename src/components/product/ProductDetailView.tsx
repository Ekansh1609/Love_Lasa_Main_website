"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  ZoomIn,
  X,
  Check,
} from "lucide-react";
import { Product, ProductSize } from "@/types";
import { DEFAULT_GALLERY_IMAGES, DEFAULT_PRODUCT_SIZES } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { CollectionProductCard } from "@/components/collection/CollectionProductCard";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

type AccordionKey = "description" | "shipping" | "size";

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addToCart } = useCart();

  const sizes = product.sizes ?? DEFAULT_PRODUCT_SIZES;
  const gallery = product.images?.length ? product.images : DEFAULT_GALLERY_IMAGES;

  const [selectedSize, setSelectedSize] = useState<ProductSize>(sizes[0] || "XS");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [buyNowNotice, setBuyNowNotice] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<AccordionKey, boolean>>({
    description: false,
    shipping: false,
    size: false,
  });

  // Mobile carousel state
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // Desktop zoom lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % gallery.length : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + gallery.length) % gallery.length : null
        );
      }
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, gallery.length]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setMobileIndex((prev) => (prev + 1) % gallery.length);
      } else {
        setMobileIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="w-full bg-[var(--background)]">
      {/* Main 50/50 Product Split */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-0 items-start">
        {/* Mobile Swipeable Gallery (< 768px) */}
        <div
          className="md:hidden relative w-full aspect-[4/5] overflow-hidden bg-[#f4f4f4]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex w-full h-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
          >
            {gallery.map((src, idx) => (
              <div key={`${src}-${idx}`} className="relative w-full h-full shrink-0">
                <Image
                  src={src}
                  alt={`${product.title} view ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <PlaceholderSpecBadge src={src} ratio="4:5" dimensions="1600 × 2000 px" />
              </div>
            ))}
          </div>

          {/* Mobile Prev/Next Controls */}
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
                }
                aria-label="Previous image"
                className="absolute left-[0.75rem] top-1/2 -translate-y-1/2 w-[2rem] h-[2rem] rounded-full bg-white/80 text-black flex items-center justify-center shadow-xs"
              >
                <ChevronLeft className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setMobileIndex((prev) => (prev + 1) % gallery.length)}
                aria-label="Next image"
                className="absolute right-[0.75rem] top-1/2 -translate-y-1/2 w-[2rem] h-[2rem] rounded-full bg-white/80 text-black flex items-center justify-center shadow-xs"
              >
                <ChevronRight className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
              </button>

              {/* Centered Pill Counter Badge */}
              <div className="absolute bottom-[1rem] left-1/2 -translate-x-1/2 bg-white/90 text-black text-fluid-2xs px-[0.75rem] py-[0.2rem] rounded-full font-sans shadow-xs">
                {mobileIndex + 1} / {gallery.length}
              </div>
            </>
          )}
        </div>

        {/* Desktop Stacked Gallery (>= 768px) */}
        <div className="hidden md:flex flex-col w-full gap-0">
          {gallery.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="group relative w-full aspect-[4/5] overflow-hidden bg-[#f4f4f4]"
            >
              <Image
                src={src}
                alt={`${product.title} view ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="50vw"
                className="object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
              <PlaceholderSpecBadge src={src} ratio="4:5" dimensions="1600 × 2000 px" />
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Zoom image ${idx + 1}`}
                className="absolute bottom-[1.25rem] right-[1.25rem] w-[2.5rem] h-[2.5rem] rounded-full bg-white/90 text-black flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-black hover:text-white cursor-pointer"
              >
                <ZoomIn className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>

        {/* Right Column: Sticky Product Details */}
        <div className="w-full md:sticky md:top-[3.5rem] md:self-start px-[var(--fluid-gutter)] py-[2rem] md:py-[3.5rem]">
          <div className="w-full max-w-[26rem] mx-auto">
            <h1 className="text-fluid-lg font-serif font-normal text-black leading-[1.3]">
              {product.title}
            </h1>

            <p className="text-fluid-sm font-normal text-black font-sans mt-[0.5rem]">
              {product.price}
            </p>

            <p className="text-[0.6875rem] uppercase tracking-[0.06em] text-[#666666] font-sans mt-[0.5rem]">
              Taxes included. Shipping calculated at checkout.
            </p>

            {/* Thin Horizontal Divider */}
            <div className="w-full h-[1px] bg-[#e6e6e6] my-[1.25rem]" />

            {/* Size Selector */}
            <div className="mb-[1.25rem]">
              <p className="text-fluid-xs text-black font-sans mb-[0.625rem]">Size</p>
              <div className="flex flex-wrap gap-[0.5rem]">
                {sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`min-w-[3.25rem] h-[2.5rem] px-[0.875rem] text-fluid-xs border transition-all duration-150 cursor-pointer font-sans ${
                        isSelected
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

            {/* Action Buttons: 2-Column on Desktop, Stacked on Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[0.75rem] mb-[1.5rem]">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full h-[var(--fluid-input-h)] bg-black text-white text-fluid-xs uppercase tracking-[0.08em] font-medium hover:bg-[#222222] transition-colors cursor-pointer font-sans flex items-center justify-center gap-[0.5rem]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-[1rem] h-[1rem]" strokeWidth={1.75} />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setBuyNowNotice((prev) => !prev)}
                className="w-full h-[var(--fluid-input-h)] bg-white text-black border border-black text-fluid-xs uppercase tracking-[0.08em] font-medium hover:bg-black hover:text-white transition-colors cursor-pointer font-sans flex items-center justify-center"
              >
                Buy Now
              </button>
            </div>

            {buyNowNotice && (
              <div className="mb-[1.5rem] p-[0.875rem] bg-[#f8f8f8] border border-[#e6e6e6] text-fluid-xs text-[#333] font-sans animate-in fade-in duration-150">
                <p>
                  Direct checkout is being finalized. Add this piece to your cart or{" "}
                  <Link href="/pages/contact-us" className="underline underline-offset-2 text-black">
                    contact our atelier
                  </Link>{" "}
                  for immediate bespoke assistance.
                </p>
              </div>
            )}

            {/* Collapsible Accordions: DESCRIPTION, SHIPPING, SIZE */}
            <div className="border-t border-[#e6e6e6]">
              {/* 1. DESCRIPTION */}
              <div className="border-b border-[#e6e6e6]">
                <button
                  type="button"
                  onClick={() => toggleAccordion("description")}
                  aria-expanded={openAccordions.description}
                  className="w-full py-[1rem] flex items-center justify-between text-left text-fluid-xs uppercase tracking-[0.06em] text-black font-sans cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <span>Description</span>
                  <ChevronDown
                    className={`w-[1rem] h-[1rem] transition-transform duration-200 ${
                      openAccordions.description ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    openAccordions.description
                      ? "grid-rows-[1fr] opacity-100 pb-[1rem]"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-[0.375rem] text-fluid-xs text-[#444444] font-sans leading-[1.6]">
                      {(product.description ?? []).map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 2. SHIPPING */}
              <div className="border-b border-[#e6e6e6]">
                <button
                  type="button"
                  onClick={() => toggleAccordion("shipping")}
                  aria-expanded={openAccordions.shipping}
                  className="w-full py-[1rem] flex items-center justify-between text-left text-fluid-xs uppercase tracking-[0.06em] text-black font-sans cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <span>Shipping</span>
                  <ChevronDown
                    className={`w-[1rem] h-[1rem] transition-transform duration-200 ${
                      openAccordions.shipping ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    openAccordions.shipping
                      ? "grid-rows-[1fr] opacity-100 pb-[1rem]"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden text-fluid-xs text-[#444444] font-sans leading-[1.6] space-y-[0.5rem]">
                    <p>{product.shippingInfo}</p>
                    <p>
                      For more information, see{" "}
                      <Link href="/pages/shipping" className="underline underline-offset-2 text-black">
                        shipping
                      </Link>{" "}
                      &amp;{" "}
                      <Link
                        href="/pages/returns-exchanges"
                        className="underline underline-offset-2 text-black"
                      >
                        returns
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. SIZE */}
              <div className="border-b border-[#e6e6e6]">
                <button
                  type="button"
                  onClick={() => toggleAccordion("size")}
                  aria-expanded={openAccordions.size}
                  className="w-full py-[1rem] flex items-center justify-between text-left text-fluid-xs uppercase tracking-[0.06em] text-black font-sans cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <span>Size</span>
                  <ChevronDown
                    className={`w-[1rem] h-[1rem] transition-transform duration-200 ${
                      openAccordions.size ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    openAccordions.size
                      ? "grid-rows-[1fr] opacity-100 pb-[1rem]"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden text-fluid-xs text-[#444444] font-sans leading-[1.6] space-y-[0.5rem]">
                    <p>{product.sizeNote}</p>
                    <p>
                      For more information, see{" "}
                      <Link href="/pages/size-guide" className="underline underline-offset-2 text-black">
                        Size Guide
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products ("You may also like") */}
      {relatedProducts.length > 0 && (
        <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)] border-t border-[var(--color-border)]">
          <h2 className="text-fluid-lg font-serif font-normal text-black text-center mb-[2rem] md:mb-[2.5rem]">
            You may also like
          </h2>
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-x-[0.75rem] gap-y-[1.75rem] md:gap-[1rem]">
            {relatedProducts.map((rel) => (
              <CollectionProductCard key={rel.id} product={rel} showQuickAdd={false} />
            ))}
          </div>
        </section>
      )}

      {/* Desktop Image Zoom Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-[1.5rem] animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Product image zoom"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close zoom view"
            className="absolute top-[1.25rem] right-[1.25rem] w-[2.75rem] h-[2.75rem] rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.5} />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
                }}
                aria-label="Previous zoomed image"
                className="absolute left-[1.25rem] top-1/2 -translate-y-1/2 w-[2.75rem] h-[2.75rem] rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % gallery.length);
                }}
                aria-label="Next zoomed image"
                className="absolute right-[1.25rem] top-1/2 -translate-y-1/2 w-[2.75rem] h-[2.75rem] rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.5} />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-[38rem] aspect-[4/5] bg-[#f4f4f4]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[lightboxIndex]}
              alt={`${product.title} zoomed view ${lightboxIndex + 1}`}
              fill
              sizes="90vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      )}
    </div>
  );
}
