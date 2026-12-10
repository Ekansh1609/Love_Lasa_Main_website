import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLayoutShell } from "@/components/auth/AuthLayoutShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Love Lasa",
  description: "Sign in to access your Love Lasa wishlist, saved addresses, and orders.",
};

export default function LoginPage() {
  return (
    <AuthLayoutShell
      title="Sign In"
      subtitle="Access your saved pieces, addresses, and order updates."
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthLayoutShell>
  );
}
