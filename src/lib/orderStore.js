import { supabase } from "./supabaseClient";

const STORAGE_KEY = "cafe_kayna_orders";

function mapRowToOrder(row) {
  return {
    orderId: row.order_id,
    table: row.table_number,
    customerName: row.customer_name,
    notes: row.notes || "",
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    status: row.status,
    createdAt: row.created_at_label,
    total: row.total,
    items: row.items || [],
  };
}

function readLocalOrders() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalOrders(orders) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  window.dispatchEvent(new Event("kayna-orders-updated"));
}

export async function fetchOrders() {
  if (!supabase) return readLocalOrders();
  const { data, error } = await supabase
    .from("kayna_orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return readLocalOrders();
  const mapped = (data || []).map(mapRowToOrder);
  writeLocalOrders(mapped);
  return mapped;
}

export function getOrders() {
  return readLocalOrders();
}

export async function saveOrder(newOrder) {
  const localUpdated = [newOrder, ...readLocalOrders()];
  writeLocalOrders(localUpdated);

  if (supabase) {
    await supabase.from("kayna_orders").insert({
      order_id: newOrder.orderId,
      table_number: newOrder.table,
      customer_name: newOrder.customerName,
      notes: newOrder.notes || "",
      payment_method: newOrder.paymentMethod,
      payment_status: newOrder.paymentStatus,
      status: newOrder.status,
      created_at_label: newOrder.createdAt,
      total: newOrder.total,
      items: newOrder.items,
    });
  }

  return localUpdated;
}

export async function updateOrderStatus(orderId, nextStatus) {
  const localUpdated = readLocalOrders().map((order) =>
    order.orderId === orderId ? { ...order, status: nextStatus } : order
  );
  writeLocalOrders(localUpdated);

  if (supabase) {
    await supabase
      .from("kayna_orders")
      .update({ status: nextStatus })
      .eq("order_id", orderId);
  }

  return localUpdated;
}

export async function clearCompletedOrders() {
  const localUpdated = readLocalOrders().filter((order) => order.status !== "Served");
  writeLocalOrders(localUpdated);

  if (supabase) {
    await supabase.from("kayna_orders").delete().eq("status", "Served");
  }

  return localUpdated;
}

export function subscribeToOrders(onChange) {
  if (!supabase) return () => {};

  const channel = supabase
    .channel("kayna-orders-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "kayna_orders" },
      async () => {
        const latest = await fetchOrders();
        onChange(latest);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
