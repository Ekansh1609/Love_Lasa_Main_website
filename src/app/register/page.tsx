import React from "react";
import type { Metadata } from "next";
import { AuthLayoutShell } from "@/components/auth/AuthLayoutShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | Love Lasa",
  description: "Create your Love Lasa account to save your wishlist and shipping addresses.",
};

export default function RegisterPage() {
  return (
    <AuthLayoutShell
      title="Create Account"
      subtitle="Join Love Lasa to curate your wishlist and manage deliveries."
    >
      <RegisterForm />
    </AuthLayoutShell>
  );
}
