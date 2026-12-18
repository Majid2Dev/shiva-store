'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from '@/components/Icons';
import { ProductPrice, QuickBuy } from '@/components/storefront/cards';
import type { Collection } from '@/lib/catalog/collections';
import { productHref } from '@/lib/product-href';
import { toFa } from '@/lib/format';

export function PurchaseSuggestions({ collections, cart = false }: { collections: Collection[]; cart?: boolean }) {
  const panel = useRef<HTMLElement>(null);
  const [size, setSize] = useState(2);
  const [offset, setOffset] = useState(0);
  const products = [...new Map(collections.flatMap(row => row.products).map(p => [p.id, p])).values()];
  const count = products.length;

  useEffect(() => {
    if (!panel.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setSize(width >= 960 ? 4 : width >= 660 ? 3 : 2);
    });
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, [count]);

  if (!count) return null;
  const pages = Math.ceil(count / size);
  const page = Math.min(Math.floor(offset / size), pages - 1);
  const navigation = 'grid size-8 place-items-center rounded-lg bg-gray-50 text-gray-700 disabled:opacity-30';

  return <section ref={panel} aria-label="پیشنهاد فروشگاه" className="mb-3 rounded-2xl bg-white px-3 py-2">
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <h2 className="truncate text-sm font-bold">{collections.length === 1 ? collections[0].title : 'پیشنهاد فروشگاه'}</h2>
      {pages > 1 && <div className="flex shrink-0 items-center gap-2 text-xs">
        <button type="button" className={navigation} aria-label="پیشنهادهای قبلی" disabled={!page}
          onClick={() => setOffset((page - 1) * size)}><ChevronRight className="size-4" /></button>
        <span aria-live="polite">{toFa(page + 1)} از {toFa(pages)}</span>
        <button type="button" className={navigation} aria-label="پیشنهادهای بعدی" disabled={page === pages - 1}
          onClick={() => setOffset((page + 1) * size)}><ChevronLeft className="size-4" /></button>
      </div>}
    </div>
    <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(' + size + ', minmax(0, 1fr))' }}>
      {products.slice(page * size, (page + 1) * size).map(p => (
        <article key={p.id} className="min-w-0 rounded-xl border border-gray-100 p-1.5 [&_a:empty]:hidden">
          <Link href={productHref(p, p.collectionVariantId)} title={p.name}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-1.5 hover:text-coral sm:gap-x-2">
            <img src={p.img} alt="" className="size-9 rounded-lg object-cover sm:row-span-2 sm:size-14" />
            <div className="contents">
              <p className="truncate text-[11px] font-bold sm:text-xs">{p.name}</p>
              <div className="col-span-2 mt-1 flex justify-start sm:col-span-1 sm:mt-0">
                {p.live?.available ? <ProductPrice product={p} size="sm" showOriginal={false} /> :
                  <span className="text-xs text-gray-500">ناموجود</span>}
              </div>
            </div>
          </Link>
          {cart && p.live?.variantId && <QuickBuy p={p} />}
        </article>
      ))}
    </div>
  </section>;
}
