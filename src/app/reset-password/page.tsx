import React from "react";
import type { Metadata } from "next";
import { AuthLayoutShell } from "@/components/auth/AuthLayoutShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Set New Password | Love Lasa",
  description: "Choose a new password for your Love Lasa account.",
};

export default function ResetPasswordPage() {
  return (
    <AuthLayoutShell
      title="Set New Password"
      subtitle="Choose a new password for your Love Lasa account."
    >
      <ResetPasswordForm />
    </AuthLayoutShell>
  );
}
