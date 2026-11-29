import { MENU_ITEMS } from "@/data/menuData";
import { supabase } from "./supabaseClient";

const MENU_STORAGE_KEY = "cafe_kayna_menu";

function mapRowToMenuItem(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    description: row.description,
    tag: row.tag || "",
    isVeg: row.is_veg,
    prepTime: row.prep_time || "5 mins",
    image: row.image,
    inStock: row.in_stock,
  };
}

function readLocalMenu() {
  if (typeof window === "undefined") {
    return MENU_ITEMS.map((item) => ({ ...item, inStock: true }));
  }
  try {
    const raw = localStorage.getItem(MENU_STORAGE_KEY);
    if (!raw) {
      return MENU_ITEMS.map((item) => ({ ...item, inStock: true }));
    }
    return JSON.parse(raw);
  } catch {
    return MENU_ITEMS.map((item) => ({ ...item, inStock: true }));
  }
}

function writeLocalMenu(items) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("kayna-menu-updated"));
}

export function getMenuItems() {
  return readLocalMenu();
}

export async function fetchMenuItems() {
  const fallback = readLocalMenu();
  if (!supabase) return fallback;

  const { data, error } = await supabase.from("kayna_menu_items").select("*");
  if (error) return fallback;

  if (!data || data.length === 0) {
    await saveMenuItems(fallback);
    return fallback;
  }

  const mapped = data.map(mapRowToMenuItem);
  writeLocalMenu(mapped);
  return mapped;
}

export async function saveMenuItems(items) {
  writeLocalMenu(items);

  if (supabase) {
    const rows = items.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      price: Number(item.price),
      description: item.description,
      tag: item.tag || "",
      is_veg: item.isVeg !== false,
      prep_time: item.prepTime || "5 mins",
      image: item.image,
      in_stock: item.inStock !== false,
    }));
    await supabase.from("kayna_menu_items").upsert(rows);
  }

  return items;
}

export async function deleteMenuItem(itemId) {
  const updated = readLocalMenu().filter((item) => item.id !== itemId);
  writeLocalMenu(updated);

  if (supabase) {
    await supabase.from("kayna_menu_items").delete().eq("id", itemId);
  }

  return updated;
}

export async function resetMenuDefaults() {
  const defaults = MENU_ITEMS.map((item) => ({ ...item, inStock: true }));
  writeLocalMenu(defaults);

  if (supabase) {
    await supabase.from("kayna_menu_items").delete().neq("id", "");
    await saveMenuItems(defaults);
  }

  return defaults;
}

export function subscribeToMenu(onChange) {
  if (!supabase) return () => {};

  const channel = supabase
    .channel("kayna-menu-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "kayna_menu_items" },
      async () => {
        const latest = await fetchMenuItems();
        onChange(latest);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
