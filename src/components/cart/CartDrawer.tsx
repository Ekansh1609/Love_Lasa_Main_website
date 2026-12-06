"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    totalCount,
    subtotal,
  } = useCart();

  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const handleClose = useCallback(() => {
    setCheckoutNotice(false);
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, handleClose]);

  if (!isCartOpen) return null;

  const formattedSubtotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-240"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-[95vw] sm:w-[26rem] bg-[var(--background)] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-240 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between px-[1.5rem] py-[1.25rem] border-b border-[#e6e6e6]">
          <div className="flex items-center gap-[0.5rem]">
            <h2 className="text-fluid-2xl font-heading font-normal text-black leading-none">
              Cart
            </h2>
            <span className="text-fluid-xs bg-[rgba(0,0,0,0.08)] text-black px-[0.625rem] py-[0.125rem] rounded-full font-normal">
              {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="w-[2.5rem] h-[2.5rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
          >
            <svg className="w-[1rem] h-[1rem]" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-[1.5rem] py-[1.5rem] space-y-[1.5rem]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-[4rem]">
              <ShoppingBag className="w-[3rem] h-[3rem] text-[#bbb] mb-[1rem]" strokeWidth={1} />
              <p className="text-fluid-md font-medium text-black mb-[0.25rem] font-heading">
                Your cart is empty
              </p>
              <p className="text-fluid-sm text-[#666] mb-[1.5rem] max-w-[16rem] font-sans">
                Explore our handcrafted pieces and current collections.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="bg-black text-white px-[2rem] py-[0.875rem] text-fluid-sm uppercase font-medium hover:bg-[#333] transition-colors cursor-pointer font-sans"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-[1rem] pb-[1.5rem] border-b border-[#f0f0f0] last:border-0 items-start"
              >
                {/* Product Thumbnail */}
                <div className="relative w-[3.75rem] h-[3.75rem] aspect-square bg-[#f7f7f7] shrink-0 overflow-hidden">
                  <Image
                    src={item.product.primaryImage}
                    alt={item.product.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-[0.5rem]">
                      <Link
                        href={item.product.href}
                        onClick={handleClose}
                        className="text-fluid-base font-normal text-black hover:underline line-clamp-2 font-sans leading-[1.3]"
                      >
                        {item.product.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#999] hover:text-black transition-colors p-[0.25rem] cursor-pointer"
                        aria-label={`Remove ${item.product.title}`}
                      >
                        <Trash2 className="w-[1rem] h-[1rem]" strokeWidth={1} />
                      </button>
                    </div>

                    {item.selectedSize && (
                      <p className="text-fluid-sm text-[rgba(0,0,0,0.7)] mt-[0.25rem] font-sans">
                        Size: <span className="font-normal text-black">{item.selectedSize}</span>
                      </p>
                    )}
                    <p className="text-fluid-base font-normal text-black mt-[0.25rem] font-sans">
                      {item.product.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between mt-[0.75rem]">
                    <div className="flex items-center border border-[#d6d6d6]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-[0.375rem] hover:bg-[#f0f0f0] text-black transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-[0.75rem] h-[0.75rem]" strokeWidth={1} />
                      </button>
                      <span className="px-[0.75rem] text-fluid-xs font-normal text-black font-sans">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-[0.375rem] hover:bg-[#f0f0f0] text-black transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-[0.75rem] h-[0.75rem]" strokeWidth={1} />
                      </button>
                    </div>

                    <span className="text-fluid-base font-normal text-black font-sans">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(item.product.priceNumber * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout Action */}
        {items.length > 0 && (
          <div className="p-[1.5rem] bg-[#fafafa] border-t border-[#e6e6e6] space-y-[1rem]">
            <div className="flex justify-between items-baseline font-sans">
              <span className="text-fluid-sm uppercase tracking-normal text-black">
                Estimated Total
              </span>
              <span className="text-fluid-xl font-bold text-black font-sans">
                {formattedSubtotal}
              </span>
            </div>
            <p className="text-fluid-xs text-[rgba(0,0,0,0.7)] font-sans">
              Taxes, duties and shipping calculated at checkout.
            </p>
            {checkoutNotice ? (
              <div className="p-[0.875rem] bg-white border border-[#d6d6d6] text-fluid-xs text-black font-sans space-y-[0.5rem]">
                <p>Assisted ordering is available through our atelier while online checkout is configured.</p>
                <Link
                  href="/pages/contact-us"
                  onClick={handleClose}
                  className="inline-block underline underline-offset-2 font-medium"
                >
                  Contact Atelier
                </Link>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutNotice(true)}
                className="w-full h-[var(--fluid-input-h)] bg-black text-white text-fluid-sm uppercase tracking-normal font-medium hover:bg-neutral-800 transition-colors cursor-pointer font-sans flex items-center justify-center"
              >
                Check Out
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
