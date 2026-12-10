import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import type { SavedAddress } from "@/components/account/AddressBook";

export const metadata: Metadata = {
  title: "Checkout | Love Lasa",
  description: "Complete your Love Lasa order with verified delivery and UPI payment.",
};

export default async function CheckoutPage() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login?next=/checkout");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/checkout");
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
    <CheckoutView
      userEmail={user.email || ""}
      initialAddresses={(addresses ?? []) as SavedAddress[]}
      defaultName={defaultName}
      defaultPhone={defaultPhone}
    />
  );
}
