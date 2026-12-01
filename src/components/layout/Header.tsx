"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, User, ChevronDown } from "lucide-react";
import { NAV_LINKS, SITE_METADATA } from "@/data/siteData";
import { useCart } from "@/context/CartContext";
import { MegaMenu } from "./MegaMenu";
import { MobileDrawer } from "./MobileDrawer";
import { SearchModal } from "../search/SearchModal";

export function Header() {
  const { totalCount, openCart } = useCart();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [currency, setCurrency] = useState("INR");

  const moreDropdownRef = useRef<HTMLDivElement>(null);

  // Close 'More' dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        moreDropdownRef.current &&
        !moreDropdownRef.current.contains(event.target as Node)
      ) {
        setIsMoreOpen(false);
      }
    };

    if (isMoreOpen) {
      document.addEventListener("click", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isMoreOpen]);

  // Primary links for tablet (first 4) + overflow links (5 & 6)
  const primaryLinks = NAV_LINKS.slice(0, 4);
  const overflowLinks = NAV_LINKS.slice(4);

  return (
    <>
      <header className="sticky top-0 left-0 w-full z-40 bg-white h-[60px] md:h-20 transition-all duration-200">
        <div className="w-full h-full px-4 sm:px-6 md:px-10 flex items-center justify-between">
          {/* Left Section: Mobile Menu & Search OR Desktop Navigation */}
          <div className="flex items-center gap-1 sm:gap-2 flex-1">
            {/* Mobile Hamburger (44x44 touch target, 20x20 2-line icon) */}
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="md:hidden w-11 h-11 flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open navigation menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6.5H17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                <path d="M3 13.5H17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </button>

            {/* Mobile Search Button (44x44 touch target, 22x22 icon) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden w-11 h-11 flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Search"
            >
              <Search size={22} strokeWidth={1} />
            </button>

            {/* Desktop & Tablet Navigation (>= 768px): Solid 14px font size, Sibling Dimming on Hover */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-5 group/nav">
              {/* Primary 4 Links (Shop, Retailers, Press, About) */}
              {primaryLinks.map((link) => {
                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative h-20 flex items-center"
                      onMouseEnter={() => setIsMegaMenuOpen(true)}
                    >
                      <Link
                        href={link.href}
                        className="text-[14px] font-normal text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[44px] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                      >
                        {link.label}
                      </Link>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[14px] font-normal text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[44px] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Extra links: visible on wide screens (>= 1150px) */}
              <div className="hidden xl:flex items-center space-x-4 lg:space-x-5">
                {overflowLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[14px] font-normal text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[44px] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Tablet 'More' Dropdown: Click to Toggle, Stays Open Until Click-Outside */}
              <div
                ref={moreDropdownRef}
                className="relative xl:hidden h-20 flex items-center"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMoreOpen((prev) => !prev);
                  }}
                  className="flex items-center gap-1 text-[14px] font-normal text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[44px] whitespace-nowrap cursor-pointer group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70 select-none"
                  aria-expanded={isMoreOpen}
                >
                  <span>More</span>
                  <ChevronDown
                    size={14}
                    className={`text-[#666] transition-transform duration-200 ${
                      isMoreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isMoreOpen && (
                  <div className="absolute top-16 left-0 bg-white border border-[#e6e6e6] shadow-xl py-2 min-w-[170px] z-50 animate-in fade-in zoom-in-95 duration-150">
                    {overflowLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMoreOpen(false)}
                        className="block px-4 py-2 text-[14px] text-black hover:bg-[#f7f7f7] font-sans"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Center: Brand Wordmark (Exact Live Site: 16px, 600 weight, normal tracking) */}
          <div className="shrink-0 text-center">
            <Link
              href="/"
              className="text-[16px] font-semibold tracking-normal uppercase text-black inline-block py-2 font-sans whitespace-nowrap"
            >
              {SITE_METADATA.brandName}
            </Link>
          </div>

          {/* Right Section: Currency, Search, Account, Cart */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 flex-1">
            {/* Currency Button (Tablet & Desktop >= 768px) */}
            <div className="hidden md:flex items-center text-[12px] text-black mr-1">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent border-0 py-1 pl-1 pr-2 text-black text-[12px] font-heading uppercase cursor-pointer focus:outline-none"
                aria-label="Select currency"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>

            {/* Search Icon (44x44 touch target, 22x22 SVG) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hidden md:flex w-11 h-11 items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open search dialog"
            >
              <Search size={22} strokeWidth={1} />
            </button>

            {/* Account Link (Visible on ALL Viewports: 44x44 touch target, 22x22 SVG) */}
            <Link
              href="/account"
              className="w-11 h-11 flex items-center justify-center text-black hover:opacity-70 transition-opacity"
              aria-label="Account login"
            >
              <User size={22} strokeWidth={1} />
            </Link>

            {/* Cart Button (44x44 touch target, 22x22 SVG) */}
            <button
              onClick={openCart}
              className="relative w-11 h-11 flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open cart drawer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="none"
                className="w-[22px] h-[22px]"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1"
                  d="M3.392 6.875h13.216v8.016c0 .567-.224 1.112-.624 1.513-.4.402-.941.627-1.506.627H5.522a2.13 2.13 0 0 1-1.506-.627 2.15 2.15 0 0 1-.624-1.513zM8.818 2.969h2.333c.618 0 1.211.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.313c0-.622.246-1.218.683-1.658a2.33 2.33 0 0 1 1.65-.686"
                />
              </svg>

              {/* Cart Badge */}
              {totalCount > 0 && (
                <span className="absolute top-[4.5px] right-[2.5px] w-5 h-5 bg-black text-white text-[10px] rounded-full flex items-center justify-center font-normal leading-none pointer-events-none">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        currency={currency}
        onSelectCurrency={setCurrency}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
