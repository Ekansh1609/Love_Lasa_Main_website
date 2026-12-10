"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Plus } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";
import { WishlistButton } from "@/components/wishlist/WishlistButton";

interface CollectionProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export function CollectionProductCard({
  product,
  showQuickAdd = true,
}: CollectionProductCardProps) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[2] || "M");
  };

  return (
    <article className="group w-full flex flex-col">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#f4f4f4]">
        <Link href={product.href} className="relative w-full h-full block">
          <Image
            src={product.primaryImage}
            alt={product.alt}
            fill
            sizes="(max-width: 767px) 50vw, 33vw"
            className="object-cover object-center w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {product.secondaryHoverImage && (
            <Image
              src={product.secondaryHoverImage}
              alt={product.alt}
              fill
              sizes="(max-width: 767px) 50vw, 33vw"
              className="object-cover object-center w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
            />
          )}
        </Link>

        <PlaceholderSpecBadge src={product.primaryImage} ratio="4:5" dimensions="1600 × 2000 px" />

        {/* Wishlist Heart Toggle (top-right) */}
        <WishlistButton
          productId={product.id}
          productTitle={product.title}
          className="absolute top-[0.625rem] right-[0.625rem]"
        />

        {/* Quick-Add Bag Button (Desktop hover) */}
        {showQuickAdd && (
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.title} to cart`}
            className="hidden md:flex absolute bottom-[0.875rem] right-[0.875rem] w-[2.5rem] h-[2.5rem] rounded-full bg-white text-black shadow-md items-center justify-center opacity-0 translate-y-[0.25rem] group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 hover:bg-black hover:text-white transition-all duration-200 cursor-pointer z-10"
          >
            <div className="relative flex items-center justify-center">
              <ShoppingBag className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
              <Plus
                className="w-[0.55rem] h-[0.55rem] absolute -top-[0.15rem] -right-[0.25rem]"
                strokeWidth={2.5}
              />
            </div>
          </button>
        )}
      </div>

      {/* Product Info Below Image */}
      <div className="pt-[0.75rem] px-[0.25rem] text-left">
        <Link href={product.href} className="block group-hover:opacity-75 transition-opacity">
          <h3 className="text-fluid-xs font-normal text-black font-sans leading-[1.35] truncate">
            {product.title}
          </h3>
        </Link>
        <p className="text-fluid-2xs font-normal text-[#555555] font-sans mt-[0.2rem]">
          {product.price}
        </p>
      </div>
    </article>
  );
}
