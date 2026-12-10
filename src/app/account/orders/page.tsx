import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { AccountNav } from "@/components/account/AccountNav";
import { OrdersView, type OrderRow } from "@/components/account/OrdersView";

export const metadata: Metadata = {
  title: "My Orders | Love Lasa",
  description: "View your Love Lasa orders, tracking updates, and cancellation options.",
};

export default async function AccountOrdersPage() {
  const supabase = await createClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account/orders");
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[60rem] mx-auto space-y-[1.75rem]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[1rem]">
          <div>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-tight">
              Orders
            </h1>
          </div>
          <SignOutButton />
        </div>

        <AccountNav />

        <OrdersView userId={user.id} initialOrders={(orders ?? []) as OrderRow[]} />
      </div>
    </section>
  );
}
