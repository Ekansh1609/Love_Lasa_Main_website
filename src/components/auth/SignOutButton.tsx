"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export function SignOutButton() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={signingOut}
      className="border border-black px-[1.25rem] py-[0.55rem] text-fluid-2xs uppercase tracking-[0.14em] text-black hover:bg-black hover:text-[#FAF6EE] transition-colors cursor-pointer disabled:opacity-60 font-sans"
    >
      {signingOut ? "Signing out..." : "Sign Out"}
    </button>
  );
}
