import { useState } from "react";
const seed = {
  categories: [{ id: "c1", name: "Electronics" }, { id: "c2", name: "Clothing" }],
  products: [{ id: "p1", name: "Wireless Mouse", category: "Electronics", price: 1800, stock: 25 }, { id: "p2", name: "Cotton Kurta", category: "Clothing", price: 2500, stock: 12 }],
  shipping: [{ id: "s1", name: "Standard", charge: 200, delivery: "3-5 days" }],
  vendors: [{ id: "v1", name: "Ali Traders", email: "ali@example.com", phone: "03001234567", city: "Karachi" }],
  buyers: [{ id: "b1", name: "Sara Khan", email: "sara@example.com", phone: "03111234567", address: "Gulshan, Karachi" }],
  reviews: [{ id: "r1", product: "Wireless Mouse", buyer: "Sara Khan", rating: 5, comment: "Works well" }],
};
export const read = (k) => { try { return JSON.parse(localStorage.getItem("sd_" + k)) ?? seed[k] ?? []; } catch { return []; } };
export const write = (k, v) => localStorage.setItem("sd_" + k, JSON.stringify(v));
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export function useStore(k) {
  const [items, set] = useState(() => read(k));
  const save = (v) => { try { write(k, v); set(v); return true; } catch { alert("Storage is full. Use a smaller image."); return false; } };
  return [items, save];
}
