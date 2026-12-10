import React from "react";

interface AuthLayoutShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AuthLayoutShell({
  eyebrow,
  title,
  subtitle,
  children,
}: AuthLayoutShellProps) {
  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[28rem] mx-auto border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.75rem] sm:p-[2.25rem]">
        {eyebrow && (
          <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] font-sans mb-[0.5rem]">
            {eyebrow}
          </p>
        )}
        <h1 className="text-fluid-xl font-serif font-normal text-black mb-[0.5rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-fluid-xs text-[#555555] font-sans leading-[1.6] mb-[1.5rem]">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
