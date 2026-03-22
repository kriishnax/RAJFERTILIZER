import { create } from 'zustand';

export interface CartItem {
  productId:    string;
  productName:  string;
  company:      string;
  pricePerUnit: number;
  quantity:     number;
}

interface CartState {
  items:      CartItem[];
  addItem:    (product: Omit<CartItem, 'quantity'>, qty: number) => void;
  removeItem: (productId: string) => void;
  updateQty:  (productId: string, qty: number) => void;
  clearCart:  () => void;
  total:      () => number;
  itemCount:  () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (product, qty) =>
    set(state => ({
      items: [
        ...state.items.filter(i => i.productId !== product.productId),
        { ...product, quantity: qty },
      ],
    })),

  removeItem: id =>
    set(s => ({ items: s.items.filter(i => i.productId !== id) })),

  updateQty: (id, qty) =>
    set(s => ({
      items: qty > 0
        ? s.items.map(i => i.productId === id ? { ...i, quantity: qty } : i)
        : s.items.filter(i => i.productId !== id),
    })),

  clearCart: () => set({ items: [] }),

  total: () =>
    get().items.reduce((sum, i) => sum + i.pricePerUnit * i.quantity, 0),

  itemCount: () =>
    get().items.reduce((sum, i) => sum + i.quantity, 0),
}));