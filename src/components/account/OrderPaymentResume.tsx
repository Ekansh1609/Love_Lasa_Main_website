"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { Copy, Check, MessageCircle, CheckCircle2 } from "lucide-react";
import { submitUtrSchema } from "@/lib/validations";

interface OrderPaymentResumeProps {
  orderId: string;
  orderNumber: string;
  totalInr: number;
  initialStatus: string;
  initialUpiRef?: string | null;
}

export function OrderPaymentResume({
  orderId,
  orderNumber,
  totalInr,
  initialStatus,
  initialUpiRef,
}: OrderPaymentResumeProps) {
  const router = useRouter();
  const merchantUpiId = process.env.NEXT_PUBLIC_MERCHANT_UPI_ID?.trim() || "";
  const merchantName = process.env.NEXT_PUBLIC_MERCHANT_NAME?.trim() || "LOVE LASA";
  const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

  const upiUri = merchantUpiId
    ? `upi://pay?pa=${encodeURIComponent(merchantUpiId)}&pn=${encodeURIComponent(
        merchantName
      )}&am=${totalInr}&cu=INR&tn=${encodeURIComponent(orderNumber)}`
    : null;

  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [upiRef, setUpiRef] = useState(initialUpiRef || "");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(
    initialStatus === "pending_verification" && Boolean(initialUpiRef)
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!upiUri || submitted) return;
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 220,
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
  }, [upiUri, submitted]);

  const copyUpiId = async () => {
    if (!merchantUpiId) return;
    try {
      await navigator.clipboard.writeText(merchantUpiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = submitUtrSchema.safeParse({ upiRef });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Enter a valid UPI UTR.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/orders/${orderId}/utr`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ upiRef: parsed.data.upiRef }),
      });

      const data = await res.json();
      setSubmitting(false);

      if (!res.ok) {
        setError(data.error || "Could not submit UPI reference.");
        return;
      }

      setSubmitted(true);
      router.refresh();
    } catch {
      setSubmitting(false);
      setError("Network error while saving UTR. Please try again.");
    }
  };

  const whatsappMsg = encodeURIComponent(
    `Hello LOVE LASA, regarding Order #${orderNumber} for Rs. ${totalInr.toLocaleString("en-IN")}.${
      upiRef.trim() ? ` UPI UTR: ${upiRef.trim()}` : ""
    }`
  );
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${whatsappMsg}`
    : `https://wa.me/?text=${whatsappMsg}`;

  if (submitted) {
    return (
      <div className="border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.25rem] space-y-[0.875rem]">
        <div className="flex items-center gap-[0.5rem] text-black font-sans text-fluid-sm font-medium">
          <CheckCircle2 className="w-[1.1rem] h-[1.1rem]" strokeWidth={1.5} />
          <span>Payment Reference Submitted ({upiRef})</span>
        </div>
        <p className="text-fluid-xs text-[#444] font-sans leading-[1.6]">
          Our atelier will verify your payment shortly and update your order status.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-[0.5rem] bg-black text-[#FAF6EE] px-[1.25rem] h-[2.5rem] text-fluid-2xs uppercase tracking-[0.14em] font-sans hover:bg-[#222]"
        >
          <MessageCircle className="w-[0.95rem] h-[0.95rem]" />
          <span>Share Screenshot on WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <div className="border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.5rem] space-y-[1.25rem]">
      <div>
        <p className="text-fluid-2xs uppercase tracking-[0.18em] text-[#666] font-sans mb-[0.25rem]">
          Complete Payment
        </p>
        <h2 className="text-fluid-lg font-serif font-normal text-black">
          Pay ₹{totalInr.toLocaleString("en-IN")} via UPI
        </h2>
      </div>

      {error && (
        <div
          role="alert"
          className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
        >
          {error}
        </div>
      )}

      {merchantUpiId ? (
        <div className="p-[1.25rem] border border-[var(--color-border)] bg-[var(--background)] flex flex-col sm:flex-row items-center gap-[1.25rem]">
          {qrDataUrl && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={qrDataUrl}
              alt={`UPI QR for Order ${orderNumber}`}
              width={160}
              height={160}
              className="border border-[var(--color-border)] shrink-0"
            />
          )}
          <div className="space-y-[0.75rem] text-center sm:text-left">
            <div>
              <p className="text-fluid-2xs uppercase tracking-wider text-[#666] font-sans mb-[0.25rem]">
                Merchant UPI ID
              </p>
              <div className="inline-flex items-center gap-[0.5rem] px-[0.75rem] py-[0.35rem] border border-black/20 bg-[#f5efe4]">
                <span className="text-fluid-xs font-medium text-black font-sans">
                  {merchantUpiId}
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

            {upiUri && (
              <a
                href={upiUri}
                className="inline-flex items-center justify-center px-[1.25rem] h-[2.5rem] bg-black text-[#FAF6EE] text-fluid-2xs uppercase tracking-[0.14em] font-sans hover:bg-[#222]"
              >
                Open UPI App (GPay / PhonePe / Paytm)
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="p-[1rem] border border-[var(--color-border)] bg-[var(--background)] text-fluid-xs text-[#333] font-sans leading-[1.6]">
          Merchant UPI ID is not configured yet. Please confirm payment for Order{" "}
          <strong>#{orderNumber}</strong> directly with our atelier on WhatsApp.
        </div>
      )}

      <form onSubmit={handleSubmitUtr} className="space-y-[0.625rem]">
        <label
          htmlFor={`utr-${orderId}`}
          className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] font-sans"
        >
          Enter 12-Digit UPI UTR / Transaction ID
        </label>
        <div className="flex flex-col sm:flex-row gap-[0.75rem]">
          <input
            id={`utr-${orderId}`}
            type="text"
            required
            value={upiRef}
            onChange={(e) => setUpiRef(e.target.value)}
            placeholder="e.g. 412345678901"
            className="flex-1 h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="h-[2.5rem] px-[1.5rem] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.14em] font-medium hover:bg-[#222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
          >
            {submitting ? "Submitting..." : "Submit UTR"}
          </button>
        </div>
      </form>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-[0.4rem] text-fluid-xs underline text-black hover:opacity-75 font-sans"
      >
        <MessageCircle className="w-[0.9rem] h-[0.9rem]" />
        <span>Need help? Share on WhatsApp</span>
      </a>
    </div>
  );
}
