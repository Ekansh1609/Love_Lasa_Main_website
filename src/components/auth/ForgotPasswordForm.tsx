"use client";

import React, { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";

const emailOnlySchema = z.string().trim().toLowerCase().email("Enter a valid email address.");

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = emailOnlySchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Enter a valid email address.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Authentication service is not configured yet.");
      return;
    }

    setSubmitting(true);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(parsed.data, {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    });

    setSubmitting(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }

    setSent(true);
  };

  if (sent) {
    return (
      <div className="space-y-[1rem]">
        <div className="p-[1rem] border border-[var(--color-border)] bg-[var(--background)] text-fluid-xs text-black font-sans leading-[1.6]">
          If an account exists for <strong>{email.trim()}</strong>, a password reset link has been
          sent.
        </div>
        <Link
          href="/login"
          className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors font-sans flex items-center justify-center"
        >
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-[1rem]">
      {error && (
        <div
          role="alert"
          className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="forgot-email"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Email Address
        </label>
        <input
          id="forgot-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
      >
        {submitting ? "Sending link..." : "Send Reset Link"}
      </button>

      <p className="text-center text-fluid-xs text-[#555] pt-[0.5rem] font-sans">
        <Link href="/login" className="text-black underline underline-offset-2 hover:opacity-75">
          Return to Sign In
        </Link>
      </p>
    </form>
  );
}
