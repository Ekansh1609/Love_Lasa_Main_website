"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Product, ProductSize } from "@/types";
import { DEFAULT_PRODUCT_SIZES } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

interface WishlistViewProps {
  initialProducts: Product[];
}

export function WishlistView({ initialProducts }: WishlistViewProps) {
  const { wishlistIds, removeFromWishlist, isLoading } = useWishlist();
  const { addToCart } = useCart();

  // Keep local list synchronized with context deletions once hydrated
  const visibleProducts = isLoading
    ? initialProducts
    : initialProducts.filter((p) => wishlistIds.includes(p.id));

  const [selectedSizes, setSelectedSizes] = useState<Record<string, ProductSize>>({});

  const getSizeFor = (product: Product): ProductSize => {
    if (selectedSizes[product.id]) return selectedSizes[product.id];
    const sizes = product.sizes ?? DEFAULT_PRODUCT_SIZES;
    return sizes.includes("M") ? "M" : sizes[0] || "M";
  };

  const handleMoveToCart = async (product: Product) => {
    const chosenSize = getSizeFor(product);
    addToCart(product, chosenSize);
    await removeFromWishlist(product.id);
  };

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[68rem] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[0.75rem] pb-[1.5rem] border-b border-[var(--color-border)] mb-[2rem]">
          <div>
            <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] font-sans mb-[0.375rem]">
              Saved Pieces
            </p>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-tight">
              Your Wishlist
            </h1>
          </div>
          <span className="text-fluid-xs text-[#666666] font-sans">
            {visibleProducts.length} {visibleProducts.length === 1 ? "item" : "items"}
          </span>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="py-[4.5rem] text-center border border-[var(--color-border)] bg-[#f5efe4]/40 px-[1.5rem]">
            <Heart className="w-[2.5rem] h-[2.5rem] text-[#999] mx-auto mb-[1rem]" strokeWidth={1.1} />
            <h2 className="text-fluid-lg font-serif font-normal text-black mb-[0.5rem]">
              Your wishlist is empty
            </h2>
            <p className="text-fluid-sm text-[#666666] max-w-[26rem] mx-auto mb-[1.5rem] font-sans">
              Save your favourite Love Lasa silhouettes as you browse so you can revisit them anytime.
            </p>
            <Link
              href="/collections/all-products"
              className="inline-flex items-center justify-center bg-black text-[#FAF6EE] px-[1.75rem] py-[0.8rem] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222] transition-colors font-sans"
            >
              Explore All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[1.25rem] gap-y-[2.25rem]">
            {visibleProducts.map((product) => {
              const sizes = product.sizes ?? DEFAULT_PRODUCT_SIZES;
              const currentSize = getSizeFor(product);

              return (
                <article
                  key={product.id}
                  className="flex flex-col border border-[var(--color-border)] bg-[#f5efe4]/35"
                >
                  <Link
                    href={product.href}
                    className="relative w-full aspect-[4/5] bg-[#f4f4f4] overflow-hidden block"
                  >
                    <Image
                      src={product.primaryImage}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                    <PlaceholderSpecBadge
                      src={product.primaryImage}
                      ratio="4:5"
                      dimensions="1600 × 2000 px"
                    />
                  </Link>

                  <div className="p-[1rem] flex-1 flex flex-col justify-between gap-[0.875rem]">
                    <div>
                      <div className="flex items-start justify-between gap-[0.5rem]">
                        <Link
                          href={product.href}
                          className="text-fluid-sm font-normal text-black hover:underline font-sans leading-[1.35]"
                        >
                          {product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => void removeFromWishlist(product.id)}
                          aria-label={`Remove ${product.title} from wishlist`}
                          className="text-[#888] hover:text-black transition-colors p-[0.2rem] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-[1rem] h-[1rem]" strokeWidth={1.25} />
                        </button>
                      </div>
                      <p className="text-fluid-xs text-[#555555] font-sans mt-[0.25rem]">
                        {product.price}
                      </p>
                    </div>

                    <div className="space-y-[0.625rem]">
                      <div className="flex items-center justify-between gap-[0.5rem]">
                        <label
                          htmlFor={`wishlist-size-${product.id}`}
                          className="text-fluid-2xs uppercase tracking-wider text-[#555] font-sans"
                        >
                          Size
                        </label>
                        <select
                          id={`wishlist-size-${product.id}`}
                          value={currentSize}
                          onChange={(e) =>
                            setSelectedSizes((prev) => ({
                              ...prev,
                              [product.id]: e.target.value as ProductSize,
                            }))
                          }
                          className="border border-black/30 bg-[var(--background)] px-[0.5rem] py-[0.25rem] text-fluid-2xs text-black font-sans cursor-pointer focus:outline-none focus:border-black"
                        >
                          {sizes.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleMoveToCart(product)}
                        className="w-full h-[2.5rem] bg-black text-[#FAF6EE] text-fluid-2xs uppercase tracking-[0.14em] font-medium hover:bg-[#222222] transition-colors cursor-pointer font-sans flex items-center justify-center gap-[0.45rem]"
                      >
                        <ShoppingBag className="w-[0.9rem] h-[0.9rem]" strokeWidth={1.5} />
                        <span>Move to Cart</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
