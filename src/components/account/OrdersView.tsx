"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export interface OrderItemRow {
  id: string;
  product_id: string;
  title: string;
  selected_size: string;
  quantity: number;
  unit_price_inr: number;
}

export interface OrderRow {
  id: string;
  order_number: string;
  status: string;
  currency: string;
  total_inr: number;
  shipping_address: {
    fullName?: string;
    line1?: string;
    city?: string;
    state?: string;
    pincode?: string;
    phone?: string;
  };
  upi_ref?: string | null;
  tracking_number?: string | null;
  tracking_url?: string | null;
  created_at: string;
  order_items: OrderItemRow[];
}

const MUTABLE_STATUSES = new Set(["awaiting_payment", "pending_verification", "confirmed"]);

const STATUS_LABELS: Record<string, string> = {
  awaiting_payment: "Awaiting Payment",
  pending_verification: "Pending Verification",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

interface OrdersViewProps {
  userId: string;
  initialOrders: OrderRow[];
}

export function OrdersView({ userId, initialOrders }: OrdersViewProps) {
  const [orders, setOrders] = useState<OrderRow[]>(initialOrders);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCancelOrder = async (orderId: string) => {
    setError(null);
    const supabase = createClient();
    if (!supabase) return;

    setBusyId(orderId);
    const { error: cancelError } = await supabase
      .from("orders")
      .update({ status: "cancelled", updated_at: new Date().toISOString() })
      .eq("id", orderId)
      .eq("user_id", userId);

    setBusyId(null);
    if (cancelError) {
      setError(cancelError.message);
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o))
    );
  };

  if (orders.length === 0) {
    return (
      <div className="py-[4rem] text-center border border-[var(--color-border)] bg-[#f5efe4]/40 px-[1.5rem]">
        <Package className="w-[2.5rem] h-[2.5rem] text-[#999] mx-auto mb-[1rem]" strokeWidth={1.1} />
        <h2 className="text-fluid-lg font-serif font-normal text-black mb-[0.5rem]">
          No orders yet
        </h2>
        <p className="text-fluid-sm text-[#666666] max-w-[26rem] mx-auto mb-[1.5rem] font-sans">
          Once you place an order, you can track its verification, shipping status, and update delivery details here before dispatch.
        </p>
        <Link
          href="/collections/all-products"
          className="inline-flex items-center justify-center bg-black text-[#FAF6EE] px-[1.75rem] py-[0.8rem] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222] transition-colors font-sans"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-[1.25rem]">
      {error && (
        <div
          role="alert"
          className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
        >
          {error}
        </div>
      )}

      {orders.map((order) => {
        const canCancel = MUTABLE_STATUSES.has(order.status);
        const formattedTotal = new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(order.total_inr);

        return (
          <div
            key={order.id}
            className="border border-[var(--color-border)] bg-[#f5efe4]/40 p-[1.25rem] space-y-[1rem]"
          >
            <div className="flex flex-wrap items-center justify-between gap-[0.75rem] pb-[0.75rem] border-b border-[var(--color-border)]">
              <div>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="text-fluid-sm font-medium text-black font-sans hover:underline"
                >
                  Order #{order.order_number}
                </Link>
                <p className="text-fluid-2xs text-[#666666] font-sans">
                  {new Date(order.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-[0.75rem]">
                {order.status === "awaiting_payment" ? (
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="px-[0.65rem] py-[0.25rem] text-[0.6875rem] uppercase tracking-wider bg-black text-[#FAF6EE] hover:bg-[#222] transition-colors font-sans"
                  >
                    {STATUS_LABELS[order.status]} • Pay Now
                  </Link>
                ) : (
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="px-[0.6rem] py-[0.2rem] text-[0.6875rem] uppercase tracking-wider border border-black/25 bg-[var(--background)] text-black hover:border-black transition-colors font-sans"
                  >
                    {STATUS_LABELS[order.status] || order.status}
                  </Link>
                )}
                <span className="text-fluid-sm font-medium text-black font-sans">
                  {formattedTotal}
                </span>
              </div>
            </div>

            <ul className="space-y-[0.4rem] text-fluid-xs font-sans text-[#2b2b2b]">
              {order.order_items.map((item) => (
                <li key={item.id} className="flex justify-between gap-[0.5rem]">
                  <Link
                    href={`/products/${item.product_id}`}
                    className="hover:underline text-black"
                  >
                    {item.title} ({item.selected_size}) × {item.quantity}
                  </Link>
                  <span>
                    ₹{(item.unit_price_inr * item.quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-[0.75rem] pt-[0.75rem] border-t border-[var(--color-border)] text-fluid-2xs font-sans text-[#555]">
              <div>
                {order.shipping_address?.city && (
                  <span>
                    Delivering to: {order.shipping_address.fullName},{" "}
                    {order.shipping_address.city} {order.shipping_address.pincode}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-[1rem]">
                <Link
                  href={`/account/orders/${order.id}`}
                  className="underline text-black hover:opacity-75"
                >
                  {order.status === "awaiting_payment" ? "Complete Payment" : "View Details"}
                </Link>
                {order.tracking_url && (
                  <a
                    href={order.tracking_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-black"
                  >
                    Track Shipment
                  </a>
                )}
                {canCancel && (
                  <button
                    type="button"
                    disabled={busyId === order.id}
                    onClick={() => void handleCancelOrder(order.id)}
                    className="underline text-red-800 hover:opacity-75 cursor-pointer disabled:opacity-50"
                  >
                    {busyId === order.id ? "Cancelling..." : "Cancel Order"}
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
