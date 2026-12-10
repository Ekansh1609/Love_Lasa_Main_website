"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ACCOUNT_TABS = [
  { label: "Profile", href: "/account" },
  { label: "Saved Addresses", href: "/account/addresses" },
  { label: "Orders", href: "/account/orders" },
  { label: "Wishlist", href: "/wishlist" },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Account sections"
      className="flex items-center gap-[1.5rem] border-b border-[var(--color-border)] overflow-x-auto"
    >
      {ACCOUNT_TABS.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`pb-[0.75rem] text-fluid-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors font-sans border-b-2 -mb-[1px] ${
              isActive
                ? "border-black text-black font-medium"
                : "border-transparent text-[#666666] hover:text-black"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
