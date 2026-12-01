"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronDown } from "lucide-react";
import { NAV_LINKS, MEGA_MENU_DATA } from "@/data/siteData";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currency: string;
  onSelectCurrency: (curr: string) => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  currency,
  onSelectCurrency,
}: MobileDrawerProps) {
  const [shopExpanded, setShopExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container (Exact Live Width: 95vw, max-w-[400px], 200ms ease slide) */}
      <div className="relative w-[95vw] max-w-[400px] bg-white h-full shadow-2xl flex flex-col z-20 animate-in slide-in-from-left duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0f0f0]">
          <span className="text-[14px] font-semibold tracking-normal uppercase text-black font-sans">
            LOVE LASA
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-10 h-10 flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
          >
            <X size={20} strokeWidth={1.2} />
          </button>
        </div>

        {/* Links Navigation: Exact Live Site 28px (1.75rem) Large Typography */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          {NAV_LINKS.map((link) => {
            if (link.hasMegaMenu) {
              return (
                <div key={link.label} className="pb-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShopExpanded((prev) => !prev);
                    }}
                    className="flex items-center justify-between w-full text-left text-[28px] font-normal text-black py-1 cursor-pointer select-none font-sans leading-[1.2]"
                    aria-expanded={shopExpanded}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={20}
                      className={`text-[#555] transition-transform duration-200 ${
                        shopExpanded ? "rotate-180 text-black" : ""
                      }`}
                    />
                  </button>

                  {shopExpanded && (
                    <div className="mt-2 pl-3 py-1 space-y-2 border-l border-black/30 animate-in fade-in duration-200">
                      {MEGA_MENU_DATA.categories.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={onClose}
                          className="block text-[14px] text-[#555] hover:text-black py-1 transition-colors font-sans"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={link.label} className="pb-1">
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block text-[28px] font-normal text-black py-1 hover:opacity-70 transition-opacity font-sans leading-[1.2]"
                >
                  {link.label}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Drawer Footer with Currency selector */}
        <div className="p-6 bg-[#fafafa] border-t border-[#e6e6e6] space-y-3">
          <div className="flex items-center justify-between text-[13px] text-[#666] font-sans">
            <span>Currency</span>
            <select
              value={currency}
              onChange={(e) => onSelectCurrency(e.target.value)}
              className="bg-transparent border border-[#ccc] rounded px-2.5 py-1 text-black text-[12px] font-heading focus:outline-none cursor-pointer"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
