'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { IMG } from '@/lib/data';

export interface CartItem {
  id: number;
  name: string;
  brand: string;
  code: string;
  size: string;
  color: string;
  colorHex: string;
  qty: number;
  price: number;
  discount?: number;
  img: string;
}

const START: CartItem[] = [
  {
    id: 1,
    name: 'مانتو پاییزه کرم فروشگاه لیو',
    brand: 'فروشگاه لیو',
    code: 'کد PD-۱۶۰',
    size: 'سایز M',
    color: 'کرم',
    colorHex: '#c9b8a0',
    qty: 1,
    price: 2100000,
    discount: 28,
    img: IMG.blouse,
  },
  {
    id: 2,
    name: 'کت جین پانیدا',
    brand: 'پانیدا',
    code: 'کد ۳۱۱۵۵',
    size: 'سایز M',
    color: 'سرمه‌ای',
    colorHex: '#1d2d4f',
    qty: 1,
    price: 3499000,
    discount: 0,
    img: IMG.blouse,
  },
  {
    id: 3,
    name: 'ست بافت زنانه کرم',
    brand: 'فروشگاه لیو',
    code: 'کد ۵۵۰',
    size: 'سایز L',
    color: 'کرم',
    colorHex: '#c9b8a0',
    qty: 2,
    price: 1250000,
    discount: 12,
    img: IMG.knit,
  },
];

interface ShopState {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: Omit<CartItem, 'qty'> & { qty?: number }) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
  toast: string | null;
  notify: (msg: string) => void;
  wishlist: number[];
  toggleWish: (id: number) => void;
}

const ShopContext = createContext<ShopState | null>(null);

const wishlistKey = "leeo.wishlist.v1";

function readWishlist(): number[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(wishlistKey) ?? "[]");
    return Array.isArray(value) ? value.filter(id => Number.isSafeInteger(id) && id > 0) : [];
  } catch { return []; }
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1' ? START : []);
  const [toast, setToast] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);
  useEffect(() => {
    const refresh = (event?: StorageEvent) => { if (!event || event.key === wishlistKey || event.key === null) setWishlist(readWishlist()); };
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __t?: number }).__t);
    (window as unknown as { __t?: number }).__t = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const add: ShopState['add'] = useCallback(
    (item) => {
      setItems((prev) => {
        const found = prev.find((i) => i.id === item.id && i.size === item.size && i.color === item.color);
        if (found) {
          return prev.map((i) => (i === found ? { ...i, qty: i.qty + (item.qty ?? 1) } : i));
        }
        return [...prev, { ...item, qty: item.qty ?? 1 }];
      });
      notify('به سبد اضافه شد');
    },
    [notify],
  );

  const remove = useCallback((id: number) => setItems((prev) => prev.filter((i) => i.id !== id)), []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(9, qty)) } : i)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const toggleWish = useCallback((id: number) => {
    const current = readWishlist();
    const next = current.includes(id) ? current.filter(value => value !== id) : [...current, id];
    try { localStorage.setItem(wishlistKey, JSON.stringify(next)); } catch { /* Browser storage is optional. */ }
    setWishlist(next);
  }, []);

  const value = useMemo<ShopState>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    return { items, count, total, add, remove, setQty, clear, toast, notify, wishlist, toggleWish };
  }, [items, add, remove, setQty, clear, toast, notify, wishlist, toggleWish]);

  return (
    <ShopContext.Provider value={value}>
      {children}
      {/* توست پایین صفحه */}
      <div
        className={`fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 transition-all duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-bold text-white shadow-2xl">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </span>
          {toast ?? 'به سبد اضافه شد'}
        </div>
      </div>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
