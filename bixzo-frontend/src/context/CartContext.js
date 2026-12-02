"use client";

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";
import { AUTH_CHANGE_EVENT } from "@/api/axios";
import { cartService, normalizeCartResponse } from "@/api/cartService";

const CartContext = createContext(null);

const DEFAULT_CART_CONTEXT = {
  cartItems: [],
  totalItemsCount: 0,
  subtotal: 0,
  isCartDrawerOpen: false,
  openCartDrawer: () => {},
  closeCartDrawer: () => {},
  toggleCartDrawer: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  replaceCart: () => {},
};

function subscribe(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("bixzo_cart_update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("bixzo_cart_update", callback);
  };
}

function getSnapshot() {
  if (typeof window === "undefined") return "[]";
  return localStorage.getItem("bixzo_cart") || "[]";
}

function getServerSnapshot() {
  return "[]";
}

function matchesCartItem(item, targetId) {
  if (!item || targetId == null) return false;
  const target = String(targetId);
  return (
    String(item.id ?? "") === target ||
    (item.reference_id != null && String(item.reference_id) === target)
  );
}

export function CartProvider({ children }) {
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  const cartJson = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const cartItems = useMemo(() => {
    try {
      return JSON.parse(cartJson);
    } catch {
      return [];
    }
  }, [cartJson]);

  const updateStorage = useCallback((items) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("bixzo_cart", JSON.stringify(items));
        window.dispatchEvent(new Event("bixzo_cart_update"));
      } catch (err) {
        console.error("Failed to update cart storage:", err);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const syncCartFromApi = async () => {
      try {
        const res = await cartService.getCart({ signal: controller.signal });
        if (!active) return;
        const normalized = normalizeCartResponse(res);
        updateStorage(normalized.items);
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          return;
        }
      }
    };

    syncCartFromApi();

    const handleAuthChange = () => {
      if (active) {
        syncCartFromApi();
      }
    };

    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
    return () => {
      active = false;
      controller.abort();
      window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
    };
  }, [updateStorage]);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const existing = cartItems.find((item) =>
        matchesCartItem(item, product.id)
      );
      let newItems;
      if (existing) {
        newItems = cartItems.map((item) =>
          matchesCartItem(item, product.id)
            ? { ...item, quantity: (item.quantity || 1) + quantity }
            : item
        );
      } else {
        newItems = [...cartItems, { ...product, quantity }];
      }
      updateStorage(newItems);
      setIsCartDrawerOpen(true);
    },
    [cartItems, updateStorage]
  );

  const removeFromCart = useCallback(
    (productId) => {
      const newItems = cartItems.filter(
        (item) => !matchesCartItem(item, productId)
      );
      updateStorage(newItems);
    },
    [cartItems, updateStorage]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      const newItems = cartItems.map((item) =>
        matchesCartItem(item, productId) ? { ...item, quantity } : item
      );
      updateStorage(newItems);
    },
    [cartItems, removeFromCart, updateStorage]
  );

  const clearCart = useCallback(() => {
    updateStorage([]);
  }, [updateStorage]);

  const replaceCart = useCallback(
    (items) => {
      updateStorage(Array.isArray(items) ? items : []);
    },
    [updateStorage]
  );

  const totalItemsCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + (item.quantity || 1),
      0
    );
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + (item.price || 0) * (item.quantity || 1),
      0
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemsCount,
        subtotal,
        isCartDrawerOpen,
        openCartDrawer: () => setIsCartDrawerOpen(true),
        closeCartDrawer: () => setIsCartDrawerOpen(false),
        toggleCartDrawer: () => setIsCartDrawerOpen((prev) => !prev),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        replaceCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    return DEFAULT_CART_CONTEXT;
  }
  return context;
}

export default CartContext;
