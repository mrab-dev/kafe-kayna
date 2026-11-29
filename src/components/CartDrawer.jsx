"use client";

import { useState } from "react";
import {
  X,
  Plus,
  Minus,
  CheckCircle2,
  UtensilsCrossed,
  Sparkles,
  Smartphone,
  Wallet,
} from "lucide-react";
import { saveOrder } from "@/lib/orderStore";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  tableNumber,
  onAdd,
  onRemove,
  onClearCart,
}) {
  const [notes, setNotes] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [orderPlaced, setOrderPlaced] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderId = `CK-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderPayload = {
      orderId,
      table: tableNumber,
      customerName: customerName.trim() || "Guest",
      notes: notes.trim(),
      paymentMethod,
      paymentStatus: paymentMethod === "UPI" ? "Paid via UPI" : "Pay at Counter",
      status: "New",
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      total: grandTotal,
      items: [...cart],
    };

    saveOrder(orderPayload);
    setOrderPlaced(orderPayload);
    onClearCart();
  };

  const handleCloseAndReset = () => {
    setOrderPlaced(null);
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs transition-opacity">
      <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        <div className="px-6 py-4 bg-white border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900">CAFE KAYNA Tray</h2>
            <p className="text-xs text-stone-500">Serving directly to Table {tableNumber}</p>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            className="p-2 rounded-full hover:bg-stone-100 text-stone-600 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C86D51]">
              Order #{orderPlaced.orderId}
            </span>
            <h3
              className="text-2xl font-bold text-stone-900 mt-1"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Sent to CAFE KAYNA Kitchen
            </h3>
            <p className="text-sm text-stone-600 mt-2 max-w-xs">
              Thanks, <span className="font-semibold">{orderPlaced.customerName}</span>! Your
              order is queued for <span className="font-semibold">Table {orderPlaced.table}</span>.
            </p>

            <div className="w-full bg-white border border-stone-200 rounded-2xl p-4 mt-6 text-left text-sm space-y-2.5">
              <div className="flex justify-between text-stone-500">
                <span>Status</span>
                <span className="font-semibold text-amber-700">Queued with Barista</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Payment</span>
                <span className="font-semibold text-stone-800">{orderPlaced.paymentStatus}</span>
              </div>
              <div className="flex justify-between font-bold text-stone-900 border-t border-stone-100 pt-2">
                <span>Total (Incl. 5% GST)</span>
                <span>₹{orderPlaced.total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseAndReset}
              className="mt-8 w-full bg-[#1C1917] text-white py-3.5 rounded-full font-semibold text-sm hover:bg-stone-800 transition cursor-pointer"
            >
              Back to CAFE KAYNA Menu
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
            <UtensilsCrossed className="w-12 h-12 text-stone-300 mb-3" />
            <h3 className="text-lg font-semibold text-stone-800">Your tray is empty</h3>
            <p className="text-sm text-stone-500 mt-1 max-w-xs">
              Tap <span className="font-medium text-stone-700">+ Add</span> on any item from the
              CAFE KAYNA catalogue to begin.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-6 space-y-5">
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-stone-200/80"
                  >
                    <div className="pr-3">
                      <h4 className="text-sm font-semibold text-stone-900">{item.name}</h4>
                      <p className="text-xs text-stone-500 mt-0.5">
                        ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 bg-stone-100 px-2.5 py-1 rounded-full text-sm font-semibold">
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-stone-600 hover:text-black cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        className="text-stone-600 hover:text-black cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Kabir"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C86D51]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    Barista / Kitchen Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Oat milk, extra hot, less sweet, allergies..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#C86D51]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Payment Preference
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("UPI")}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                      paymentMethod === "UPI"
                        ? "bg-[#1C1917] text-white border-[#1C1917]"
                        : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-[#C86D51]" />
                    <span>UPI / GPay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("COUNTER")}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                      paymentMethod === "COUNTER"
                        ? "bg-[#1C1917] text-white border-[#1C1917]"
                        : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <Wallet className="w-4 h-4 text-[#C86D51]" />
                    <span>Pay at Table</span>
                  </button>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200/80 space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Item Total</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>GST (5%)</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-stone-900 pt-2 border-t border-stone-100">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-stone-200">
              <button
                type="submit"
                className="w-full bg-[#C86D51] hover:bg-[#b55d42] text-white py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Send Order to Table {tableNumber} • ₹{grandTotal}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
