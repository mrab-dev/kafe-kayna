"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { CATEGORIES } from "@/data/menuData";
import {
  fetchMenuItems,
  getMenuItems,
  saveMenuItems,
  deleteMenuItem,
  resetMenuDefaults,
  subscribeToMenu,
} from "@/lib/menuStore";
import StaffPinGuard from "@/components/StaffPinGuard";

const AVAILABLE_CATEGORIES = CATEGORIES.filter((c) => c !== "All");

function AdminMenuPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(AVAILABLE_CATEGORIES[0]);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [tag, setTag] = useState("New");
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
  );

  useEffect(() => {
    let isMounted = true;

    const loadMenu = async () => {
      const local = getMenuItems();
      if (isMounted && Array.isArray(local)) setItems(local);

      const remote = await fetchMenuItems();
      if (isMounted && Array.isArray(remote)) setItems(remote);
    };

    loadMenu();
    const unsubscribe = subscribeToMenu((latest) => {
      if (isMounted && Array.isArray(latest)) setItems(latest);
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const safeItems = Array.isArray(items) ? items : [];

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    const newItem = {
      id: `ck-${Date.now()}`,
      name: name.trim(),
      category,
      price: Number(price),
      description:
        description.trim() || "Handcrafted fresh to order at CAFE KAYNA.",
      tag: tag.trim(),
      isVeg,
      prepTime: "6 mins",
      image: image.trim(),
      inStock: true,
    };

    const updated = await saveMenuItems([newItem, ...safeItems]);
    if (Array.isArray(updated)) setItems(updated);
    setName("");
    setPrice("");
    setDescription("");
  };

  const handleToggleStock = async (id) => {
    const nextList = safeItems.map((item) =>
      item.id === id ? { ...item, inStock: item.inStock === false } : item
    );
    const updated = await saveMenuItems(nextList);
    if (Array.isArray(updated)) setItems(updated);
  };

  const handlePriceUpdate = async (id, nextPrice) => {
    const numeric = Number(nextPrice);
    if (Number.isNaN(numeric) || numeric < 0) return;
    const nextList = safeItems.map((item) =>
      item.id === id ? { ...item, price: numeric } : item
    );
    const updated = await saveMenuItems(nextList);
    if (Array.isArray(updated)) setItems(updated);
  };

  const handleDelete = async (id) => {
    const updated = await deleteMenuItem(id);
    if (Array.isArray(updated)) setItems(updated);
  };

  const handleReset = async () => {
    if (window.confirm("Reset CAFE KAYNA menu back to default items?")) {
      const defaults = await resetMenuDefaults();
      if (Array.isArray(defaults)) setItems(defaults);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              CAFE KAYNA — Menu Manager
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Add items, adjust prices, or mark dishes sold out in real time.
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
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs font-semibold border border-stone-300 hover:bg-stone-100 px-4 py-2.5 rounded-full transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
            </button>
          </div>
        </header>

        <form
          onSubmit={handleAddItem}
          className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs space-y-4"
        >
          <h2 className="text-base font-bold text-stone-900">
            Add New Item to CAFE KAYNA Catalogue
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              placeholder="Item Name (e.g., Pistachio Rose Latte)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C86D51]"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#C86D51]"
            >
              {AVAILABLE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="number"
              required
              min="1"
              placeholder="Price in ₹ (e.g., 320)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C86D51]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="sm:col-span-2 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C86D51]"
            />

            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm font-medium text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isVeg}
                  onChange={(e) => setIsVeg(e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                Vegetarian
              </label>

              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#1C1917] hover:bg-stone-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>
          </div>
        </form>

        <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
            <h2 className="text-base font-bold">
              Current Menu Items ({safeItems.length})
            </h2>
            <span className="text-xs text-stone-400">
              Edits reflect immediately on customer QR screens
            </span>
          </div>

          <div className="divide-y divide-stone-100">
            {safeItems.map((item) => {
              const available = item.inStock !== false;
              return (
                <div
                  key={item.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-stone-900">
                        {item.name}
                      </span>
                      <span className="text-xs text-stone-400">
                        • {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      <span className="text-stone-400">₹</span>
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) =>
                          handlePriceUpdate(item.id, e.target.value)
                        }
                        className="w-20 border border-stone-200 rounded-lg px-2 py-1 text-sm font-bold text-right focus:outline-none focus:border-[#C86D51]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleStock(item.id)}
                      className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer ${
                        available
                          ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          : "bg-rose-100 text-rose-800 hover:bg-rose-200"
                      }`}
                    >
                      {available ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Sold Out
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete ${item.name}`}
                      className="p-2 text-stone-400 hover:text-rose-600 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}


export default function AdminPage() {
  return (
    <StaffPinGuard areaName="Admin Menu Manager">
      <AdminMenuPage />
    </StaffPinGuard>
  );
}
