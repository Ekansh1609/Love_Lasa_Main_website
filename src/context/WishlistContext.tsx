"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { getProductBySlug } from "@/data/products";
import { wishlistToggleSchema } from "@/lib/validations";

interface WishlistContextType {
  wishlistIds: string[];
  wishlistCount: number;
  isLoading: boolean;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }
    const supabase = createClient();
    if (!supabase) {
      return;
    }

    let active = true;

    supabase
      .from("wishlist_items")
      .select("product_id")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data) {
          setWishlistIds(
            data
              .map((row) => row.product_id)
              .filter((id): id is string => typeof id === "string" && Boolean(getProductBySlug(id)))
          );
        }
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const activeIds = useMemo(() => (user ? wishlistIds : []), [user, wishlistIds]);
  const activeLoading = Boolean(user) && isLoading;

  const isWishlisted = useCallback(
    (productId: string) => activeIds.includes(productId),
    [activeIds]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      const parsed = wishlistToggleSchema.safeParse({ productId });
      if (!parsed.success || !getProductBySlug(parsed.data.productId)) {
        return;
      }
      const validId = parsed.data.productId;

      if (!user) {
        const nextUrl = pathname || "/collections/all-products";
        router.push(`/login?next=${encodeURIComponent(nextUrl)}`);
        return;
      }

      const supabase = createClient();
      if (!supabase) return;

      const currentlySaved = wishlistIds.includes(validId);

      // Optimistic update
      setWishlistIds((prev) =>
        currentlySaved ? prev.filter((id) => id !== validId) : [validId, ...prev]
      );

      if (currentlySaved) {
        const { error } = await supabase
          .from("wishlist_items")
          .delete()
          .eq("user_id", user.id)
          .eq("product_id", validId);

        if (error) {
          console.error("Wishlist remove failed:", error.message);
          setWishlistIds((prev) => (prev.includes(validId) ? prev : [validId, ...prev]));
        }
      } else {
        const { error } = await supabase
          .from("wishlist_items")
          .upsert(
            { user_id: user.id, product_id: validId },
            { onConflict: "user_id,product_id", ignoreDuplicates: true }
          );

        if (error) {
          console.error("Wishlist save failed:", error.message);
          setWishlistIds((prev) => prev.filter((id) => id !== validId));
        }
      }
    },
    [user, wishlistIds, router, pathname]
  );

  const removeFromWishlist = useCallback(
    async (productId: string) => {
      if (!user) return;
      const supabase = createClient();
      if (!supabase) return;

      const previous = wishlistIds;
      setWishlistIds((prev) => prev.filter((id) => id !== productId));

      const { error } = await supabase
        .from("wishlist_items")
        .delete()
        .eq("user_id", user.id)
        .eq("product_id", productId);

      if (error) {
        setWishlistIds(previous);
      }
    },
    [user, wishlistIds]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds: activeIds,
        wishlistCount: activeIds.length,
        isLoading: activeLoading,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
