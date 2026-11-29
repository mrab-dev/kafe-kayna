"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, ArrowRight, QrCode } from "lucide-react";
import { CATEGORIES } from "@/data/menuData";
import { getMenuItems } from "@/lib/menuStore";
import Navbar from "@/components/Navbar";
import MenuCard from "@/components/MenuCard";
import CartDrawer from "@/components/CartDrawer";
import OrderTracker from "@/components/OrderTracker";
import Footer from "@/components/Footer";

function CafeKaynaContent() {
  const searchParams = useSearchParams();
  const [tableNumber, setTableNumber] = useState("01");
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const tableFromQR = searchParams.get("table");
    if (tableFromQR) {
      setTableNumber(tableFromQR.toUpperCase());
    }
  }, [searchParams]);

  useEffect(() => {
    const syncMenu = () => setMenuItems(getMenuItems());
    syncMenu();
    window.addEventListener("kayna-menu-updated", syncMenu);
    window.addEventListener("storage", syncMenu);
    return () => {
      window.removeEventListener("kayna-menu-updated", syncMenu);
      window.removeEventListener("storage", syncMenu);
    };
  }, []);

  const handleChangeTable = () => {
    const next = window.prompt(
      "Enter your Table Number (e.g., 04, T2, Patio 1):",
      tableNumber
    );
    if (next && next.trim()) {
      setTableNumber(next.trim().toUpperCase());
    }
  };

  const handleAddToCart = (item) => {
    if (item.inStock === false) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleClearCart = () => setCart([]);

  const getItemQuantity = (id) => {
    const found = cart.find((i) => i.id === id);
    return found ? found.quantity : 0;
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen pb-28">
      <Navbar
        tableNumber={tableNumber}
        onChangeTable={handleChangeTable}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Live Order Tracker when guest has an active order */}
      <OrderTracker tableNumber={tableNumber} />

      {/* CAFE KAYNA Hero Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-6">
        <div className="bg-[#1C1917] text-[#FAF8F5] rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#E5A996] text-xs font-medium px-3 py-1 rounded-full mb-4">
              <QrCode className="w-3.5 h-3.5" />
              <span>QR Table Order • Active at Table {tableNumber}</span>
            </div>
            <h1
              className="text-3xl sm:text-5xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Welcome to <span className="text-[#E5A996]">CAFE KAYNA</span>
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
              Small-batch specialty coffee, ceremonial matcha, French viennoiserie, and
              all-day plates—ordered straight from your table.
            </p>
          </div>
          <div className="hidden md:block absolute -right-12 -bottom-16 w-72 h-72 rounded-full bg-[#C86D51]/20 blur-2xl" />
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search CAFE KAYNA menu (cortado, cold brew, matcha, croissant...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-stone-200/90 rounded-full pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#C86D51] shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                type="button"
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#1C1917] text-white shadow-xs"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Menu Catalogue Grid */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-stone-900">
            {selectedCategory === "All" ? "Full Menu Catalogue" : selectedCategory}
          </h2>
          <span className="text-xs text-stone-400">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
            <p className="text-stone-600 font-medium">No items match your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs font-semibold text-[#C86D51] underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                quantity={getItemQuantity(item.id)}
                onAdd={handleAddToCart}
                onRemove={handleRemoveFromCart}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Bottom Bar When Items Are in Tray */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 inset-x-0 z-40 px-4">
          <div className="max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-[#1C1917] hover:bg-stone-800 text-white px-5 py-3.5 rounded-full shadow-xl flex items-center justify-between transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="bg-[#C86D51] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
                <span className="text-sm font-medium">View CAFE KAYNA Tray</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm">
                <span>₹{cartSubtotal}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      )}

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        tableNumber={tableNumber}
        onAdd={handleAddToCart}
        onRemove={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5] p-8 text-sm">
          Loading CAFE KAYNA...
        </div>
      }
    >
      <CafeKaynaContent />
    </Suspense>
  );
}