import { createContext, useContext, useState, ReactNode } from "react";
import { CartItem, MenuItem } from "@/data/mockData";

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (item: MenuItem) => void;
  getItemQuantity: (itemId: string) => number;
  cartTotal: number;
  cartCount: number;
  clearCart: () => void;
  fontSize: "normal" | "large" | "xl";
  setFontSize: (s: "normal" | "large" | "xl") => void;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
  simpleMode: boolean;
  setSimpleMode: (v: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xl">("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [simpleMode, setSimpleMode] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + 1, totalPrice: (c.quantity + 1) * item.price }
            : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1, customizations: [], totalPrice: item.price }];
    });
  };

  const removeFromCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (!existing) return prev;
      if (existing.quantity === 1) return prev.filter((c) => c.menuItem.id !== item.id);
      return prev.map((c) =>
        c.menuItem.id === item.id
          ? { ...c, quantity: c.quantity - 1, totalPrice: (c.quantity - 1) * item.price }
          : c
      );
    });
  };

  const getItemQuantity = (itemId: string) => cart.find((c) => c.menuItem.id === itemId)?.quantity ?? 0;
  const cartTotal = cart.reduce((sum, c) => sum + c.totalPrice, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider
      value={{
        cart, addToCart, removeFromCart, getItemQuantity,
        cartTotal, cartCount, clearCart,
        fontSize, setFontSize,
        highContrast, setHighContrast,
        simpleMode, setSimpleMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
