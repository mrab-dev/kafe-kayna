"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChefHat,
  Clock,
  CheckCircle2,
  Flame,
  ArrowLeft,
  Trash2,
  BellRing,
} from "lucide-react";
import {
  fetchOrders,
  getOrders,
  updateOrderStatus,
  clearCompletedOrders,
  subscribeToOrders,
} from "@/lib/orderStore";
import StaffPinGuard from "@/components/StaffPinGuard";

const STATUS_BADGES = {
  New: "bg-amber-100 text-amber-800 border-amber-300",
  Preparing: "bg-blue-100 text-blue-800 border-blue-300",
  Ready: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Served: "bg-stone-200 text-stone-600 border-stone-300",
};

function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("Active"); // "Active" | "All"

  useEffect(() => {
    let isMounted = true;

    const loadInitial = async () => {
      const local = getOrders();
      if (isMounted && Array.isArray(local)) setOrders(local);

      const remote = await fetchOrders();
      if (isMounted && Array.isArray(remote)) setOrders(remote);
    };

    const syncLocal = () => {
      const latest = getOrders();
      if (Array.isArray(latest)) setOrders(latest);
    };

    loadInitial();
    const unsubscribe = subscribeToOrders((latest) => {
      if (isMounted && Array.isArray(latest)) setOrders(latest);
    });

    window.addEventListener("kayna-orders-updated", syncLocal);
    window.addEventListener("storage", syncLocal);

    return () => {
      isMounted = false;
      unsubscribe();
      window.removeEventListener("kayna-orders-updated", syncLocal);
      window.removeEventListener("storage", syncLocal);
    };
  }, []);

  const handleStatusChange = async (orderId, nextStatus) => {
    const updated = await updateOrderStatus(orderId, nextStatus);
    if (Array.isArray(updated)) setOrders(updated);
  };

  const handleClearServed = async () => {
    const updated = await clearCompletedOrders();
    if (Array.isArray(updated)) setOrders(updated);
  };

  const safeOrders = Array.isArray(orders) ? orders : [];

  const visibleOrders =
    filter === "Active"
      ? safeOrders.filter((o) => o.status !== "Served")
      : safeOrders;

  const newCount = safeOrders.filter((o) => o.status === "New").length;

  return (
    <div className="min-h-screen bg-[#141210] text-[#FAF8F5] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-3">
              <ChefHat className="w-7 h-7 text-[#C86D51]" />
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-wider"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                CAFE KAYNA — Kitchen & Barista Display
              </h1>
            </div>
            <p className="text-xs text-stone-400 mt-1">
              Live incoming table orders from QR menu scans
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/?table=01"
              className="flex items-center gap-1.5 text-xs bg-stone-800 hover:bg-stone-700 px-3.5 py-2 rounded-full transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Customer Menu
            </Link>

            <Link
              href="/qr-codes"
              className="text-xs bg-[#C86D51] hover:bg-[#b55d42] text-white font-semibold px-4 py-2 rounded-full transition"
            >
              Table QR Generator
            </Link>
          </div>
        </header>

        {/* Filter & Stats Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 my-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter("Active")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filter === "Active"
                  ? "bg-[#FAF8F5] text-stone-900"
                  : "bg-stone-900 text-stone-400 border border-stone-800"
              }`}
            >
              Active Orders ({safeOrders.filter((o) => o.status !== "Served").length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("All")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filter === "All"
                  ? "bg-[#FAF8F5] text-stone-900"
                  : "bg-stone-900 text-stone-400 border border-stone-800"
              }`}
            >
              All Today ({safeOrders.length})
            </button>
            {newCount > 0 && (
              <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-full text-xs font-semibold">
                <BellRing className="w-3.5 h-3.5" /> {newCount} New
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClearServed}
            className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-rose-400 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Served Orders
          </button>
        </div>

        {/* Orders Grid */}
        {visibleOrders.length === 0 ? (
          <div className="bg-stone-900/70 border border-stone-800 rounded-3xl p-12 text-center">
            <p className="text-stone-300 font-medium">No active orders right now.</p>
            <p className="text-xs text-stone-500 mt-1">
              Open <code className="text-[#E5A996]">/?table=04</code> in another tab and place an
              order to see it pop up here live.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleOrders.map((order) => (
              <div
                key={order.orderId}
                className="bg-[#1E1B18] border border-stone-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg"
              >
                <div>
                  {/* Ticket Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                    <div>
                      <span className="text-lg font-bold text-[#E5A996]">
                        Table {order.table}
                      </span>
                      <p className="text-xs text-stone-400">
                        #{order.orderId} • {order.customerName}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        STATUS_BADGES[order.status] || STATUS_BADGES.New
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Time & Payment */}
                  <div className="flex items-center justify-between text-xs text-stone-400 my-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {order.createdAt}
                    </span>
                    <span className="font-medium text-stone-300">
                      {order.paymentStatus} • ₹{order.total}
                    </span>
                  </div>

                  {/* Ordered Items */}
                  <ul className="space-y-2 my-4">
                    {(order.items || []).map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between text-sm bg-stone-900/80 px-3 py-2 rounded-lg"
                      >
                        <span className="font-medium text-stone-100">{item.name}</span>
                        <span className="font-bold text-[#E5A996]">×{item.quantity}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Kitchen Notes */}
                  {order.notes && (
                    <div className="bg-amber-950/50 border border-amber-700/40 rounded-xl p-3 text-xs text-amber-200 mb-4">
                      <span className="font-bold uppercase tracking-wider block text-[10px] text-amber-400 mb-0.5">
                        Guest Note
                      </span>
                      {order.notes}
                    </div>
                  )}
                </div>

                {/* Workflow Action Buttons */}
                <div className="pt-3 border-t border-stone-800 flex gap-2">
                  {order.status === "New" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(order.orderId, "Preparing")}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Flame className="w-4 h-4" /> Start Preparing
                    </button>
                  )}

                  {order.status === "Preparing" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(order.orderId, "Ready")}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Mark Ready to Serve
                    </button>
                  )}

                  {order.status === "Ready" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(order.orderId, "Served")}
                      className="w-full bg-stone-700 hover:bg-stone-600 text-white py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      Complete & Mark Served
                    </button>
                  )}

                  {order.status === "Served" && (
                    <span className="w-full text-center text-xs text-stone-500 py-2">
                      Order Completed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function KitchenPage() {
  return (
    <StaffPinGuard areaName="Kitchen Display">
      <KitchenDashboard />
    </StaffPinGuard>
  );
}

