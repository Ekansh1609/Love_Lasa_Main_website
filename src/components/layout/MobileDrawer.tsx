"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ChevronDown } from "lucide-react";
import { NAV_LINKS, MEGA_MENU_DATA } from "@/data/siteData";
import { LoveLasaWordmark } from "../ui/LoveLasaWordmark";
import { useAuth } from "@/context/AuthContext";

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
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative w-[95vw] max-w-[25rem] bg-[var(--background)] h-full shadow-2xl flex flex-col z-20 animate-in slide-in-from-left duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-[1.5rem] py-[1rem] border-b border-[var(--color-border)] bg-[#f5efe4]">
          <Link href="/" onClick={onClose} aria-label="Love Lasa Home">
            <LoveLasaWordmark className="h-[1.35rem] w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-[2.5rem] h-[2.5rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
          >
            <X className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.2} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-[1.5rem] py-[1.5rem] space-y-[1rem]">
          {NAV_LINKS.map((link) => {
            if (link.hasMegaMenu) {
              return (
                <div key={link.label} className="pb-[0.25rem]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShopExpanded((prev) => !prev);
                    }}
                    className="flex items-center justify-between w-full text-left text-[1.75rem] font-normal text-black py-[0.25rem] cursor-pointer select-none font-sans leading-[1.2]"
                    aria-expanded={shopExpanded}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-[1.25rem] h-[1.25rem] text-[#555] transition-transform duration-200 ${
                        shopExpanded ? "rotate-180 text-black" : ""
                      }`}
                    />
                  </button>

                  {shopExpanded && (
                    <div className="mt-[0.5rem] pl-[0.75rem] py-[0.25rem] space-y-[0.5rem] border-l border-black/30 animate-in fade-in duration-200">
                      {MEGA_MENU_DATA.categories.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={onClose}
                          className="block text-fluid-sm text-[#555] hover:text-black py-[0.25rem] transition-colors font-sans"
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
              <div key={link.label} className="pb-[0.25rem]">
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block text-[1.75rem] font-normal text-black py-[0.25rem] hover:opacity-70 transition-opacity font-sans leading-[1.2]"
                >
                  {link.label}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Account & Currency Footer */}
        <div className="p-[1.5rem] bg-[#fafafa] border-t border-[#e6e6e6] space-y-[0.75rem]">
          <div className="flex items-center justify-between text-fluid-xs font-sans">
            {user ? (
              <div className="flex items-center gap-[1rem]">
                <Link
                  href="/account"
                  onClick={onClose}
                  className="text-black underline underline-offset-2"
                >
                  Account
                </Link>
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="text-black underline underline-offset-2"
                >
                  Wishlist
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    onClose();
                  }}
                  className="text-[#666] hover:text-black cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={onClose}
                className="text-black underline underline-offset-2"
              >
                Sign In / Register
              </Link>
            )}
          </div>
          <div className="flex items-center justify-between text-fluid-xs text-[#666] font-sans">
            <span>Currency</span>
            <select
              value={currency}
              onChange={(e) => onSelectCurrency(e.target.value)}
              aria-label="Select currency"
              className="bg-transparent border border-[#ccc] rounded px-[0.625rem] py-[0.25rem] text-black text-fluid-2xs font-heading focus:outline-none cursor-pointer"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
