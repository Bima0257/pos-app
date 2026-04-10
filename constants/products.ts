export type Product = {
  id: number;
  name: string;
  price: number;
  emoji: string;
};

export type CartItem = Product & {
  qty: number;
};

export type Transaction = {
  id: string;
  items: CartItem[];
  total: number;
  date: Date;
};

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Kopi Hitam', price: 5000, emoji: '☕' },
  { id: 2, name: 'Teh Manis', price: 4000, emoji: '🍵' },
  { id: 3, name: 'Roti Bakar', price: 7000, emoji: '🍞' },
  { id: 4, name: 'Jus Jeruk', price: 8000, emoji: '🍊' },
];
