import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SHOP_CONFIG } from '../data/shopConfig';

const CartContext = createContext(null);
const STORAGE_KEY = 'gs_cakes_sweets_cart_v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          typeof item.productId === 'string' &&
          typeof item.name === 'string' &&
          typeof item.weight === 'string' &&
          Number.isFinite(item.price) &&
          item.price >= 0 &&
          Number.isInteger(item.quantity) &&
          item.quantity >= 1 &&
          item.quantity <= 50
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  function addToCart(product, selectedWeight, selectedPrice, quantity = 1) {
    const weight = selectedWeight || product.weight;
    const price = selectedPrice ?? product.price;

    setItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.weight === weight
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(50, updated[idx].quantity + quantity),
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          weight,
          price,
          quantity,
        },
      ];
    });
  }

  function removeFromCart(productId, weight) {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.weight === weight)
      )
    );
  }

  function updateQuantity(productId, weight, quantity) {
    if (quantity < 1) {
      removeFromCart(productId, weight);
      return;
    }
    const clamped = Math.min(50, quantity);
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.weight === weight
          ? { ...item, quantity: clamped }
          : item
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const deliveryFee =
      subtotal === 0 || subtotal >= SHOP_CONFIG.freeDeliveryThreshold
        ? 0
        : SHOP_CONFIG.deliveryFee;
    const total = subtotal + deliveryFee;
    return { itemCount, subtotal, deliveryFee, total };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        ...summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
