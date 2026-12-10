import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { AccountNav } from "@/components/account/AccountNav";
import { ProfileForm } from "@/components/account/ProfileForm";

export const metadata: Metadata = {
  title: "My Account | Love Lasa",
  description: "Manage your Love Lasa profile, saved addresses, wishlist, and orders.",
};

export default async function AccountPage() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, email")
    .eq("id", user.id)
    .maybeSingle();

  const displayName =
    profile?.full_name ||
    (typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "") ||
    "Love Lasa Client";
  const displayPhone =
    profile?.phone ||
    (typeof user.user_metadata?.phone === "string" ? user.user_metadata.phone : "") ||
    "";
  const isVerified = Boolean(user.email_confirmed_at);

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[60rem] mx-auto space-y-[1.75rem]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[1rem]">
          <div>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-tight">
              Welcome, {displayName}
            </h1>
          </div>
          <SignOutButton />
        </div>

        <AccountNav />

        <ProfileForm
          userId={user.id}
          email={user.email || ""}
          isVerified={isVerified}
          initialFullName={displayName}
          initialPhone={displayPhone}
        />
      </div>
    </section>
  );
}
