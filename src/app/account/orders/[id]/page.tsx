import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { AccountNav } from "@/components/account/AccountNav";
import { OrderPaymentResume } from "@/components/account/OrderPaymentResume";
import type { OrderRow } from "@/components/account/OrdersView";

const STATUS_LABELS: Record<string, string> = {
  awaiting_payment: "Awaiting Payment",
  pending_verification: "Pending Verification",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const metadata: Metadata = {
  title: "Order Details | Love Lasa",
  description: "View your Love Lasa order items, delivery details, and UPI payment status.",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  if (!supabase) {
    redirect(`/login?next=/account/orders/${id}`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/account/orders/${id}`);
  }

  const { data: orderData } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!orderData) {
    notFound();
  }

  const order = orderData as OrderRow;
  const showPaymentBox =
    order.status === "awaiting_payment" || order.status === "pending_verification";

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[60rem] mx-auto space-y-[1.75rem]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[1rem]">
          <div>
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-[0.35rem] text-fluid-2xs uppercase tracking-[0.14em] text-[#555] hover:text-black mb-[0.5rem] font-sans"
            >
              <ArrowLeft className="w-[0.85rem] h-[0.85rem]" />
              <span>Back to Orders</span>
            </Link>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-tight">
              Order #{order.order_number}
            </h1>
          </div>
          <SignOutButton />
        </div>

        <AccountNav />

        {showPaymentBox && (
          <OrderPaymentResume
            orderId={order.id}
            orderNumber={order.order_number}
            totalInr={order.total_inr}
            initialStatus={order.status}
            initialUpiRef={order.upi_ref}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-[1.5rem]">
          {/* Order Items (Clickable -> /products/[slug]) */}
          <div className="md:col-span-7 border border-[var(--color-border)] bg-[#f5efe4]/40 p-[1.25rem] space-y-[1rem]">
            <div className="flex items-center justify-between pb-[0.75rem] border-b border-[var(--color-border)]">
              <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
                Items
              </h2>
              <span className="px-[0.6rem] py-[0.2rem] text-[0.6875rem] uppercase tracking-wider border border-black/25 bg-[var(--background)] text-black font-sans">
                {STATUS_LABELS[order.status] || order.status}
              </span>
            </div>

            <ul className="space-y-[0.75rem]">
              {order.order_items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-[0.75rem] text-fluid-xs font-sans pb-[0.625rem] border-b border-[var(--color-border)]/60 last:border-0 last:pb-0"
                >
                  <div>
                    <Link
                      href={`/products/${item.product_id}`}
                      className="text-black hover:underline font-medium"
                    >
                      {item.title}
                    </Link>
                    <p className="text-fluid-2xs text-[#666] mt-[0.15rem]">
                      Size {item.selected_size} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-black shrink-0">
                    ₹{(item.unit_price_inr * item.quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-[0.75rem] border-t border-[var(--color-border)] flex justify-between items-baseline font-sans text-fluid-sm">
              <span className="uppercase tracking-wider text-black">Total</span>
              <span className="font-bold text-black">
                ₹{order.total_inr.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {/* Delivery & Order Info */}
          <div className="md:col-span-5 border border-[var(--color-border)] bg-[#f5efe4]/40 p-[1.25rem] space-y-[1rem] text-fluid-xs font-sans">
            <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-medium pb-[0.75rem] border-b border-[var(--color-border)]">
              Delivery Details
            </h2>
            <div className="space-y-[0.3rem] text-[#2b2b2b]">
              <p className="font-medium text-black">{order.shipping_address?.fullName}</p>
              <p>{order.shipping_address?.line1}</p>
              <p>
                {order.shipping_address?.city}, {order.shipping_address?.state}{" "}
                {order.shipping_address?.pincode}
              </p>
              {order.shipping_address?.phone && (
                <p className="text-[#555]">Phone: {order.shipping_address.phone}</p>
              )}
            </div>

            {order.upi_ref && (
              <div className="pt-[0.75rem] border-t border-[var(--color-border)]">
                <p className="text-fluid-2xs uppercase tracking-wider text-[#666] mb-[0.2rem]">
                  Submitted UPI Reference
                </p>
                <p className="text-black font-medium">{order.upi_ref}</p>
              </div>
            )}

            {order.tracking_url && (
              <div className="pt-[0.75rem] border-t border-[var(--color-border)]">
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block underline text-black font-medium"
                >
                  Track Shipment {order.tracking_number ? `(${order.tracking_number})` : ""}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
