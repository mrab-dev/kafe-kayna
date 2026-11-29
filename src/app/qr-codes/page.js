"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Printer, ArrowLeft } from "lucide-react";

const TABLES = ["01", "02", "03", "04", "05", "06", "07", "08"];

export default function TableQRCodesPage() {
  const [baseUrl, setBaseUrl] = useState("https://cafekayna.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] p-6 sm:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-8">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              CAFE KAYNA — Table QR Tent Cards
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Print and place these QR cards on each table for instant scan-to-order.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/kitchen"
              className="flex items-center gap-1.5 text-xs font-semibold bg-stone-200 hover:bg-stone-300 px-4 py-2.5 rounded-full transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kitchen View
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print QR Cards
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TABLES.map((table) => {
            const targetUrl = `${baseUrl}/?table=${table}`;
            const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
              targetUrl
            )}`;

            return (
              <div
                key={table}
                className="bg-white border-2 border-stone-900 rounded-3xl p-6 text-center flex flex-col items-center justify-between shadow-xs break-inside-avoid"
              >
                <div className="flex flex-col items-center">
                  <img
                    src="/logo.png"
                    alt="CAFE KAYNA Logo"
                    className="h-10 w-auto object-contain mb-2"
                  />
                  <p
                    className="text-lg font-bold tracking-[0.18em] text-[#1C1917]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    CAFE KAYNA
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-stone-400 mt-0.5">
                    Scan to View Menu & Order
                  </p>
                </div>

                <div className="my-5 p-3 bg-[#FAF8F5] rounded-2xl border border-stone-200">
                  <img
                    src={qrImageUrl}
                    alt={`CAFE KAYNA Table ${table} QR Code`}
                    className="w-40 h-40 object-contain"
                  />
                </div>

                <div>
                  <span className="inline-block bg-[#1C1917] text-[#FAF8F5] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Table {table}
                  </span>
                  <p className="text-[10px] text-stone-400 mt-2 break-all">{targetUrl}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
