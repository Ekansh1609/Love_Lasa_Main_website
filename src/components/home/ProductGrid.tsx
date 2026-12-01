import React from "react";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="w-full py-[0.25rem] px-0 m-0">
      <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[0.25rem]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
