import { create } from "zustand";
import { cartAPI } from "../lib/api";

const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  isOpen: false,

  // Guest cart (local) + syncs with API when logged in
  addItem: async (product, quantity = 1) => {
    try {
      await cartAPI.add({ productId: product.id, quantity });
      await get().fetchCart();
    } catch {
      // Fallback to local cart for unauthenticated users
      set((s) => {
        const existing = s.items.find((i) => i.productId === product.id);
        const items = existing
          ? s.items.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + quantity } : i)
          : [...s.items, { productId: product.id, product, quantity }];
        const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
        return { items, total };
      });
    }
  },

  fetchCart: async () => {
    try {
      const { data } = await cartAPI.get();
      set({ items: data.data.items, total: data.data.total });
    } catch {}
  },

  removeItem: async (itemId) => {
    try {
      await cartAPI.remove(itemId);
      set((s) => ({ items: s.items.filter((i) => i.id !== itemId) }));
    } catch {}
  },

  updateItem: async (itemId, quantity) => {
    try {
      await cartAPI.update(itemId, { quantity });
      await get().fetchCart();
    } catch {}
  },

  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
  closeCart:  () => set({ isOpen: false }),

  get count() {
    return get().items.reduce((n, i) => n + i.quantity, 0);
  },
}));

export default useCartStore;
