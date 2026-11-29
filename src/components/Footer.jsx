"use client";

import Link from "next/link";
import { Clock, MapPin, ChefHat, Settings, QrCode } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--brand-primary)] text-[var(--brand-bg)] border-t border-stone-800 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="CAFE KAYNA Logo"
                className="h-10 w-auto object-contain rounded-md"
              />
              <span
                className="text-xl font-bold tracking-[0.18em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                CAFE KAYNA
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs">
              Specialty roastery, ceremonial matcha, and freshly baked viennoiserie—crafted to order and served right to your table.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--brand-accent-soft)]">
              Visit Us
            </h3>
            <div className="space-y-3 text-sm text-stone-300">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">Opening Hours</p>
                  <p className="text-xs text-stone-400 mt-0.5">Mon – Fri: 8:00 AM – 10:30 PM</p>
                  <p className="text-xs text-stone-400">Sat – Sun: 8:00 AM – 11:30 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">Location</p>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Ground Floor, Heritage Arcade, Linking Road, Bandra West, Mumbai 400050
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--brand-accent-soft)]">
              Staff & Table Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/kitchen"
                  className="inline-flex items-center gap-2 text-stone-300 hover:text-white transition"
                >
                  <ChefHat className="w-4 h-4 text-[var(--brand-accent)]" />
                  <span>Kitchen & Barista Display</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 text-stone-300 hover:text-white transition"
                >
                  <Settings className="w-4 h-4 text-[var(--brand-accent)]" />
                  <span>Admin Menu Manager</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/qr-codes"
                  className="inline-flex items-center gap-2 text-stone-300 hover:text-white transition"
                >
                  <QrCode className="w-4 h-4 text-[var(--brand-accent)]" />
                  <span>Table QR Tent Cards</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} CAFE KAYNA. All rights reserved.</p>
          <p>Scan • Order • Savor at Your Table</p>
        </div>
      </div>
    </footer>
  );
}
