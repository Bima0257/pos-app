import { CartItem, Product } from '@/constants/products';
import { useState } from 'react';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const decreaseQty = (id: number) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === id);
      if (!exist) return prev;
      if (exist.qty === 1) return prev.filter((item) => item.id !== id);
      return prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item,
      );
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const getQty = (id: number): number =>
    cart.find((item) => item.id === id)?.qty ?? 0;

  const getTotal = (): number =>
    cart.reduce((total, item) => total + item.price * item.qty, 0);

  const getTotalItems = (): number =>
    cart.reduce((total, item) => total + item.qty, 0);

  return {
    cart,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart,
    getQty,
    getTotal,
    getTotalItems,
  };
}
