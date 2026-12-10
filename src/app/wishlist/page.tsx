import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getProductBySlug } from "@/data/products";
import type { Product } from "@/types";
import { WishlistView } from "@/components/wishlist/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist | Love Lasa",
  description: "Your saved Love Lasa silhouettes.",
};

export default async function WishlistPage() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/wishlist");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/wishlist");
  }

  const { data: rows } = await supabase
    .from("wishlist_items")
    .select("product_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const initialProducts: Product[] = (rows ?? [])
    .map((row) => getProductBySlug(row.product_id))
    .filter((p): p is Product => Boolean(p));

  return <WishlistView initialProducts={initialProducts} />;
}
