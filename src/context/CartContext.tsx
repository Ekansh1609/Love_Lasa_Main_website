"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { Product, CartItem, ProductSize } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { getProductBySlug } from "@/data/products";
import { cartItemMutationSchema } from "@/lib/validations";

const GUEST_CART_STORAGE_KEY = "lovelasa_guest_cart_v1";
const VALID_SIZES: readonly ProductSize[] = ["XS", "S", "M", "L", "XL"];

interface StoredGuestItem {
  productId: string;
  selectedSize: ProductSize;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, selectedSize?: string) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function normalizeSize(raw?: string): ProductSize {
  const upper = raw?.trim().toUpperCase() as ProductSize | undefined;
  return upper && VALID_SIZES.includes(upper) ? upper : "M";
}

function toCartItem(productId: string, selectedSize: ProductSize, quantity: number): CartItem | null {
  const product = getProductBySlug(productId);
  if (!product) return null;
  const safeQty = Math.max(1, Math.min(99, Math.trunc(quantity)));
  return {
    id: `${product.id}-${selectedSize}`,
    product,
    quantity: safeQty,
    selectedSize,
  };
}

function readGuestCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GUEST_CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const entry of parsed) {
      const checked = cartItemMutationSchema.safeParse({
        productId: entry?.productId,
        selectedSize: normalizeSize(entry?.selectedSize),
        quantity: entry?.quantity,
      });
      if (!checked.success) continue;
      const item = toCartItem(
        checked.data.productId,
        checked.data.selectedSize,
        checked.data.quantity
      );
      if (item) hydrated.push(item);
    }
    return hydrated;
  } catch {
    return [];
  }
}

function writeGuestCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const minimal: StoredGuestItem[] = items.map((item) => ({
      productId: item.product.id,
      selectedSize: normalizeSize(item.selectedSize),
      quantity: item.quantity,
    }));
    localStorage.setItem(GUEST_CART_STORAGE_KEY, JSON.stringify(minimal));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function clearGuestCartStorage() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(GUEST_CART_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sync cart with Supabase when logged in (and merge any guest items on login)
  useEffect(() => {
    if (isAuthLoading) return;

    const supabase = createClient();
    if (!user || !supabase) {
      // Logged out: ensure cart reflects guest storage asynchronously
      Promise.resolve().then(() => {
        setItems(readGuestCart());
        setIsLoading(false);
      });
      return;
    }

    let active = true;

    async function syncUserCart() {
      if (!supabase || !user) return;
      setIsLoading(true);

      const guestItems = readGuestCart();

      const { data: dbRows, error: fetchError } = await supabase
        .from("cart_items")
        .select("product_id, selected_size, quantity")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });

      if (!active) return;
      if (fetchError) {
        console.error("Failed to load cart:", fetchError.message);
        setIsLoading(false);
        return;
      }

      const mergedMap = new Map<string, CartItem>();

      for (const row of dbRows ?? []) {
        const size = normalizeSize(row.selected_size);
        const item = toCartItem(row.product_id, size, row.quantity);
        if (item) mergedMap.set(item.id, item);
      }

      if (guestItems.length > 0) {
        const upserts: {
          user_id: string;
          product_id: string;
          selected_size: string;
          quantity: number;
        }[] = [];

        for (const guest of guestItems) {
          const size = normalizeSize(guest.selectedSize);
          const existing = mergedMap.get(guest.id);
          const nextQty = Math.min(99, (existing?.quantity ?? 0) + guest.quantity);
          const mergedItem = toCartItem(guest.product.id, size, nextQty);
          if (mergedItem) {
            mergedMap.set(mergedItem.id, mergedItem);
            upserts.push({
              user_id: user.id,
              product_id: guest.product.id,
              selected_size: size,
              quantity: nextQty,
            });
          }
        }

        if (upserts.length > 0) {
          const { error: mergeError } = await supabase
            .from("cart_items")
            .upsert(upserts, { onConflict: "user_id,product_id,selected_size" });
          if (mergeError) {
            console.error("Failed to merge guest cart:", mergeError.message);
          } else {
            clearGuestCartStorage();
          }
        }
      }

      if (active) {
        setItems(Array.from(mergedMap.values()));
        setIsLoading(false);
      }
    }

    void syncUserCart();

    return () => {
      active = false;
    };
  }, [user, isAuthLoading]);

  // Prevent background scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addToCart = useCallback(
    (product: Product, selectedSizeInput: string = "M") => {
      const safeSize = normalizeSize(selectedSizeInput);
      const itemKey = `${product.id}-${safeSize}`;

      let nextQuantity = 1;
      setItems((prevItems) => {
        const existing = prevItems.find((item) => item.id === itemKey);
        const updated = existing
          ? prevItems.map((item) => {
              if (item.id === itemKey) {
                nextQuantity = Math.min(item.quantity + 1, 99);
                return { ...item, quantity: nextQuantity };
              }
              return item;
            })
          : [...prevItems, { id: itemKey, product, quantity: 1, selectedSize: safeSize }];

        if (!user) {
          writeGuestCart(updated);
        }
        return updated;
      });
      setIsCartOpen(true);

      const supabase = createClient();
      if (user && supabase) {
        supabase
          .from("cart_items")
          .upsert(
            {
              user_id: user.id,
              product_id: product.id,
              selected_size: safeSize,
              quantity: nextQuantity,
            },
            { onConflict: "user_id,product_id,selected_size" }
          )
          .then(({ error }) => {
            if (error) console.error("Cart add sync failed:", error.message);
          });
      }
    },
    [user]
  );

  const removeFromCart = useCallback(
    (id: string) => {
      const target = items.find((item) => item.id === id);
      setItems((prev) => {
        const updated = prev.filter((item) => item.id !== id);
        if (!user) {
          writeGuestCart(updated);
        }
        return updated;
      });

      const supabase = createClient();
      if (user && supabase && target) {
        supabase
          .from("cart_items")
          .delete()
          .eq("user_id", user.id)
          .eq("product_id", target.product.id)
          .eq("selected_size", normalizeSize(target.selectedSize))
          .then(({ error }) => {
            if (error) console.error("Cart remove sync failed:", error.message);
          });
      }
    },
    [items, user]
  );

  const updateQuantity = useCallback(
    (id: string, delta: number) => {
      if (!Number.isInteger(delta)) return;
      const target = items.find((item) => item.id === id);
      if (!target) return;

      const newQty = target.quantity + delta;
      setItems((prev) => {
        const updated = prev
          .map((item) => {
            if (item.id === id) {
              return newQty > 0 ? { ...item, quantity: Math.min(newQty, 99) } : null;
            }
            return item;
          })
          .filter((item): item is CartItem => item !== null);

        if (!user) {
          writeGuestCart(updated);
        }
        return updated;
      });

      const supabase = createClient();
      if (user && supabase) {
        const size = normalizeSize(target.selectedSize);
        if (newQty <= 0) {
          supabase
            .from("cart_items")
            .delete()
            .eq("user_id", user.id)
            .eq("product_id", target.product.id)
            .eq("selected_size", size)
            .then(({ error }) => {
              if (error) console.error("Cart delete sync failed:", error.message);
            });
        } else {
          supabase
            .from("cart_items")
            .update({ quantity: Math.min(newQty, 99) })
            .eq("user_id", user.id)
            .eq("product_id", target.product.id)
            .eq("selected_size", size)
            .then(({ error }) => {
              if (error) console.error("Cart update sync failed:", error.message);
            });
        }
      }
    },
    [items, user]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    if (!user) {
      clearGuestCartStorage();
      return;
    }

    const supabase = createClient();
    if (supabase) {
      supabase
        .from("cart_items")
        .delete()
        .eq("user_id", user.id)
        .then(({ error }) => {
          if (error) console.error("Cart clear sync failed:", error.message);
        });
    }
  }, [user]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceNumber * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        isLoading,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
