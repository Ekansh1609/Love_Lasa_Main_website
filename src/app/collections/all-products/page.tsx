import { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import { AllProductsView } from "@/components/collection/AllProductsView";

export const metadata: Metadata = {
  title: "All Products | LOVE LASA",
  description: "Explore the curated collection of handcrafted pieces from LOVE LASA.",
};

export default function AllProductsPage() {
  const products = getAllProducts();
  return <AllProductsView products={products} />;
}
