"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { PROMOTIONAL_MODAL_DATA, SITE_METADATA } from "@/data/siteData";
import { PlaceholderSpecBadge } from "../ui/PlaceholderSpecBadge";

const PROMO_STORAGE_KEY = "lovelasa_promo_dismissed";

export function NewsletterModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(PROMO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors in restricted privacy contexts
    }
  }, []);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(PROMO_STORAGE_KEY);
      if (!dismissed) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 2500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (cleaned) {
      setIsSubmitted(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[1rem]"
      role="dialog"
      aria-modal="true"
      aria-label="Newsletter promotion"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="relative w-full max-w-[44rem] bg-[var(--background)] shadow-2xl z-10 overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close promotion dialog"
          className="absolute top-[0.75rem] right-[0.75rem] z-20 p-[0.375rem] bg-white/80 hover:bg-white text-black transition-colors rounded-full cursor-pointer"
        >
          <X className="w-[1rem] h-[1rem]" strokeWidth={2} />
        </button>

        {/* Left Side: Campaign Image */}
        <div className="relative hidden md:block aspect-[4/5] bg-neutral-100">
          <Image
            src={PROMOTIONAL_MODAL_DATA.imageUrl}
            alt="Promotion campaign"
            fill
            sizes="(max-width: 767px) 0px, 22rem"
            className="object-cover object-center"
          />
          <PlaceholderSpecBadge
            src={PROMOTIONAL_MODAL_DATA.imageUrl}
            ratio="4:5"
            dimensions="1200 × 1500 px"
          />
        </div>

        {/* Right Side: Copy & Form */}
        <div className="p-[2rem] md:p-[2.5rem] flex flex-col justify-center text-center">
          <span className="text-fluid-2xs tracking-brand uppercase text-[#666] font-semibold mb-[0.5rem]">
            {SITE_METADATA.brandName}
          </span>
          <h3 className="text-fluid-lg font-heading font-normal uppercase tracking-wider text-black mb-[0.75rem]">
            {PROMOTIONAL_MODAL_DATA.headline}
          </h3>
          <p className="text-fluid-xs text-[#666] mb-[1.5rem]">
            {PROMOTIONAL_MODAL_DATA.body}
          </p>

          {isSubmitted ? (
            <div className="p-[1rem] bg-[#f4f4f4] text-fluid-xs text-black">
              Thank you for subscribing to {SITE_METADATA.brandName}.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-[0.75rem]">
              <input
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={PROMOTIONAL_MODAL_DATA.placeholder}
                aria-label="Email address"
                className="w-full px-[1rem] py-[0.625rem] text-fluid-xs border border-[#d6d6d6] focus:border-black focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-black text-white py-[0.75rem] text-fluid-2xs tracking-brand uppercase font-medium hover:bg-[#222] transition-colors cursor-pointer"
              >
                {PROMOTIONAL_MODAL_DATA.submitLabel}
              </button>
            </form>
          )}

          <p className="text-fluid-2xs text-[#999] mt-[1rem]">
            {PROMOTIONAL_MODAL_DATA.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
