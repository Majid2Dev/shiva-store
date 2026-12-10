'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { commerce } from '@/lib/commerce-client';

export type GuestLine = {
  productId: string; variantId: string; name: string; image: string; slug: string;
  detail?: string; price?: string; originalPrice?: string; quantity: number; serverQuantity?: number; excluded?: boolean;
};

type BasketLine = { variantId: string | number; quantity: number };
const storageKey = 'leeo.guest-basket.v1';
export const maxCartQuantity = 99;
const resetLines = (items: GuestLine[]) => items.flatMap(item => item.serverQuantity === undefined ? [] : [{ ...item, quantity: 0 }]);
const isId = (value: unknown) => typeof value === 'string' && /^[1-9][0-9]{0,18}$/.test(value);
function read(key = storageKey): GuestLine[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value.filter(item => item && isId(item.productId) && isId(item.variantId)
      && typeof item.name === 'string' && typeof item.image === 'string' && typeof item.slug === 'string'
      && Number.isInteger(item.quantity) && item.quantity >= 0 && item.quantity <= maxCartQuantity) : [];
  } catch { return []; }
}

function persist(lines: GuestLine[]) {
  localStorage.setItem(storageKey, JSON.stringify(lines));
}

type GuestCartState = {
  ready: boolean;
  lines: GuestLine[];
  saved: GuestLine[];
  add: (line: GuestLine) => void;
  quantity: (id: string, value: number) => void;
  select: (id: string | null, selected: boolean) => void;
  clear: () => void;
  markOrdered: () => void;
  save: (line: GuestLine) => void;
  restore: (line: GuestLine) => void;
  sync: <T extends { items: BasketLine[] }>(basket: T) => Promise<T>;
};
const GuestCart = createContext<GuestCartState | null>(null);
let pendingSync: Promise<{ items: BasketLine[] }> | undefined;

export function GuestCartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<GuestLine[]>([]);
  const [saved, setSaved] = useState<GuestLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const refresh = () => { setLines(read()); setSaved(read(storageKey + '.saved')); };
    refresh();
    setReady(true);
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  function update(transform: (current: GuestLine[]) => GuestLine[]) {
    const next = transform(read());
    persist(next);
    setLines(next);
  }
  function add(line: GuestLine) {
    update(current => {
      const existing = current.find(item => item.variantId === line.variantId);
      return [...current.filter(item => item.variantId !== line.variantId), {
        ...line, serverQuantity: existing?.serverQuantity, quantity: Math.min(maxCartQuantity, line.quantity + (existing?.quantity ?? 0)),
      }];
    });
  }
  async function sync<T extends { items: BasketLine[] }>(basket: T): Promise<T> {
    if (pendingSync) return pendingSync as Promise<T>;
    const job = async () => {
      let current = basket;
      for (const line of read()) {
        const previous = current.items.find(item => String(item.variantId) === line.variantId)?.quantity ?? 0;
        const baseline = line.serverQuantity ?? previous;
        const target = Math.min(maxCartQuantity, baseline + (line.excluded ? 0 : line.quantity));
        // Persist the absolute quantity before the request so retries do not add the same line twice.
        update(rows => rows.map(item => item.variantId === line.variantId ? { ...item, serverQuantity: baseline } : item));
        if (previous !== target) current = await commerce<T>('', {
          action: target === 0 ? 'remove' : previous > 0 ? 'replace' : 'add',
          productId: line.productId, variantId: line.variantId, quantity: previous > 0 ? target : target - previous,
        });
      }
      return current;
    };
    pendingSync = job();
    try { return await pendingSync as T; }
    finally { pendingSync = undefined; }
  }

  return <GuestCart.Provider value={{
    ready, lines: lines.filter(line => line.quantity > 0), saved, add, sync,
    quantity: (id, value) => update(current => current.flatMap(item => item.variantId !== id ? [item]
      : value > 0 ? [{ ...item, quantity: Math.min(maxCartQuantity, value) }] : resetLines([item]))),
    clear: () => update(resetLines),
    select: (id, selected) => update(current => current.map(item => id === null || item.variantId === id ? { ...item, excluded: !selected } : item)),
    markOrdered: () => update(current => current.filter(item => item.excluded && item.quantity > 0).map(item => ({ ...item, serverQuantity: undefined }))),
    save: line => {
      const next = [...read(storageKey + '.saved').filter(item => item.variantId !== line.variantId), line];
      localStorage.setItem(storageKey + '.saved', JSON.stringify(next));
      setSaved(next);
      update(current => current.flatMap(item => item.variantId !== line.variantId ? [item] : resetLines([item])));
    },
    restore: line => {
      add(line);
      const next = read(storageKey + '.saved').filter(item => item.variantId !== line.variantId);
      localStorage.setItem(storageKey + '.saved', JSON.stringify(next));
      setSaved(next);
    },
  }}>{children}</GuestCart.Provider>;
}
export function useGuestCart() {
  const state = useContext(GuestCart);
  if (!state) throw new Error('GuestCartProvider is missing');
  return state;
}
