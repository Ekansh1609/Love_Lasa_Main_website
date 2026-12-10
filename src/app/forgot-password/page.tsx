import React from "react";
import type { Metadata } from "next";
import { AuthLayoutShell } from "@/components/auth/AuthLayoutShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | Love Lasa",
  description: "Request a password reset link for your Love Lasa account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayoutShell
      title="Forgot Password"
      subtitle="Enter your email address and we will send you a link to reset your password."
    >
      <ForgotPasswordForm />
    </AuthLayoutShell>
  );
}
