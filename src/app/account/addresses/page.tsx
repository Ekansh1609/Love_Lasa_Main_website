import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { AccountNav } from "@/components/account/AccountNav";
import { AddressBook, type SavedAddress } from "@/components/account/AddressBook";

export const metadata: Metadata = {
  title: "Saved Addresses | Love Lasa",
  description: "Manage your Love Lasa shipping addresses and verify delivery pincodes.",
};

export default async function AccountAddressesPage() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account/addresses");
  }

  const [{ data: profile }, { data: addresses }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("addresses")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false }),
  ]);

  const defaultName =
    profile?.full_name ||
    (typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "") ||
    "";
  const defaultPhone =
    profile?.phone ||
    (typeof user.user_metadata?.phone === "string" ? user.user_metadata.phone : "") ||
    "";

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[60rem] mx-auto space-y-[1.75rem]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[1rem]">
          <div>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-tight">
              Saved Addresses
            </h1>
          </div>
          <SignOutButton />
        </div>

        <AccountNav />

        <AddressBook
          userId={user.id}
          initialAddresses={(addresses ?? []) as SavedAddress[]}
          defaultName={defaultName}
          defaultPhone={defaultPhone}
        />
      </div>
    </section>
  );
}
