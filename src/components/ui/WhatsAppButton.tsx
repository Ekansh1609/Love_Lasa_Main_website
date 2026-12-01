"use client";

import React, { useState } from "react";

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <aside aria-label="Customer Support" className="fixed bottom-[1.25rem] right-[1.25rem] z-40 flex items-center gap-[0.75rem]">
      {/* Tooltip */}
      {showTooltip && (
        <div className="bg-white text-black text-fluid-xs py-[0.375rem] px-[0.75rem] rounded-full shadow-lg border border-[#e6e6e6] whitespace-nowrap animate-in fade-in slide-in-from-right-2 duration-200">
          Chat with a client advisor
        </div>
      )}

      {/* Floating Support Button */}
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-[var(--fluid-fab-size)] h-[var(--fluid-fab-size)] bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[var(--fluid-fab-icon)] h-[var(--fluid-fab-icon)] fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.76 14.94 12.24 16C12.83 16.27 13.28 16.42 13.64 16.54C14.23 16.73 14.77 16.7 15.2 16.64C15.68 16.57 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.99C16.32 13.86 15.12 13.27 14.89 13.19C14.67 13.11 14.51 13.07 14.35 13.31C14.19 13.56 13.72 14.11 13.58 14.27C13.43 14.44 13.29 14.46 13.04 14.33C12.8 14.21 12.01 13.95 11.08 13.12C10.36 12.47 9.87 11.68 9.74 11.43C9.6 11.19 9.72 11.05 9.84 10.93C9.95 10.82 10.09 10.64 10.22 10.5C10.34 10.35 10.38 10.25 10.46 10.08C10.54 9.92 10.5 9.77 10.44 9.65C10.38 9.53 9.91 8.37 9.71 7.89C9.52 7.42 9.33 7.48 9.18 7.48C9.05 7.47 8.89 7.47 8.73 7.47L8.53 7.33Z" />
        </svg>
      </a>
    </aside>
  );
}
