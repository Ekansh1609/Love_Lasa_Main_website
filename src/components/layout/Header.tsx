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
      <header className="sticky top-0 left-0 w-full z-40 bg-white h-[3.75rem] md:h-[5rem] transition-all duration-200">
        <div className="w-full h-full px-[var(--fluid-gutter)] flex items-center justify-between">
          {/* Left Section: Mobile Menu & Search OR Desktop Navigation */}
          <div className="flex items-center gap-[0.25rem] sm:gap-[0.5rem] flex-1">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="md:hidden w-[2.75rem] h-[2.75rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open navigation menu"
            >
              <svg className="w-[1.25rem] h-[1.25rem]" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6.5H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M3 13.5H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>

            {/* Mobile Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden w-[2.75rem] h-[2.75rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-[1.375rem] h-[1.375rem]" strokeWidth={1.35} />
            </button>

            {/* Primary Navigation */}
            <nav className="hidden md:flex items-center gap-x-[1.125rem] group/nav">
              {/* Primary Links */}
              {primaryLinks.map((link) => {
                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative h-[5rem] flex items-center"
                      onMouseEnter={() => setIsMegaMenuOpen(true)}
                    >
                      <Link
                        href={link.href}
                        className="text-fluid-sm font-normal lg:font-medium text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[2.75rem] px-[0.5rem] -mx-[0.5rem] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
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
                    className="text-fluid-sm font-normal lg:font-medium text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[2.75rem] px-[0.5rem] -mx-[0.5rem] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Extended Links on Desktop */}
              <div className="hidden xl:flex items-center gap-x-[1.125rem]">
                {overflowLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-fluid-sm font-normal lg:font-medium text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[2.75rem] px-[0.5rem] -mx-[0.5rem] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Tablet 'More' Dropdown */}
              <div
                ref={moreDropdownRef}
                className="relative xl:hidden h-[5rem] flex items-center"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMoreOpen((prev) => !prev);
                  }}
                  className="flex items-center gap-[0.25rem] text-fluid-sm font-normal lg:font-medium text-black transition-opacity duration-150 font-sans normal-case leading-[1.67] min-h-[2.75rem] px-[0.5rem] -mx-[0.5rem] whitespace-nowrap cursor-pointer group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70 select-none"
                  aria-expanded={isMoreOpen}
                >
                  <span>More</span>
                  <ChevronDown
                    strokeWidth={1.35}
                    className={`w-[0.875rem] h-[0.875rem] text-[#666] transition-transform duration-200 ${
                      isMoreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isMoreOpen && (
                  <div className="absolute top-[4.25rem] left-0 bg-white border border-[#e6e6e6] shadow-xl py-[0.5rem] min-w-[10.625rem] z-50 animate-in fade-in zoom-in-95 duration-150">
                    {overflowLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMoreOpen(false)}
                        className="block px-[1rem] py-[0.5rem] text-fluid-sm text-black hover:bg-[#f7f7f7] font-sans"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="shrink-0 text-center">
            <Link
              href="/"
              className="text-fluid-md md:text-fluid-lg font-bold tracking-[0.06em] uppercase text-black inline-block py-[0.5rem] font-sans whitespace-nowrap"
            >
              {SITE_METADATA.brandName}
            </Link>
          </div>

          {/* Right Section: Currency, Search, Account, Cart */}
          <div className="flex items-center justify-end gap-[0.25rem] sm:gap-[0.5rem] lg:gap-[0.75rem] flex-1">
            {/* Currency Selector */}
            <div className="hidden md:flex items-center text-fluid-xs text-black mr-[0.25rem]">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent border-0 py-[0.25rem] pl-[0.25rem] pr-[0.5rem] text-black text-fluid-xs font-sans uppercase cursor-pointer focus:outline-none"
                aria-label="Select currency"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>

            {/* Search Icon */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hidden md:flex w-[2.75rem] h-[2.75rem] items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open search dialog"
            >
              <Search className="w-[1.375rem] h-[1.375rem]" strokeWidth={1.35} />
            </button>

            {/* Account Link */}
            <Link
              href="/account"
              className="w-[2.75rem] h-[2.75rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
              aria-label="Account login"
            >
              <User className="w-[1.375rem] h-[1.375rem]" strokeWidth={1.35} />
            </Link>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative w-[2.75rem] h-[2.75rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open cart drawer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="none"
                className="w-[1.4375rem] h-[1.4375rem]"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.25"
                  d="M3.392 6.875h13.216v8.016c0 .567-.224 1.112-.624 1.513-.4.402-.941.627-1.506.627H5.522a2.13 2.13 0 0 1-1.506-.627 2.15 2.15 0 0 1-.624-1.513zM8.818 2.969h2.333c.618 0 1.211.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.313c0-.622.246-1.218.683-1.658a2.33 2.33 0 0 1 1.65-.686"
                />
              </svg>

              {/* Cart Badge */}
              {totalCount > 0 && (
                <span className="absolute top-[0.1875rem] right-[0.0625rem] w-[1.2rem] h-[1.2rem] bg-black text-white text-[0.65rem] rounded-full flex items-center justify-center font-normal leading-none pointer-events-none">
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
