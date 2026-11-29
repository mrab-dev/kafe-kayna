"use client";

import { ShoppingBag, MapPin } from "lucide-react";

export default function Navbar({ tableNumber, onChangeTable, cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-40 bg-[var(--brand-bg)]/90 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="CAFE KAYNA Logo"
            className="h-9 sm:h-10 w-auto object-contain"
          />
          <span
            className="text-xl sm:text-2xl font-bold tracking-[0.16em] text-[var(--brand-primary)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            CAFE KAYNA
          </span>
          <span className="hidden md:inline-block text-xs uppercase tracking-widest text-stone-400 border-l border-stone-300 pl-3">
            Roastery & Kitchen
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onChangeTable}
            title="Tap to update table number"
            className="flex items-center gap-1.5 bg-stone-200/70 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
            <span>Table {tableNumber}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-[var(--brand-primary)] hover:opacity-90 text-[var(--brand-bg)] px-4 py-2 rounded-full text-sm font-medium transition shadow-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Tray</span>
            {cartCount > 0 && (
              <span className="bg-[var(--brand-accent)] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
