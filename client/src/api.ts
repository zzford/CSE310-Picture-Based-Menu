import type { MenuItem, Order } from "../../shared/types";

export async function fetchMenu(): Promise<MenuItem[]> {
  const res = await fetch("/api/menu");
  if (!res.ok) {
    throw new Error(`Could not load the menu (${res.status}).`);
  }
  return res.json();
}

export async function submitOrder(order: Order) {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  return res.json();
}
