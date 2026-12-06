import React, { Suspense } from "react";
import { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import { AllProductsView } from "@/components/collection/AllProductsView";

export const metadata: Metadata = {
  title: "All Products | Love Lasa",
  description: "Explore the curated collection of handcrafted pieces from Love Lasa.",
};

export default function AllProductsPage() {
  const products = getAllProducts();
  return (
    <Suspense fallback={null}>
      <AllProductsView products={products} />
    </Suspense>
  );
}
