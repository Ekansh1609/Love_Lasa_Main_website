"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { profileUpdateSchema } from "@/lib/validations";
import { useAuth } from "@/context/AuthContext";

interface ProfileFormProps {
  userId: string;
  email: string;
  isVerified: boolean;
  initialFullName: string;
  initialPhone: string;
}

export function ProfileForm({
  userId,
  email,
  isVerified,
  initialFullName,
  initialPhone,
}: ProfileFormProps) {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [fullName, setFullName] = useState(initialFullName);
  const [phone, setPhone] = useState(initialPhone);
  const [profileStatus, setProfileStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileStatus(null);

    const parsed = profileUpdateSchema.safeParse({ fullName, phone });
    if (!parsed.success) {
      setProfileStatus({
        type: "error",
        message: parsed.error.issues[0]?.message || "Please check your profile details.",
      });
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setProfileStatus({ type: "error", message: "Service is unavailable." });
      return;
    }

    setSavingProfile(true);
    const { error: dbError } = await supabase
      .from("profiles")
      .update({
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (dbError) {
      setSavingProfile(false);
      setProfileStatus({ type: "error", message: dbError.message });
      return;
    }

    await supabase.auth.updateUser({
      data: {
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
      },
    });

    await refreshUser();
    setSavingProfile(false);
    setPhone(parsed.data.phone);
    setProfileStatus({ type: "success", message: "Profile details updated." });
    router.refresh();
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword.length < 8) {
      setPasswordStatus({
        type: "error",
        message: "New password must be at least 8 characters.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: "error", message: "Passwords do not match." });
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setPasswordStatus({ type: "error", message: "Service is unavailable." });
      return;
    }

    setSavingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSavingPassword(false);

    if (error) {
      setPasswordStatus({ type: "error", message: error.message });
      return;
    }

    setNewPassword("");
    setConfirmPassword("");
    setPasswordStatus({ type: "success", message: "Password updated successfully." });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1.5rem]">
      {/* Profile Details Form */}
      <form
        onSubmit={handleProfileSubmit}
        className="border border-[var(--color-border)] bg-[#f5efe4]/50 p-[1.5rem] space-y-[1rem]"
      >
        <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
          Personal Information
        </h2>

        {profileStatus && (
          <div
            role="status"
            className={`p-[0.75rem] border text-fluid-xs font-sans ${
              profileStatus.type === "error"
                ? "border-red-800/30 bg-red-50/70 text-red-900"
                : "border-[var(--color-border)] bg-[var(--background)] text-black"
            }`}
          >
            {profileStatus.message}
          </div>
        )}

        <div>
          <label
            htmlFor="prof-email"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#555] mb-[0.35rem] font-sans"
          >
            Email Address{" "}
            <span className="ml-[0.35rem] px-[0.4rem] py-[0.1rem] text-[0.625rem] border border-[var(--color-border)] bg-[var(--background)] text-black">
              {isVerified ? "Verified" : "Unverified"}
            </span>
          </label>
          <input
            id="prof-email"
            type="email"
            value={email}
            disabled
            className="w-full h-[2.5rem] px-[0.875rem] border border-black/15 bg-[#EFE9DC]/60 text-[#555] text-fluid-sm font-sans cursor-not-allowed"
          />
        </div>

        <div>
          <label
            htmlFor="prof-name"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
          >
            Full Name
          </label>
          <input
            id="prof-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="prof-phone"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
          >
            Mobile / WhatsApp Number
          </label>
          <input
            id="prof-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210 or +1..."
            className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={savingProfile}
          className="w-full h-[2.625rem] bg-black text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-60 font-sans"
        >
          {savingProfile ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {/* Change Password Form */}
      <form
        onSubmit={handlePasswordSubmit}
        className="border border-[var(--color-border)] bg-[#f5efe4]/50 p-[1.5rem] space-y-[1rem]"
      >
        <h2 className="text-fluid-sm uppercase tracking-[0.14em] text-black font-sans font-medium">
          Change Password
        </h2>

        {passwordStatus && (
          <div
            role="status"
            className={`p-[0.75rem] border text-fluid-xs font-sans ${
              passwordStatus.type === "error"
                ? "border-red-800/30 bg-red-50/70 text-red-900"
                : "border-[var(--color-border)] bg-[var(--background)] text-black"
            }`}
          >
            {passwordStatus.message}
          </div>
        )}

        <div>
          <label
            htmlFor="new-pw"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
          >
            New Password
          </label>
          <input
            id="new-pw"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="confirm-pw"
            className="block text-fluid-2xs uppercase tracking-[0.12em] text-[#444] mb-[0.35rem] font-sans"
          >
            Confirm New Password
          </label>
          <input
            id="confirm-pw"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            className="w-full h-[2.5rem] px-[0.875rem] border border-black/30 bg-[var(--background)] text-black text-fluid-sm font-sans focus:border-black focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={savingPassword}
          className="w-full h-[2.625rem] border border-black text-black hover:bg-black hover:text-[#FAF6EE] text-fluid-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer disabled:opacity-60 font-sans"
        >
          {savingPassword ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
