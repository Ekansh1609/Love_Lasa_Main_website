"use client";

import React, { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { addressSchema, indianPincodeSchema } from "@/lib/validations";

export interface SavedAddress {
  id: string;
  full_name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  is_default: boolean;
}

interface AddressBookProps {
  userId: string;
  initialAddresses: SavedAddress[];
  defaultName?: string;
  defaultPhone?: string;
}

interface AddressFormState {
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  pincode: string;
  city: string;
  state: string;
  country: string;
  isDefault: boolean;
}

export function AddressBook({
  userId,
  initialAddresses,
  defaultName = "",
  defaultPhone = "",
}: AddressBookProps) {
  const [addresses, setAddresses] = useState<SavedAddress[]>(initialAddresses);
  const [isFormOpen, setIsFormOpen] = useState(initialAddresses.length === 0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  const emptyForm = (): AddressFormState => ({
    fullName: defaultName,
    phone: defaultPhone,
    line1: "",
    line2: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
    isDefault: addresses.length === 0,
  });

  const [form, setForm] = useState<AddressFormState>(emptyForm);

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
      setPincodeStatus("Could not auto-verify pincode; enter city & state manually.");
    }
  };

  const openNewForm = () => {
    setEditingId(null);
    setError(null);
    setPincodeStatus(null);
    setForm(emptyForm());
    setIsFormOpen(true);
  };

  const openEditForm = (addr: SavedAddress) => {
    setEditingId(addr.id);
    setError(null);
    setPincodeStatus(null);
    setForm({
      fullName: addr.full_name,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2 || "",
      pincode: addr.pincode,
      city: addr.city,
      state: addr.state,
      country: addr.country || "India",
      isDefault: addr.is_default,
    });
    setIsFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = addressSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your address fields.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Service is unavailable.");
      return;
    }

    setSubmitting(true);

    if (parsed.data.isDefault) {
      await supabase
        .from("addresses")
        .update({ is_default: false })
        .eq("user_id", userId);
    }

    const payload = {
      user_id: userId,
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      line1: parsed.data.line1,
      line2: parsed.data.line2,
      city: parsed.data.city,
      state: parsed.data.state,
      pincode: parsed.data.pincode,
      country: parsed.data.country,
      is_default: parsed.data.isDefault,
      updated_at: new Date().toISOString(),
    };

    if (editingId) {
      const { data, error: updateError } = await supabase
        .from("addresses")
        .update(payload)
        .eq("id", editingId)
        .eq("user_id", userId)
        .select("*")
        .single();

      setSubmitting(false);
      if (updateError || !data) {
        setError(updateError?.message || "Failed to update address.");
        return;
      }

      setAddresses((prev) =>
        prev.map((item) => {
          if (item.id === editingId) return data as SavedAddress;
          return parsed.data.isDefault ? { ...item, is_default: false } : item;
        })
      );
    } else {
      const { data, error: insertError } = await supabase
        .from("addresses")
        .insert(payload)
        .select("*")
        .single();

      setSubmitting(false);
      if (insertError || !data) {
        setError(insertError?.message || "Failed to save address.");
        return;
      }

      setAddresses((prev) => {
        const normalized = parsed.data.isDefault
          ? prev.map((item) => ({ ...item, is_default: false }))
          : prev;
        return [data as SavedAddress, ...normalized];
      });
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;

    const previous = addresses;
    setAddresses((prev) => prev.filter((item) => item.id !== id));

    const { error: delError } = await supabase
      .from("addresses")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (delError) {
      setAddresses(previous);
      setError(delError.message);
    }
  };

  const handleSetDefault = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;

    await supabase
      .from("addresses")
      .update({ is_default: false })
      .eq("user_id", userId);

    const { error: setError } = await supabase
      .from("addresses")
      .update({ is_default: true })
      .eq("id", id)
      .eq("user_id", userId);

    if (!setError) {
      setAddresses((prev) =>
        prev.map((item) => ({ ...item, is_default: item.id === id }))
      );
    }
  };

  return (
    <div className="space-y-[1.5rem]">
      <div className="flex items-center justify-between">
        <p className="text-fluid-xs text-[#666666] font-sans">
          {addresses.length} saved {addresses.length === 1 ? "address" : "addresses"}
        </p>
        {!isFormOpen && (
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex items-center gap-[0.4rem] bg-black text-[#FAF6EE] px-[1rem] py-[0.55rem] text-fluid-2xs uppercase tracking-[0.14em] cursor-pointer hover:bg-[#222] transition-colors font-sans"
          >
            <Plus className="w-[0.9rem] h-[0.9rem]" />
            <span>Add New Address</span>
          </button>
        )}
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleSave}
          className="border border-[var(--color-border)] bg-[#f5efe4]/60 p-[1.5rem] space-y-[1rem]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
              {editingId ? "Edit Address" : "Add Shipping Address"}
            </h2>
            {addresses.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setEditingId(null);
                }}
                className="text-fluid-2xs underline text-[#555] hover:text-black cursor-pointer font-sans"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="p-[0.75rem] border border-red-800/30 bg-red-50/70 text-red-900 text-fluid-xs font-sans"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1rem]">
            <div>
              <label
                htmlFor="addr-name"
                className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
              >
                Recipient Full Name
              </label>
              <input
                id="addr-name"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="addr-phone"
                className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
              >
                Mobile / WhatsApp Number
              </label>
              <input
                id="addr-phone"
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
              htmlFor="addr-line1"
              className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
            >
              Flat / House No., Building, Street
            </label>
            <input
              id="addr-line1"
              type="text"
              required
              value={form.line1}
              onChange={(e) => setForm((p) => ({ ...p, line1: e.target.value }))}
              className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="addr-line2"
              className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
            >
              Apartment / Landmark (Optional)
            </label>
            <input
              id="addr-line2"
              type="text"
              value={form.line2}
              onChange={(e) => setForm((p) => ({ ...p, line2: e.target.value }))}
              className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[1rem]">
            <div>
              <label
                htmlFor="addr-pincode"
                className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
              >
                Pincode (6 Digits)
              </label>
              <input
                id="addr-pincode"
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
                <p className="text-[0.6875rem] text-[#555] mt-[0.25rem] font-sans">
                  {pincodeStatus}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="addr-city"
                className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
              >
                City
              </label>
              <input
                id="addr-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="addr-state"
                className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
              >
                State
              </label>
              <input
                id="addr-state"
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
              checked={form.isDefault}
              onChange={(e) => setForm((p) => ({ ...p, isDefault: e.target.checked }))}
              className="accent-black w-[0.95rem] h-[0.95rem]"
            />
            <span>Set as default shipping address</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-[2rem] h-[2.625rem] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
          >
            {submitting ? "Saving..." : editingId ? "Update Address" : "Save Address"}
          </button>
        </form>
      )}

      {addresses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1rem]">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="border border-[var(--color-border)] bg-[#f5efe4]/35 p-[1.25rem] flex flex-col justify-between gap-[1rem]"
            >
              <div className="space-y-[0.3rem] text-fluid-xs font-sans text-[#2b2b2b]">
                <div className="flex items-center justify-between gap-[0.5rem]">
                  <p className="text-fluid-sm font-medium text-black flex items-center gap-[0.35rem]">
                    <MapPin className="w-[0.9rem] h-[0.9rem]" />
                    <span>{addr.full_name}</span>
                  </p>
                  {addr.is_default && (
                    <span className="inline-flex items-center gap-[0.25rem] px-[0.45rem] py-[0.12rem] text-[0.625rem] uppercase tracking-wider bg-black text-[#FAF6EE]">
                      <CheckCircle2 className="w-[0.7rem] h-[0.7rem]" />
                      Default
                    </span>
                  )}
                </div>
                <p>{addr.line1}</p>
                {addr.line2 && <p>{addr.line2}</p>}
                <p>
                  {addr.city}, {addr.state} — {addr.pincode}
                </p>
                <p className="text-[#555]">Phone: {addr.phone}</p>
              </div>

              <div className="flex items-center justify-between pt-[0.75rem] border-t border-[var(--color-border)] text-fluid-2xs font-sans">
                {!addr.is_default ? (
                  <button
                    type="button"
                    onClick={() => void handleSetDefault(addr.id)}
                    className="underline underline-offset-2 text-black hover:opacity-75 cursor-pointer"
                  >
                    Set as default
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-[0.75rem]">
                  <button
                    type="button"
                    onClick={() => openEditForm(addr)}
                    className="inline-flex items-center gap-[0.25rem] text-[#444] hover:text-black cursor-pointer"
                  >
                    <Pencil className="w-[0.8rem] h-[0.8rem]" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(addr.id)}
                    className="inline-flex items-center gap-[0.25rem] text-[#666] hover:text-red-800 cursor-pointer"
                  >
                    <Trash2 className="w-[0.8rem] h-[0.8rem]" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
