"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative w-full aspect-[3/4] overflow-hidden bg-[#f6f6f6] select-none block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={product.href} className="relative w-full h-full block">
        {/* Primary Image (Live site stays static on hover, no image swap or zoom) */}
        <Image
          src={product.primaryImage}
          alt={product.alt}
          fill
          sizes="(max-width: 749px) 50vw, (max-width: 989px) 33vw, 25vw"
          className="object-cover object-center w-full h-full block"
        />

        {/* Hover Overlay: Exact Live Site CSS — Titles & Prices Directly Over the Dress */}
        <div
          className="absolute inset-x-0 bottom-0 p-4 z-10 flex justify-between items-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        >
          {/* Title: Cabin, sans-serif, 12px, text-shadow */}
          <h3
            className="m-0 text-[#000000] text-[12px] font-normal leading-[1.2] flex-1 text-left font-heading [text-shadow:-5px_-5px_10px_#ffffff]"
          >
            {product.title}
          </h3>

          {/* Price: Red Hat Text, 12px, text-shadow */}
          <div
            className="m-0 text-[#000000] text-[12px] font-normal leading-[1.2] shrink-0 text-right font-sans [text-shadow:-5px_-5px_10px_#ffffff]"
          >
            {product.price}
          </div>
        </div>
      </Link>
    </div>
  );
}
