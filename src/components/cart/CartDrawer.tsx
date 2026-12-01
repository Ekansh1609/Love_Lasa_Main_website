"use client";

import React from "react";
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

  if (!isCartOpen) return null;

  const formattedSubtotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-240"
        onClick={closeCart}
      />

      {/* Drawer Container (Exact Live Width: 400px / 25rem, max-w-[95vw]) */}
      <div className="relative w-full max-w-[95vw] sm:w-[400px] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-240 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e6e6e6]">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold tracking-brand uppercase text-black">
              Cart
            </span>
            <span className="text-[12px] bg-[#f0f0f0] text-[#333] px-2 py-0.5 rounded-full font-medium">
              {totalCount}
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart drawer"
            className="w-8 h-8 flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag size={44} strokeWidth={1} className="text-[#bbb] mb-4" />
              <p className="text-[15px] font-medium text-black mb-1">
                Your cart is empty
              </p>
              <p className="text-[12px] text-[#666] mb-6 max-w-[220px]">
                Explore our handwoven pieces and autumn-winter edit.
              </p>
              <button
                onClick={closeCart}
                className="bg-black text-white px-6 py-2.5 text-[12px] tracking-brand uppercase font-medium hover:bg-[#333] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 pb-6 border-b border-[#f0f0f0] last:border-0"
              >
                <div className="relative w-20 h-26 bg-[#f7f7f7] shrink-0 overflow-hidden">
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
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={item.product.href}
                        onClick={closeCart}
                        className="text-[13px] font-medium text-black hover:underline line-clamp-2 font-sans"
                      >
                        {item.product.title}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#999] hover:text-[#d32f2f] transition-colors p-0.5 cursor-pointer"
                        aria-label={`Remove ${item.product.title}`}
                      >
                        <Trash2 size={15} strokeWidth={1} />
                      </button>
                    </div>

                    {item.selectedSize && (
                      <p className="text-[11.5px] text-[#777] mt-1 font-sans">
                        Size: <span className="font-medium text-black">{item.selectedSize}</span>
                      </p>
                    )}
                    <p className="text-[12.5px] font-medium text-black mt-1 font-sans">
                      {item.product.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#d6d6d6]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 hover:bg-[#f0f0f0] text-black transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} strokeWidth={1} />
                      </button>
                      <span className="px-3 text-[12px] font-medium text-black font-sans">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 hover:bg-[#f0f0f0] text-black transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} strokeWidth={1} />
                      </button>
                    </div>

                    <span className="text-[12px] font-medium text-[#444] font-sans">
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

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-[#fafafa] border-t border-[#e6e6e6] space-y-4">
            <div className="flex justify-between items-baseline font-sans">
              <span className="text-[13px] tracking-brand uppercase text-[#444]">
                Subtotal
              </span>
              <span className="text-[16px] font-semibold text-black">
                {formattedSubtotal}
              </span>
            </div>
            <p className="text-[11px] text-[#777] font-sans">
              Shipping, duties, and taxes calculated at checkout.
            </p>
            <button
              onClick={() => alert("Checkout flow — payment integration ready.")}
              className="w-full bg-black text-white py-3.5 text-[12.5px] tracking-brand uppercase font-medium hover:bg-[#222] transition-colors cursor-pointer font-sans"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
