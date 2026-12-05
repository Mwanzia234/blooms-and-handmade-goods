import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartKind = "product" | "flower" | "donation";

export type CartItem = {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  kind: CartKind;
  image?: string;
};

type NewCartItem = Omit<CartItem, "quantity">;

type CartValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (item: NewCartItem) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "snow-crochet-cart-v1";
const SELF_HOSTED_IMAGES = new Set([
  "bucket_hat.jpg",
  "cloud_beanie.jpg",
  "crochet_rose.jpg",
  "horned_balaclava.jpg",
  "peach_bag.jpg",
  "snow_crochet_logo.jpg",
]);

function parseCart(value: string | null): CartItem[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter((entry: unknown): entry is CartItem => {
      if (!entry || typeof entry !== "object") return false;
      const row = entry as Record<string, unknown>;
      return (
        typeof row["id"] === "string" &&
        typeof row["name"] === "string" &&
        typeof row["unitPrice"] === "number" &&
        Number.isInteger(row["unitPrice"]) &&
        row["unitPrice"] > 0 &&
        typeof row["quantity"] === "number" &&
        Number.isInteger(row["quantity"]) &&
        row["quantity"] > 0 &&
        (row["kind"] === "product" || row["kind"] === "flower" || row["kind"] === "donation") &&
        (row["image"] === undefined || typeof row["image"] === "string")
      );
    });
    return valid.map((entry) => {
      if (!entry.image) return entry;
      const filename = entry.image.split("/").at(-1);
      if (!filename || !SELF_HOSTED_IMAGES.has(filename)) {
        const { image: _image, ...itemWithoutImage } = entry;
        return itemWithoutImage;
      }
      return { ...entry, image: `/images/${filename}` };
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    setItems(parseCart(stored));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Cart remains usable for the current visit when browser storage is unavailable.
    }
  }, [items, hydrated]);

  const addItem = (item: NewCartItem) => {
    setItems((current) => {
      const found = current.find((entry) => entry.id === item.id);
      if (found) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const setQuantity = (id: string, quantity: number) => {
    const next = Math.floor(quantity);
    setItems((current) =>
      !Number.isFinite(quantity) || next < 1
        ? current.filter((entry) => entry.id !== id)
        : current.map((entry) => (entry.id === id ? { ...entry, quantity: next } : entry)),
    );
  };

  const removeItem = (id: string) => setItems((current) => current.filter((entry) => entry.id !== id));
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, itemCount, subtotal, addItem, setQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}