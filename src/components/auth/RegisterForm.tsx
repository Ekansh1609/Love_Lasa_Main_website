"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { signUpSchema } from "@/lib/validations";
import { useAuth } from "@/context/AuthContext";

export function RegisterForm() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const parsed = signUpSchema.safeParse({ fullName, email, phone, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your details.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Authentication service is not configured yet.");
      return;
    }

    setSubmitting(true);
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=/account`,
        data: {
          full_name: parsed.data.fullName,
          phone: parsed.data.phone,
        },
      },
    });

    if (signUpError) {
      setSubmitting(false);
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      await refreshUser();
      router.push("/account");
      router.refresh();
      return;
    }

    setSubmitting(false);
    setVerificationSent(true);
  };

  if (verificationSent) {
    return (
      <div className="space-y-[1rem]">
        <div className="p-[1rem] border border-[var(--color-border)] bg-[var(--background)] text-fluid-xs text-black font-sans leading-[1.6]">
          We have sent a verification link to <strong>{email.trim()}</strong>. Please check your
          inbox (and spam folder) and click the link to activate your Love Lasa account.
        </div>
        <Link
          href="/login"
          className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors font-sans flex items-center justify-center"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-[0.875rem]">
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
          htmlFor="reg-name"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Full Name
        </label>
        <input
          id="reg-name"
          type="text"
          required
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="reg-email"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Email Address
        </label>
        <input
          id="reg-email"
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
        <label
          htmlFor="reg-phone"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Mobile / WhatsApp Number
        </label>
        <input
          id="reg-phone"
          type="tel"
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="9876543210 or +1..."
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="reg-password"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Password
        </label>
        <input
          id="reg-password"
          type="password"
          required
          autoComplete="new-password"
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 8 characters"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="reg-confirm"
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.375rem] font-sans"
        >
          Confirm Password
        </label>
        <input
          id="reg-confirm"
          type="password"
          required
          autoComplete="new-password"
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter password"
          className="w-full h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans mt-[0.25rem]"
      >
        {submitting ? "Creating account..." : "Create Account"}
      </button>

      <p className="text-center text-fluid-xs text-[#555] pt-[0.5rem] font-sans">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-black underline underline-offset-2 hover:opacity-75"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
