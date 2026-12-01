"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { PROMOTIONAL_MODAL_DATA } from "@/data/siteData";

export function NewsletterModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Only show if not dismissed in this session
    const dismissed = sessionStorage.getItem("szabo_promo_dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("szabo_promo_dismissed", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-[680px] bg-white shadow-2xl z-10 overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close promotion dialog"
          className="absolute top-3 right-3 z-20 p-1.5 bg-white/80 hover:bg-white text-black transition-colors rounded-full"
        >
          <X size={16} strokeWidth={2} />
        </button>

        {/* Left Side: Campaign Image */}
        <div className="relative hidden md:block aspect-[4/5] bg-neutral-100">
          <Image
            src={PROMOTIONAL_MODAL_DATA.imageUrl}
            alt="Promotion campaign"
            fill
            sizes="340px"
            className="object-cover object-center"
          />
        </div>

        {/* Right Side: Copy & Form */}
        <div className="p-8 md:p-10 flex flex-col justify-center text-center">
          <span className="text-[10px] tracking-brand uppercase text-[#666] font-semibold mb-2">
            SZABO SIHAG
          </span>
          <h3 className="text-[20px] font-heading font-normal uppercase tracking-wider text-black mb-3">
            {PROMOTIONAL_MODAL_DATA.headline}
          </h3>
          <p className="text-[12.5px] text-[#666] leading-relaxed mb-6">
            {PROMOTIONAL_MODAL_DATA.body}
          </p>

          {isSubmitted ? (
            <div className="p-4 bg-[#f4f4f4] text-[13px] text-black">
              Thank you! Use code <strong className="tracking-wider">SZABO10</strong> at checkout.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={PROMOTIONAL_MODAL_DATA.placeholder}
                className="w-full px-4 py-2.5 text-[13px] border border-[#d6d6d6] focus:border-black focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-black text-white py-3 text-[12px] tracking-brand uppercase font-medium hover:bg-[#222] transition-colors"
              >
                {PROMOTIONAL_MODAL_DATA.submitLabel}
              </button>
            </form>
          )}

          <p className="text-[10.5px] text-[#999] mt-4">
            {PROMOTIONAL_MODAL_DATA.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
