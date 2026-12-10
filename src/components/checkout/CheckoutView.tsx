"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import { CheckCircle2, Copy, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { SavedAddress } from "@/components/account/AddressBook";
import { addressSchema, indianPincodeSchema, submitUtrSchema } from "@/lib/validations";

interface CheckoutViewProps {
  userEmail: string;
  initialAddresses: SavedAddress[];
  defaultName?: string;
  defaultPhone?: string;
}

interface CreatedOrderState {
  orderId: string;
  orderNumber: string;
  totalInr: number;
  merchantUpiId: string;
  merchantName: string;
  upiUri: string | null;
}

export function CheckoutView({
  userEmail,
  initialAddresses,
  defaultName = "",
  defaultPhone = "",
}: CheckoutViewProps) {
  const { items, subtotal, clearCart } = useCart();

  const defaultAddr =
    initialAddresses.find((a) => a.is_default) || initialAddresses[0] || null;

  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    defaultAddr ? defaultAddr.id : "new"
  );
  const [saveAddress, setSaveAddress] = useState(initialAddresses.length === 0);

  const [form, setForm] = useState({
    fullName: defaultName,
    phone: defaultPhone,
    line1: "",
    line2: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
    isDefault: initialAddresses.length === 0,
  });

  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submittingOrder, setSubmittingOrder] = useState(false);

  // Step 2: UPI Payment & UTR Submission
  const [createdOrder, setCreatedOrder] = useState<CreatedOrderState | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [upiRef, setUpiRef] = useState("");
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const [utrSubmitted, setUtrSubmitted] = useState(false);

  useEffect(() => {
    if (!createdOrder?.upiUri) return;
    let active = true;
    QRCode.toDataURL(createdOrder.upiUri, {
      width: 240,
      margin: 2,
      color: { dark: "#000000", light: "#FAF6EE" },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [createdOrder?.upiUri]);

  const lookupPincode = async (rawPin: string) => {
    const cleaned = rawPin.replace(/\D/g, "").slice(0, 6);
    setForm((prev) => ({ ...prev, pincode: cleaned }));
    setPincodeStatus(null);

    if (cleaned.length !== 6) return;
    if (!indianPincodeSchema.safeParse(cleaned).success) {
      setPincodeStatus("Enter a valid 6-digit Indian pincode.");
      return;
    }

    setPincodeStatus("Verifying pincode...");
    try {
      const res = await fetch(`/api/pincode/${cleaned}`);
      const data = await res.json();
      if (res.ok && data.valid) {
        setForm((prev) => ({
          ...prev,
          city: data.city || prev.city,
          state: data.state || prev.state,
          country: data.country || "India",
        }));
        setPincodeStatus(`Verified: ${data.city}, ${data.state}`);
      } else {
        setPincodeStatus(data.error || "Pincode not found.");
      }
    } catch {
      setPincodeStatus("Could not verify pincode; enter city & state manually.");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    let shippingInput: unknown;
    let shouldSave = false;

    if (selectedAddressId !== "new") {
      const chosen = initialAddresses.find((a) => a.id === selectedAddressId);
      if (!chosen) {
        setError("Please select a valid shipping address.");
        return;
      }
      shippingInput = {
        fullName: chosen.full_name,
        phone: chosen.phone,
        line1: chosen.line1,
        line2: chosen.line2 || "",
        city: chosen.city,
        state: chosen.state,
        pincode: chosen.pincode,
        country: chosen.country || "India",
        isDefault: chosen.is_default,
      };
    } else {
      shippingInput = form;
      shouldSave = saveAddress;
    }

    const parsedAddr = addressSchema.safeParse(shippingInput);
    if (!parsedAddr.success) {
      setError(parsedAddr.error.issues[0]?.message || "Please complete your shipping address.");
      return;
    }

    setSubmittingOrder(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            selectedSize: item.selectedSize || "M",
            quantity: item.quantity,
          })),
          shippingAddress: parsedAddr.data,
          saveAddress: shouldSave,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to place order.");
        setSubmittingOrder(false);
        return;
      }

      clearCart();
      setCreatedOrder(data as CreatedOrderState);
      setSubmittingOrder(false);
    } catch {
      setError("Network error while creating order. Please try again.");
      setSubmittingOrder(false);
    }
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createdOrder) return;
    setError(null);

    const parsed = submitUtrSchema.safeParse({ upiRef });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Enter a valid UPI UTR.");
      return;
    }

    setSubmittingUtr(true);
    try {
      const res = await fetch(`/api/orders/${createdOrder.orderId}/utr`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ upiRef: parsed.data.upiRef }),
      });

      const data = await res.json();
      setSubmittingUtr(false);

      if (!res.ok) {
        setError(data.error || "Could not submit UPI reference.");
        return;
      }

      setUtrSubmitted(true);
    } catch {
      setSubmittingUtr(false);
      setError("Network error while saving UTR. Please try again.");
    }
  };

  const copyUpiId = async () => {
    if (!createdOrder?.merchantUpiId) return;
    try {
      await navigator.clipboard.writeText(createdOrder.merchantUpiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  // Step 2 UI: UPI Payment & UTR Verification
  if (createdOrder) {
    const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const whatsappMsg = encodeURIComponent(
      `Hello LOVE LASA, I have placed Order #${createdOrder.orderNumber} for Rs. ${createdOrder.totalInr.toLocaleString(
        "en-IN"
      )}.${upiRef ? ` UPI UTR: ${upiRef.trim()}` : ""}`
    );
    const whatsappHref = whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${whatsappMsg}`
      : `https://wa.me/?text=${whatsappMsg}`;

    return (
      <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
        <div className="w-full max-w-[40rem] mx-auto border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.75rem] sm:p-[2.25rem] space-y-[1.5rem]">
          <div className="text-center space-y-[0.5rem]">
            <CheckCircle2 className="w-[2.25rem] h-[2.25rem] text-black mx-auto" strokeWidth={1.3} />
            <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] font-sans">
              Order #{createdOrder.orderNumber}
            </p>
            <h1 className="text-fluid-xl font-serif font-normal text-black">
              {utrSubmitted ? "Payment Reference Submitted" : "Complete Payment via UPI"}
            </h1>
            <p className="text-fluid-sm font-medium text-black font-sans">
              Amount Due: ₹{createdOrder.totalInr.toLocaleString("en-IN")}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
            >
              {error}
            </div>
          )}

          {utrSubmitted ? (
            <div className="space-y-[1rem] text-center">
              <div className="p-[1rem] border border-[var(--color-border)] bg-[var(--background)] text-fluid-xs text-[#2b2b2b] font-sans leading-[1.6]">
                Thank you. Your UPI reference (<strong>{upiRef}</strong>) has been recorded. Our
                atelier will verify your payment shortly and update your order status.
              </div>
              <div className="flex flex-col sm:flex-row gap-[0.75rem] justify-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-[0.5rem] bg-black text-[#FAF6EE] px-[1.5rem] h-[2.75rem] text-fluid-xs uppercase tracking-[0.14em] font-sans hover:bg-[#222]"
                >
                  <MessageCircle className="w-[1rem] h-[1rem]" />
                  <span>Share Screenshot on WhatsApp</span>
                </a>
                <Link
                  href="/account/orders"
                  className="inline-flex items-center justify-center border border-black text-black px-[1.5rem] h-[2.75rem] text-fluid-xs uppercase tracking-[0.14em] font-sans hover:bg-black hover:text-[#FAF6EE]"
                >
                  View My Orders
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-[1.25rem]">
              {createdOrder.merchantUpiId ? (
                <div className="p-[1.25rem] border border-[var(--color-border)] bg-[var(--background)] flex flex-col items-center gap-[1rem] text-center">
                  {qrDataUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={qrDataUrl}
                      alt={`UPI QR for Order ${createdOrder.orderNumber}`}
                      width={200}
                      height={200}
                      className="border border-[var(--color-border)]"
                    />
                  )}
                  <div className="space-y-[0.35rem]">
                    <p className="text-fluid-2xs uppercase tracking-wider text-[#666] font-sans">
                      Merchant UPI ID
                    </p>
                    <div className="inline-flex items-center gap-[0.5rem] px-[0.75rem] py-[0.35rem] border border-black/20 bg-[#f5efe4]">
                      <span className="text-fluid-xs font-medium text-black font-sans">
                        {createdOrder.merchantUpiId}
                      </span>
                      <button
                        type="button"
                        onClick={() => void copyUpiId()}
                        aria-label="Copy UPI ID"
                        className="text-black hover:opacity-70 cursor-pointer"
                      >
                        {copiedUpi ? (
                          <Check className="w-[0.9rem] h-[0.9rem]" />
                        ) : (
                          <Copy className="w-[0.9rem] h-[0.9rem]" />
                        )}
                      </button>
                    </div>
                  </div>

                  {createdOrder.upiUri && (
                    <a
                      href={createdOrder.upiUri}
                      className="w-full sm:w-auto px-[1.5rem] h-[2.5rem] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.14em] font-sans inline-flex items-center justify-center hover:bg-[#222]"
                    >
                      Open UPI App (GPay / PhonePe / Paytm)
                    </a>
                  )}
                </div>
              ) : (
                <div className="p-[1rem] border border-[var(--color-border)] bg-[var(--background)] text-fluid-xs text-[#333] font-sans leading-[1.6]">
                  Merchant UPI ID is not configured in environment variables yet. Please contact our
                  atelier on WhatsApp with Order <strong>#{createdOrder.orderNumber}</strong> to
                  complete payment.
                </div>
              )}

              <form onSubmit={handleSubmitUtr} className="space-y-[0.75rem]">
                <label
                  htmlFor="upi-utr"
                  className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] font-sans"
                >
                  Enter 12-Digit UPI UTR / Transaction ID After Paying
                </label>
                <div className="flex flex-col sm:flex-row gap-[0.75rem]">
                  <input
                    id="upi-utr"
                    type="text"
                    required
                    value={upiRef}
                    onChange={(e) => setUpiRef(e.target.value)}
                    placeholder="e.g. 412345678901"
                    className="flex-1 h-[2.625rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submittingUtr}
                    className="h-[2.625rem] px-[1.5rem] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.14em] font-medium hover:bg-[#222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
                  >
                    {submittingUtr ? "Submitting..." : "Submit UTR"}
                  </button>
                </div>
              </form>

              <div className="pt-[0.5rem] text-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fluid-xs underline text-black hover:opacity-75 font-sans"
                >
                  Or confirm directly with our atelier on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Empty Cart Guard
  if (items.length === 0) {
    return (
      <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
        <div className="w-full max-w-[34rem] mx-auto text-center border border-[var(--color-border)] bg-[#f5efe4]/50 p-[2.5rem]">
          <ShoppingBag className="w-[2.5rem] h-[2.5rem] text-[#888] mx-auto mb-[1rem]" strokeWidth={1.1} />
          <h1 className="text-fluid-xl font-serif font-normal text-black mb-[0.5rem]">
            Your cart is empty
          </h1>
          <p className="text-fluid-xs text-[#666] mb-[1.5rem] font-sans">
            Add pieces to your bag before proceeding to checkout.
          </p>
          <Link
            href="/collections/all-products"
            className="inline-flex items-center justify-center bg-black text-[#FAF6EE] px-[1.75rem] h-[2.75rem] text-fluid-xs uppercase tracking-[0.16em] font-sans hover:bg-[#222]"
          >
            Explore Collection
          </Link>
        </div>
      </section>
    );
  }

  const formattedSubtotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(subtotal);

  return (
    <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] px-[var(--fluid-gutter)]">
      <div className="w-full max-w-[66rem] mx-auto">
        <div className="pb-[1.25rem] border-b border-[var(--color-border)] mb-[2rem]">
          <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] font-sans mb-[0.3rem]">
            Checkout
          </p>
          <h1 className="text-fluid-2xl font-serif font-normal text-black">
            Shipping &amp; Payment
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-[2rem]">
          {/* Left: Verified Contact & Shipping Address */}
          <div className="lg:col-span-7 space-y-[1.5rem]">
            {error && (
              <div
                role="alert"
                className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
              >
                {error}
              </div>
            )}

            <div className="border border-[var(--color-border)] bg-[#f5efe4]/50 p-[1.25rem]">
              <p className="text-fluid-2xs uppercase tracking-[0.14em] text-[#666] font-sans mb-[0.25rem]">
                Signed In As
              </p>
              <p className="text-fluid-sm text-black font-sans">{userEmail}</p>
            </div>

            <div className="border border-[var(--color-border)] bg-[#f5efe4]/50 p-[1.5rem] space-y-[1rem]">
              <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
                Delivery Address
              </h2>

              {initialAddresses.length > 0 && (
                <div className="space-y-[0.625rem]">
                  {initialAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`flex items-start gap-[0.75rem] p-[0.875rem] border cursor-pointer font-sans text-fluid-xs ${
                        selectedAddressId === addr.id
                          ? "border-black bg-[var(--background)]"
                          : "border-[var(--color-border)] bg-transparent"
                      }`}
                    >
                      <input
                        type="radio"
                        name="savedAddress"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-[0.2rem] accent-black"
                      />
                      <div>
                        <p className="font-medium text-black">
                          {addr.full_name} {addr.is_default ? "(Default)" : ""}
                        </p>
                        <p className="text-[#444]">
                          {addr.line1}
                          {addr.line2 ? `, ${addr.line2}` : ""}, {addr.city}, {addr.state} —{" "}
                          {addr.pincode}
                        </p>
                        <p className="text-[#666]">Phone: {addr.phone}</p>
                      </div>
                    </label>
                  ))}

                  <label
                    className={`flex items-center gap-[0.75rem] p-[0.875rem] border cursor-pointer font-sans text-fluid-xs ${
                      selectedAddressId === "new"
                        ? "border-black bg-[var(--background)]"
                        : "border-[var(--color-border)] bg-transparent"
                    }`}
                  >
                    <input
                      type="radio"
                      name="savedAddress"
                      checked={selectedAddressId === "new"}
                      onChange={() => setSelectedAddressId("new")}
                      className="accent-black"
                    />
                    <span className="font-medium text-black">Use a new shipping address</span>
                  </label>
                </div>
              )}

              {selectedAddressId === "new" && (
                <div className="space-y-[0.875rem] pt-[0.25rem]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.875rem]">
                    <div>
                      <label
                        htmlFor="co-name"
                        className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                      >
                        Full Name
                      </label>
                      <input
                        id="co-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                        className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-phone"
                        className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                      >
                        Mobile / WhatsApp
                      </label>
                      <input
                        id="co-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="9876543210"
                        className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="co-line1"
                      className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                    >
                      Address Line 1
                    </label>
                    <input
                      id="co-line1"
                      type="text"
                      required
                      value={form.line1}
                      onChange={(e) => setForm((p) => ({ ...p, line1: e.target.value }))}
                      className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="co-line2"
                      className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                    >
                      Landmark / Apartment (Optional)
                    </label>
                    <input
                      id="co-line2"
                      type="text"
                      value={form.line2}
                      onChange={(e) => setForm((p) => ({ ...p, line2: e.target.value }))}
                      className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-[0.875rem]">
                    <div>
                      <label
                        htmlFor="co-pin"
                        className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                      >
                        Pincode
                      </label>
                      <input
                        id="co-pin"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={6}
                        value={form.pincode}
                        onChange={(e) => void lookupPincode(e.target.value)}
                        placeholder="110024"
                        className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                      />
                      {pincodeStatus && (
                        <p className="text-[0.6875rem] text-[#555] mt-[0.2rem] font-sans">
                          {pincodeStatus}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="co-city"
                        className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                      >
                        City
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                        className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-state"
                        className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.3rem] font-sans"
                      >
                        State
                      </label>
                      <input
                        id="co-state"
                        type="text"
                        required
                        value={form.state}
                        onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                        className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-[0.5rem] text-fluid-xs text-black font-sans cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(e) => setSaveAddress(e.target.checked)}
                      className="accent-black w-[0.95rem] h-[0.95rem]"
                    />
                    <span>Save this address to my account</span>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.5rem] space-y-[1.25rem]">
              <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
                Order Summary
              </h2>

              <div className="space-y-[0.875rem]">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-[0.75rem]">
                    <div className="relative w-[3rem] h-[3.75rem] bg-[#f4f4f4] shrink-0 overflow-hidden">
                      <Image
                        src={item.product.primaryImage}
                        alt={item.product.alt}
                        fill
                        sizes="60px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex-1 min-w-0 font-sans">
                      <p className="text-fluid-xs text-black truncate">{item.product.title}</p>
                      <p className="text-fluid-2xs text-[#666]">
                        Size {item.selectedSize || "M"} × {item.quantity}
                      </p>
                    </div>
                    <p className="text-fluid-xs text-black font-sans shrink-0">
                      ₹{(item.product.priceNumber * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--color-border)] pt-[1rem] space-y-[0.5rem] font-sans text-fluid-xs">
                <div className="flex justify-between text-[#555]">
                  <span>Shipping</span>
                  <span>Complimentary</span>
                </div>
                <div className="flex justify-between items-baseline text-black pt-[0.25rem]">
                  <span className="uppercase tracking-wider font-medium">Total (INR)</span>
                  <span className="text-fluid-lg font-bold">{formattedSubtotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submittingOrder}
                className="w-full h-[var(--fluid-input-h)] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
              >
                {submittingOrder ? "Creating Order..." : "Proceed to UPI Payment"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
