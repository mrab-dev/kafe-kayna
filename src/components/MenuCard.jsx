"use client";

import { Plus, Minus, Clock } from "lucide-react";

export default function MenuCard({ item, quantity, onAdd, onRemove }) {
  const isAvailable = item.inStock !== false;

  return (
    <div
      className={`group bg-white rounded-2xl border border-stone-200/70 overflow-hidden shadow-xs transition-all duration-300 flex flex-col justify-between ${
        isAvailable ? "hover:shadow-md" : "opacity-70"
      }`}
    >
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-stone-100">
          <img
            src={item.image}
            alt={item.name}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isAvailable ? "group-hover:scale-105" : "grayscale"
            }`}
          />
          {!isAvailable ? (
            <span className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide">
              Sold Out
            </span>
          ) : (
            item.tag && (
              <span className="absolute top-3 left-3 bg-[#1C1917]/85 backdrop-blur-xs text-[#FAF8F5] text-[11px] font-medium px-2.5 py-1 rounded-full tracking-wide">
                {item.tag}
              </span>
            )
          )}
          <span
            className="absolute top-3 right-3 bg-white/95 p-1 rounded-md shadow-xs"
            title={item.isVeg ? "Vegetarian" : "Contains Meat"}
          >
            <span
              className={`w-3.5 h-3.5 border flex items-center justify-center ${
                item.isVeg ? "border-emerald-600" : "border-rose-600"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  item.isVeg ? "bg-emerald-600" : "bg-rose-600"
                }`}
              />
            </span>
          </span>
        </div>

        <div className="p-4 pb-2">
          <div className="flex items-center justify-between text-xs text-stone-400 mb-1">
            <span>{item.category}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {item.prepTime}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-stone-900 leading-snug">
            {item.name}
          </h3>
          <p className="text-sm text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-3 flex items-center justify-between border-t border-stone-100 mt-2">
        <span className="text-base font-bold text-stone-900">₹{item.price}</span>

        {!isAvailable ? (
          <span className="text-xs font-semibold text-stone-400 px-3 py-1.5">
            Unavailable
          </span>
        ) : quantity === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(item)}
            className="flex items-center gap-1.5 bg-[#FAF8F5] hover:bg-[#1C1917] text-[#1C1917] hover:text-white border border-stone-300 hover:border-[#1C1917] px-4 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        ) : (
          <div className="flex items-center gap-3 bg-[#1C1917] text-white px-3 py-1.5 rounded-full text-sm font-semibold">
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="hover:text-[#C86D51] transition cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="min-w-[1rem] text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => onAdd(item)}
              className="hover:text-[#C86D51] transition cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
