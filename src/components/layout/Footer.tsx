"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/siteData";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  // Combine links for clean continuous single-column flow on mobile
  const allLinks = [...FOOTER_COLUMNS[0].links, ...FOOTER_COLUMNS[1].links];

  return (
    <footer className="w-full bg-white pt-12 md:pt-16 pb-6 px-6 md:px-10">
      {/* Top Section: Single column on mobile, 50% left / 41% right on tablet & desktop (>=768px) */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start gap-10 md:gap-12 pb-12 md:pb-16">
        {/* Link Menus: Single vertical column on mobile (<768px), 2-column side-by-side on tablet/desktop (>=768px) */}
        <div className="w-full md:w-1/2">
          {/* Mobile Single Column View (<768px - Exact Screenshot 3) */}
          <ul className="md:hidden space-y-3">
            {allLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[12px] uppercase text-[#666666] hover:text-black transition-colors font-sans leading-[1.2]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Tablet & Desktop 2-Column View (>=768px - Exact Screenshot 1) */}
          <div className="hidden md:grid md:grid-cols-2 gap-8 md:gap-12">
            <ul className="space-y-3">
              {FOOTER_COLUMNS[0].links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[12px] uppercase text-[#666666] hover:text-black transition-colors font-sans leading-[1.2]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="space-y-3">
              {FOOTER_COLUMNS[1].links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[12px] uppercase text-[#666666] hover:text-black transition-colors font-sans leading-[1.2]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Newsletter Block */}
        <div className="w-full md:w-[41%] flex flex-col justify-start">
          <h6 className="text-[12px] font-normal uppercase text-black mb-3 font-sans">
            Newsletter
          </h6>

          {subscribed ? (
            <div className="p-3 bg-[#f5f5f5] text-[12px] text-black">
              Thank you for subscribing to SZABO SIHAG.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="w-full max-w-md">
              {/* Enclosed input box with boxed arrow button matching Screenshot 3 */}
              <div className="flex items-center border border-black bg-white overflow-hidden">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 px-3 py-2.5 text-[14px] bg-transparent text-black placeholder:text-[#999] focus:outline-none font-sans"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-11 h-11 bg-[#f4f4f4] hover:bg-black hover:text-white flex items-center justify-center border-l border-black transition-colors cursor-pointer text-black"
                >
                  <svg
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current"
                  >
                    <path
                      clipRule="evenodd"
                      fillRule="evenodd"
                      d="m11.246 5.31759c.0322-.07821.0833-.14723.1486-.20093.0654-.0537.143-.09041.2259-.10686.083-.01645.1688-.01214.2497.01257.0808.0247.1544.06902.214.12902l4.104 4.104c.0478.04765.0857.10426.1115.16659.0259.06232.0392.12913.0392.19661 0 .06747-.0133.13429-.0392.19661-.0258.06233-.0637.11893-.1115.16659l-4.104 4.10401c-.0963.0963-.227.1504-.3632.1504s-.2669-.0541-.3632-.1504-.1504-.227-.1504-.3632.0541-.2669.1504-.3632l3.2288-3.2278h-11.0736c-.13606 0-.26654-.0541-.36275-.15027-.0962-.0962-.15025-.22669-.15025-.36274 0-.13606.05405-.26654.15025-.36275.09621-.0962.22669-.15025.36275-.15025h11.0736l-3.2288-3.2278c-.0721-.07178-.1212-.16335-.1411-.2631s-.0097-.20316.0293-.2971z"
                    />
                  </svg>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* 1px Divider above Utilities */}
      <div className="w-full h-[1px] bg-[#e6e6e6]" />

      {/* Bottom Utilities Row: Centered & vertically stacked on mobile (Screenshot 3), side-by-side row on tablet/desktop */}
      <div className="pt-6 pb-2 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4 text-[12px] text-[rgba(0,0,0,0.6)] font-sans pr-0 md:pr-24">
        {/* Mobile View: Centered stacked lines (<768px) */}
        <div className="flex md:hidden flex-col items-center gap-2.5">
          <p>© 2026 LOVE LASA, Powered by Shopify</p>
          <button
            onClick={() => alert("Terms and Policies")}
            className="hover:text-black transition-colors underline underline-offset-2 cursor-pointer"
          >
            Terms and Policies
          </button>
        </div>

        {/* Tablet & Desktop View: Inline text with pipe (>=768px) */}
        <div className="hidden md:flex items-center gap-4 flex-wrap">
          <p>© 2026 LOVE LASA, Powered by Shopify</p>
          <span className="text-[rgba(0,0,0,0.2)]">|</span>
          <button
            onClick={() => alert("Terms and Policies")}
            className="hover:text-black transition-colors underline underline-offset-2 cursor-pointer"
          >
            Terms and Policies
          </button>
        </div>

        {/* Social Icons: Exact 24px (w-6 h-6) with 11.2px gap in exact live order: Facebook, Instagram, X, Youtube */}
        <div className="flex items-center justify-center gap-[11.2px] text-black">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/szabosihag/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-[#666] transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
              <path d="M18 10.049C18 5.603 14.419 2 10 2c-4.419 0-8 3.603-8 8.049C2 14.067 4.925 17.396 8.75 18v-5.624H6.719v-2.328h2.03V8.275c0-2.017 1.195-3.132 3.023-3.132.874 0 1.79.158 1.79.158v1.98h-1.009c-.994 0-1.303.621-1.303 1.258v1.51h2.219l-.355 2.326H11.25V18c3.825-.604 6.75-3.933 6.75-7.951Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/szabosihag/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-[#666] transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M13.23 3.492c-.84-.037-1.096-.046-3.23-.046-2.144 0-2.39.01-3.238.055-.776.027-1.195.164-1.487.273a2.43 2.43 0 0 0-.912.593 2.486 2.486 0 0 0-.602.922c-.11.282-.238.702-.274 1.486-.046.84-.046 1.095-.046 3.23 0 2.134.01 2.39.046 3.229.004.51.097 1.016.274 1.495.145.365.319.639.602.913.282.282.538.456.92.602.474.176.974.268 1.479.273.848.046 1.103.046 3.238.046 2.134 0 2.39-.01 3.23-.046.784-.036 1.203-.164 1.486-.273.374-.146.648-.329.921-.602.283-.283.447-.548.602-.922.177-.476.27-.979.274-1.486.037-.84.046-1.095.046-3.23 0-2.134-.01-2.39-.055-3.229-.027-.784-.164-1.204-.274-1.495a2.43 2.43 0 0 0-.593-.913 2.604 2.604 0 0 0-.92-.602c-.284-.11-.703-.237-1.488-.273ZM6.697 2.05c.857-.036 1.131-.045 3.302-.045 1.1-.014 2.202.001 3.302.045.664.014 1.321.14 1.943.374a3.968 3.968 0 0 1 1.414.922c.41.397.728.88.93 1.414.23.622.354 1.279.365 1.942C18 7.56 18 7.824 18 10.005c0 2.17-.01 2.444-.046 3.292-.036.858-.173 1.442-.374 1.943-.2.53-.474.976-.92 1.423a3.896 3.896 0 0 1-1.415.922c-.51.191-1.095.337-1.943.374-.857.036-1.122.045-3.302.045-2.171 0-2.445-.009-3.302-.055-.849-.027-1.432-.164-1.943-.364a4.152 4.152 0 0 1-1.414-.922 4.128 4.128 0 0 1-.93-1.423c-.183-.51-.329-1.085-.365-1.943C2.009 12.45 2 12.167 2 10.004c0-2.161 0-2.435.055-3.302.027-.848.164-1.432.365-1.942a4.44 4.44 0 0 1 .92-1.414 4.18 4.18 0 0 1 1.415-.93c.51-.183 1.094-.33 1.943-.366Zm.427 4.806a4.105 4.105 0 1 1 5.805 5.805 4.105 4.105 0 0 1-5.805-5.805Zm1.882 5.371a2.668 2.668 0 1 0 2.042-4.93 2.668 2.668 0 0 0-2.042 4.93Zm5.922-5.942a.958.958 0 1 1-1.355-1.355.958.958 0 0 1 1.355 1.355Z"
              />
            </svg>
          </a>

          {/* X */}
          <a
            href="https://x.com/szabosihag?lang=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="hover:text-[#666] transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M7.27301 2.80005L10.8 7.82205L15.218 2.80005H16.986L11.586 8.93905L17.385 17.193H12.727L8.99701 11.883L4.32601 17.193H2.55801L8.21201 10.766L2.61501 2.80005H7.27301ZM13.515 15.925L5.07001 4.10905H6.47501L14.921 15.925H13.515Z"
              />
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="https://www.youtube.com/@szabosihag"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="hover:text-[#666] transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
              <path d="M18.16 5.87c.34 1.309.34 4.08.34 4.08s0 2.771-.34 4.08a2.125 2.125 0 0 1-1.53 1.53c-1.309.34-6.63.34-6.63.34s-5.321 0-6.63-.34a2.125 2.125 0 0 1-1.53-1.53c-.34-1.309-.34-4.08-.34-4.08s0-2.771.34-4.08a2.173 2.173 0 0 1 1.53-1.53C4.679 4 10 4 10 4s5.321 0 6.63.34a2.173 2.173 0 0 1 1.53 1.53ZM8.3 12.5l4.42-2.55L8.3 7.4v5.1Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
