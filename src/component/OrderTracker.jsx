"use client";

import { useState, useEffect } from "react";
import { Clock, Flame, CheckCircle2, Sparkles, X } from "lucide-react";
import { getOrders } from "@/lib/orderStore";

const STEPS = [
  { key: "New", label: "Order Sent", icon: Clock },
  { key: "Preparing", label: "Crafting Now", icon: Flame },
  { key: "Ready", label: "Ready to Serve", icon: CheckCircle2 },
];

export default function OrderTracker({ tableNumber }) {
  const [activeOrder, setActiveOrder] = useState(null);
  const [dismissedId, setDismissedId] = useState(null);

  useEffect(() => {
    const syncLatestTableOrder = () => {
      const all = getOrders();
      const latest = all.find(
        (o) => o.table === tableNumber && o.status !== "Served"
      );
      setActiveOrder(latest || null);
    };

    syncLatestTableOrder();
    window.addEventListener("kayna-orders-updated", syncLatestTableOrder);
    window.addEventListener("storage", syncLatestTableOrder);
    return () => {
      window.removeEventListener("kayna-orders-updated", syncLatestTableOrder);
      window.removeEventListener("storage", syncLatestTableOrder);
    };
  }, [tableNumber]);

  if (!activeOrder || activeOrder.orderId === dismissedId) return null;

  const currentStepIndex = STEPS.findIndex((s) => s.key === activeOrder.status);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
      <div className="bg-white border-2 border-[#C86D51]/40 rounded-3xl p-5 sm:p-6 shadow-md relative">
        <button
          type="button"
          onClick={() => setDismissedId(activeOrder.orderId)}
          aria-label="Dismiss tracker"
          className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 bg-[#C86D51]/15 text-[#C86D51] text-xs font-bold px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Live Table {activeOrder.table} Order
          </span>
          <span className="text-xs font-semibold text-stone-400">
            #{activeOrder.orderId} • {activeOrder.items.reduce((a, b) => a + b.quantity, 0)} items (₹{activeOrder.total})
          </span>
        </div>

        {/* 3-Step Progress Bar */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div
                key={step.key}
                className={`rounded-2xl p-3 border text-center transition ${
                  isCurrent
                    ? "bg-[#1C1917] text-white border-[#1C1917] shadow-xs"
                    : isCompleted
                    ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                    : "bg-stone-50 text-stone-400 border-stone-200/70"
                }`}
              >
                <Icon
                  className={`w-4 h-4 mx-auto mb-1 ${
                    isCurrent
                      ? "text-[#E5A996]"
                      : isCompleted
                      ? "text-emerald-600"
                      : "text-stone-400"
                  }`}
                />
                <p className="text-xs font-bold">{step.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}