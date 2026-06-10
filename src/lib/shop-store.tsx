import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product } from "./products";

type CartItem = { product: Product; qty: number; size?: string };

type ShopState = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (p: Product, size?: string) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, size: string | undefined, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (p: Product) => void;
  inWishlist: (id: string) => boolean;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
};

const ShopCtx = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const c = localStorage.getItem("maison_cart");
      const w = localStorage.getItem("maison_wish");
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("maison_cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("maison_wish", JSON.stringify(wishlist));
  }, [wishlist]);

  const value = useMemo<ShopState>(() => ({
    cart,
    wishlist,
    cartCount: cart.reduce((s, i) => s + i.qty, 0),
    wishlistCount: wishlist.length,
    subtotal: cart.reduce((s, i) => s + i.qty * i.product.price, 0),
    addToCart: (p, size) => {
      setCart((prev) => {
        const found = prev.find((x) => x.product.id === p.id && x.size === size);
        if (found) return prev.map((x) => (x === found ? { ...x, qty: x.qty + 1 } : x));
        return [...prev, { product: p, qty: 1, size }];
      });
      toast.success("Added to your atelier bag", { description: p.name });
    },
    removeFromCart: (id) => setCart((prev) => prev.filter((x) => x.product.id !== id)),
    updateQty: (id, size, qty) =>
      setCart((prev) =>
        qty <= 0
          ? prev.filter((x) => !(x.product.id === id && x.size === size))
          : prev.map((x) => (x.product.id === id && x.size === size ? { ...x, qty } : x)),
      ),
    clearCart: () => setCart([]),
    toggleWishlist: (p) => {
      setWishlist((prev) => {
        if (prev.includes(p.id)) {
          toast("Removed from wishlist");
          return prev.filter((x) => x !== p.id);
        }
        toast.success("Saved to wishlist", { description: p.name });
        return [...prev, p.id];
      });
    },
    inWishlist: (id) => wishlist.includes(id),
  }), [cart, wishlist]);

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
