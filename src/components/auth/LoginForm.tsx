"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { loginSchema } from "@/lib/validations";
import { useAuth } from "@/context/AuthContext";

function getSafeNext(rawNext: string | null): string {
  if (!rawNext) return "/account";
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return "/account";
  }
  return trimmed;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(() => {
    const paramError = searchParams.get("error");
    return paramError === "verification_failed"
      ? "Email verification link is invalid or expired. Please try signing in or request a new link."
      : null;
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your credentials.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Authentication service is not configured yet.");
      return;
    }

    setSubmitting(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (authError) {
      setSubmitting(false);
      setError(authError.message);
      return;
    }

    await refreshUser();
    const nextPath = getSafeNext(searchParams.get("next"));
    router.push(nextPath);
    router.refresh();
  };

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
          htmlFor="login-email"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Email Address
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-[0.375rem]">
          <label
            htmlFor="login-password"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] font-sans"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-fluid-2xs text-[#555] hover:text-black underline underline-offset-2 font-sans"
          >
            Forgot password?
          </Link>
        </div>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
      >
        {submitting ? "Signing in..." : "Sign In"}
      </button>

      <p className="text-center text-fluid-xs text-[#555] pt-[0.5rem] font-sans">
        New to Love Lasa?{" "}
        <Link
          href="/register"
          className="text-black underline underline-offset-2 hover:opacity-75"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
