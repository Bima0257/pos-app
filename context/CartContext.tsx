import { CartItem, Product, Transaction } from '@/constants/products';
import { createContext, ReactNode, useContext, useState } from 'react';

type CartContextType = {
  cart: CartItem[];
  transactions: Transaction[];
  addToCart: (product: Product) => void;
  decreaseQty: (id: number) => void;
  removeFromCart: (id: number) => void;
  checkout: () => Transaction | null;
  getQty: (id: number) => number;
  getTotal: () => number;
  getTotalItems: () => number;
  getTodaySales: () => number;
  getTodayTransactionCount: () => number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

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

  const checkout = (): Transaction | null => {
    if (cart.length === 0) return null;
    const trx: Transaction = {
      id: `TRX-${Date.now()}`,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      date: new Date(),
    };
    setTransactions((prev) => [trx, ...prev]);
    setCart([]);
    return trx;
  };

  const getQty = (id: number): number =>
    cart.find((item) => item.id === id)?.qty ?? 0;

  const getTotal = (): number =>
    cart.reduce((total, item) => total + item.price * item.qty, 0);

  const getTotalItems = (): number =>
    cart.reduce((total, item) => total + item.qty, 0);

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const getTodaySales = (): number =>
    transactions
      .filter((trx) => isToday(trx.date))
      .reduce((sum, trx) => sum + trx.total, 0);

  const getTodayTransactionCount = (): number =>
    transactions.filter((trx) => isToday(trx.date)).length;

  return (
    <CartContext.Provider
      value={{
        cart,
        transactions,
        addToCart,
        decreaseQty,
        removeFromCart,
        checkout,
        getQty,
        getTotal,
        getTotalItems,
        getTodaySales,
        getTodayTransactionCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
