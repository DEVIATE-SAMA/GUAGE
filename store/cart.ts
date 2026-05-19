"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  productId: string;
  code: string;
  name: string;
  size: string;
  color?: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
};

type State = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  subtotal: () => number;
};

function lineKey(i: Omit<CartItem, "id" | "quantity">) {
  return `${i.productId}::${i.size}::${i.color ?? "_"}`;
}

export const useCart = create<State>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (incoming) =>
        set((state) => {
          const key = lineKey(incoming);
          const existing = state.items.find(
            (i) => lineKey(i) === key
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === existing.id
                  ? { ...i, quantity: i.quantity + incoming.quantity }
                  : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              { ...incoming, id: `${key}::${Date.now()}` },
            ],
          };
        }),
      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQty: (id, qty) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.id === id ? { ...i, quantity: qty } : i))
            .filter((i) => i.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "cw-cart" }
  )
);
