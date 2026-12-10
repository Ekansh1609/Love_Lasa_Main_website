"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, User, Heart } from "lucide-react";
import { NAV_LINKS } from "@/data/siteData";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { MegaMenu } from "./MegaMenu";
import { MobileDrawer } from "./MobileDrawer";
import { SearchModal } from "../search/SearchModal";
import { LoveLasaWordmark } from "../ui/LoveLasaWordmark";

export function Header() {
  const { totalCount, openCart } = useCart();
  const { user, isLoading: isAuthLoading } = useAuth();
  const { wishlistCount } = useWishlist();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currency, setCurrency] = useState("INR");

  return (
    <>
      <header className="sticky top-0 left-0 w-full z-40 bg-[#f5efe4] h-[3rem] md:h-[3.5rem] transition-all duration-200 border-b border-[var(--color-border)]/60">
        <div className="w-full h-full px-[var(--fluid-gutter)] flex items-center justify-between">
          {/* Left Section: Mobile Menu & Search OR Desktop Navigation */}
          <div className="flex items-center gap-[0.25rem] flex-1">
            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="md:hidden w-[2.25rem] h-[2.25rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open navigation menu"
            >
              <svg className="w-[1rem] h-[1rem]" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6.5H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M3 13.5H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden w-[2.25rem] h-[2.25rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.35} />
            </button>

            {/* Primary Navigation: HOME | SHOP | ARTISANS | STORY */}
            <nav className="hidden md:flex items-center gap-x-[0.875rem] group/nav">
              {NAV_LINKS.map((link) => {
                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative h-[3.5rem] flex items-center"
                      onMouseEnter={() => setIsMegaMenuOpen(true)}
                    >
                      <Link
                        href={link.href}
                        className="text-[0.72rem] font-normal text-black transition-opacity duration-150 font-sans uppercase tracking-[0.12em] leading-none min-h-[2.25rem] px-[0.375rem] -mx-[0.375rem] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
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
                    className="text-[0.72rem] font-normal text-black transition-opacity duration-150 font-sans uppercase tracking-[0.12em] leading-none min-h-[2.25rem] px-[0.375rem] -mx-[0.375rem] flex items-center whitespace-nowrap group-hover/nav:hover:opacity-100 group-hover/nav:opacity-70"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Love Lasa Logo */}
          <div className="shrink-0 text-center">
            <Link
              href="/"
              aria-label="Love Lasa Home"
              className="inline-flex items-center justify-center py-[0.125rem] hover:opacity-85 transition-opacity"
            >
              <LoveLasaWordmark priority className="h-[1.45rem] md:h-[1.75rem] w-auto" />
            </Link>
          </div>

          {/* Right Section: Compact Currency + Search, Account, Wishlist, Cart Icons */}
          <div className="flex items-center justify-end gap-[0.125rem] sm:gap-[0.25rem] flex-1">
            {/* Currency Selector (matched to icon scale) */}
            <div className="hidden md:flex items-center text-[0.6875rem] text-black mr-[0.25rem]">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent border-0 py-0 pl-[0.25rem] pr-[0.25rem] text-black text-[0.6875rem] leading-none font-sans uppercase cursor-pointer focus:outline-none"
                aria-label="Select currency"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
              </select>
            </div>

            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="hidden md:flex w-[1.875rem] h-[1.875rem] items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open search dialog"
            >
              <Search className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.35} />
            </button>

            {/* Account Link */}
            <Link
              href={user ? "/account" : "/login"}
              className="w-[1.875rem] h-[1.875rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
              aria-label={user ? "My Account" : "Sign in"}
            >
              <User className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.35} />
            </Link>

            {/* Wishlist Link — visible only when logged in */}
            {!isAuthLoading && user && (
              <Link
                href="/wishlist"
                className="relative hidden sm:flex w-[1.875rem] h-[1.875rem] items-center justify-center text-black hover:opacity-70 transition-opacity"
                aria-label="Wishlist"
              >
                <Heart className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.35} />
                {wishlistCount > 0 && (
                  <span className="absolute top-[0.0625rem] right-0 w-[0.875rem] h-[0.875rem] bg-[#7A1C24] text-[#FAF6EE] text-[0.525rem] rounded-full flex items-center justify-center font-normal leading-none pointer-events-none">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            )}

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative w-[1.875rem] h-[1.875rem] flex items-center justify-center text-black hover:opacity-70 transition-opacity cursor-pointer"
              aria-label="Open cart drawer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="none"
                className="w-[1rem] h-[1rem]"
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
                <span className="absolute top-[0.0625rem] right-0 w-[0.875rem] h-[0.875rem] bg-black text-[#f5efe4] text-[0.525rem] rounded-full flex items-center justify-center font-normal leading-none pointer-events-none">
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
