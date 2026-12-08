import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative w-full aspect-[3/4] overflow-hidden bg-[#f6f6f6] select-none block">
      <Link href={product.href} className="relative w-full h-full block">
        <Image
          src={product.primaryImage}
          alt={product.alt}
          fill
          sizes="(max-width: 749px) 50vw, (max-width: 989px) 33vw, 25vw"
          className="object-cover object-center w-full h-full block"
        />
        <PlaceholderSpecBadge
          src={product.primaryImage}
          ratio="3:4 (4:5 source)"
          dimensions="1600 × 2000 px"
        />

        {/* Hover Product Metadata Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-[1rem] z-10 flex justify-between items-end gap-[0.5rem] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none">
          <h3 className="m-0 text-[#000000] text-fluid-xs md:text-fluid-sm font-normal flex-1 text-left font-heading [text-shadow:-5px_-5px_10px_#ffffff]">
            {product.title}
          </h3>

          <div className="m-0 text-[#000000] text-fluid-xs md:text-fluid-sm font-normal shrink-0 text-right font-sans [text-shadow:-5px_-5px_10px_#ffffff]">
            {product.price}
          </div>
        </div>
      </Link>
    </div>
  );
}
