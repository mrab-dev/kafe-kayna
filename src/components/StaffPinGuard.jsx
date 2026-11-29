"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Lock, ArrowLeft, ShieldCheck } from "lucide-react";

const SESSION_KEY = "cafe_kayna_staff_unlocked";
const DEFAULT_PIN = process.env.NEXT_PUBLIC_STAFF_PIN || "2026";

export default function StaffPinGuard({ areaName = "Staff Area", children }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (sessionStorage.getItem(SESSION_KEY) === "true") {
        setIsUnlocked(true);
      }
    }
  }, []);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === DEFAULT_PIN) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setIsUnlocked(true);
      setErrorMsg("");
      setPinInput("");
    } else {
      setErrorMsg("Incorrect staff PIN. Please try again.");
      setPinInput("");
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsUnlocked(false);
  };

  if (isUnlocked) {
    return (
      <div className="relative">
        <div className="bg-stone-900 text-stone-300 border-b border-stone-800 px-4 sm:px-8 py-2 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" /> {areaName} Unlocked
          </span>
          <button
            type="button"
            onClick={handleLock}
            className="text-stone-400 hover:text-white underline cursor-pointer"
          >
            Lock Screen
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#141210] text-[#FAF8F5] flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-[#1E1B18] border border-stone-800 rounded-3xl p-7 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[var(--brand-accent)]/20 text-[var(--brand-accent-soft)] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400">
            CAFE KAYNA Staff Access
          </p>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Unlock {areaName}
          </h1>
          <p className="text-xs text-stone-400">
            Enter your 4-digit staff passcode to continue.
          </p>
        </div>

        <form onSubmit={handleUnlock} className="space-y-4">
          <input
            type="password"
            inputMode="numeric"
            maxLength={8}
            autoFocus
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder="Enter PIN Here"
            className="w-full bg-[#141210] border border-stone-700 focus:border-[var(--brand-accent)] rounded-xl px-4 py-3 text-center text-lg tracking-[0.3em] text-white focus:outline-none"
          />

          {errorMsg && (
            <p className="text-xs text-rose-400 text-center font-medium">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[var(--brand-accent)] hover:opacity-95 text-white font-semibold py-3 rounded-full text-sm transition cursor-pointer"
          >
            Unlock {areaName}
          </button>
        </form>

        <div className="pt-2 border-t border-stone-800 text-center">
          <Link
            href="/?table=01"
            className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to CAFE KAYNA Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
