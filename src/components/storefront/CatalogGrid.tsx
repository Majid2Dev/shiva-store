'use client';

import { useState } from 'react';
import { PRODUCTS } from '@/lib/catalog/preview';
import { toFa } from '@/lib/format';
import { MarketCard } from '@/components/storefront/cards';
import { ChevronDown } from '@/components/Icons';

const CHIPS = [
  { k: 'همه', n: 12 },
  { k: 'بافت و پلیور', n: 3 },
  { k: 'تاپ و بلوز', n: 3 },
  { k: 'کت و مانتو', n: 3 },
  { k: 'شلوار', n: 1 },
  { k: 'بچگانه', n: 2 },
];

const SORTS = ['پیشنهادی', 'ارزان‌ترین', 'گران‌ترین', 'بیشترین تخفیف', 'محبوب‌ترین'];

export function CatalogGrid() {
  const [chip, setChip] = useState('همه');
  const [sort, setSort] = useState('پیشنهادی');
  const [sortOpen, setSortOpen] = useState(false);
  const [more, setMore] = useState(false);

  let list = PRODUCTS.filter((p) => chip === 'همه' || p.group === chip);
  if (sort === 'ارزان‌ترین') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'گران‌ترین') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'بیشترین تخفیف') list = [...list].sort((a, b) => b.discount - a.discount);
  if (sort === 'محبوب‌ترین') list = [...list].sort((a, b) => b.reviews - a.reviews);

  const shown = more ? list : list.slice(0, 8);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CHIPS.map((c) => (
            <button
              key={c.k}
              onClick={() => setChip(c.k)}
              className={`rounded-full px-3.5 py-2 text-[11px] font-bold transition-colors ${
                chip === c.k ? 'bg-[#1d2d4f] text-white' : 'bg-gray-100 text-gray-600 hover:bg-[#e06d69]/10 hover:text-[#e06d69]'
              }`}
            >
              {c.k} <span className={chip === c.k ? 'text-white/50' : 'text-gray-400'}>{toFa(c.n)}</span>
            </button>
          ))}
        </div>

        <div className="relative shrink-0">
          <button
            onClick={() => setSortOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-[11px] font-bold text-gray-600 md:w-52"
          >
            مرتب‌سازی: {sort}
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>
          {sortOpen && (
            <ul className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-xl">
              {SORTS.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => {
                      setSort(s);
                      setSortOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-right text-[11px] transition-colors hover:bg-[#e06d69]/5 hover:text-[#e06d69] ${
                      sort === s ? 'font-bold text-[#e06d69]' : 'text-gray-600'
                    }`}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <MarketCard key={p.id} p={p} />
        ))}
      </div>

      {!more && list.length > 8 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setMore(true)}
            className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-[11px] font-bold text-gray-600 transition-colors hover:border-[#e06d69] hover:text-[#e06d69]"
          >
            نمایش {toFa(list.length - 8)} کالای دیگر
          </button>
        </div>
      )}
    </>
  );
}
