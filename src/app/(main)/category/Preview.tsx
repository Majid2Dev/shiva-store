'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/catalog/preview';
import { IMG } from '@/lib/data';
import { faNum, toFa } from '@/lib/format';
import { useShop } from '@/components/cart/ShopProvider';
import { Stars } from '@/components/ui';
import { Toggle } from '@/components/storefront/ShopBody';
import { Bag, ChevronDown, ChevronLeft, Heart, HeartFill } from '@/components/Icons';

const BRANDS = ['فروشگاه لیو', 'گلباف', 'نیلگون', 'زارا'];
const PRICES = [
  { k: 'همه قیمت‌ها', min: 0, max: 99999999 },
  { k: 'تا ۱٬۵۰۰٬۰۰۰', min: 0, max: 1500000 },
  { k: '۱٬۵۰۰٬۰۰۰ تا ۳٬۰۰۰٬۰۰۰', min: 1500000, max: 3000000 },
  { k: 'بالای ۳٬۰۰۰٬۰۰۰', min: 3000000, max: 99999999 },
];

const SUBS = [
  { name: 'مانتو پاییزه', count: 24, img: IMG.shirt },
  { name: 'مانتو اداری', count: 15, img: IMG.knit },
  { name: 'پالتو زمستانی', count: 15, img: IMG.mom },
  { name: 'مانتو جلوباز', count: 12, img: IMG.set },
];

export default function CategoryPage() {
  const { wishlist, toggleWish, add } = useShop();
  const [price, setPrice] = useState(0);
  const [brands, setBrands] = useState<string[]>([]);
  const [onlyStock, setOnlyStock] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [openFilter, setOpenFilter] = useState(true);

  const range = PRICES[price];
  const list = PRODUCTS.filter((p) => {
    if (brands.length && !brands.includes(p.brand)) return false;
    if (p.price < range.min || p.price > range.max) return false;
    if (onlyStock && p.stock === 0) return false;
    if (onlySale && p.discount === 0) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10">
      <nav className="mb-4 flex items-center gap-1.5 text-[10px] text-gray-400">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <Link href="/products" className="hover:text-[#e06d69]">فروشگاه</Link>
        <ChevronLeft className="h-3 w-3" />
        <span className="text-gray-600">زنانه / مانتو و پالتو</span>
      </nav>

      {/* هدر دسته */}
      <div className="mb-5 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#fdf1f1] to-[#fae6e5] p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-[#e06d69]">
              کالکشن پاییزه ۱۴۰۵
            </span>
            <h1 className="text-2xl font-black text-gray-800 md:text-3xl">
              مانتو و <span className="text-[#e06d69]">پالتو</span>
            </h1>
            <p className="mt-2 max-w-md text-[12px] leading-6 text-gray-600">
              از مانتوی اداری تا پالتوی پشمی؛ همه در یک جا با سایزبندی کامل و ارسال رایگان.
            </p>
          </div>
          <div className="relative hidden h-32 w-40 shrink-0 md:block">
            <img src={IMG.set} alt="" className="absolute left-8 top-0 h-28 w-24 rounded-2xl object-cover shadow-lg" />
            <img src={IMG.shirt} alt="" className="absolute right-0 top-4 h-24 w-20 rounded-2xl object-cover shadow-lg" />
          </div>
        </div>
      </div>

      {/* زیردسته‌ها */}
      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {SUBS.map((s) => (
          <Link key={s.name} href="/products" className="group relative overflow-hidden rounded-2xl">
            <img src={s.img} alt={s.name} className="h-24 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-white">
              <span className="text-[11px] font-bold">{s.name}</span>
              <span className="text-[9px] text-white/70">{toFa(s.count)} محصول</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        {/* فیلترها */}
        <aside className="order-2 space-y-3 lg:order-1">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <button onClick={() => setOpenFilter((v) => !v)} className="flex w-full items-center justify-between">
              <span className="text-sm font-extrabold text-gray-800">فیلترها</span>
              <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${openFilter ? 'rotate-180' : ''}`} />
            </button>

            {openFilter && (
              <>
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <h4 className="mb-2 text-[11px] font-bold text-gray-700">بازه قیمت</h4>
                  <ul className="space-y-1">
                    {PRICES.map((p, i) => (
                      <li key={p.k}>
                        <button
                          onClick={() => setPrice(i)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] transition-colors ${
                            price === i ? 'bg-[#e06d69]/10 font-bold text-[#e06d69]' : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <span className={`h-3 w-3 rounded-full border ${price === i ? 'border-[#e06d69] bg-[#e06d69]' : 'border-gray-300'}`} />
                          {p.k}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-4">
                  <h4 className="mb-2 text-[11px] font-bold text-gray-700">برند</h4>
                  <ul className="space-y-1.5">
                    {BRANDS.map((b) => (
                      <li key={b}>
                        <label className="flex cursor-pointer items-center gap-2 text-[11px] text-gray-600">
                          <input
                            type="checkbox"
                            checked={brands.includes(b)}
                            onChange={() =>
                              setBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]))
                            }
                            className="h-3.5 w-3.5 rounded accent-[#e06d69]"
                          />
                          {b}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                  <Toggle label="فقط کالاهای موجود" checked={onlyStock} onChange={setOnlyStock} />
                  <Toggle label="فقط تخفیف‌دارها" checked={onlySale} onChange={setOnlySale} />
                </div>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h4 className="mb-2 text-[11px] font-bold text-gray-700">پیشنهاد ویژه</h4>
            <div className="flex items-center gap-2 rounded-xl bg-[#fdf1f1] p-2">
              <img src={IMG.blouse} alt="" className="h-16 w-14 rounded-lg object-cover" />
              <div>
                <p className="text-[10px] font-bold text-gray-800">مانتو پاییزه کرم</p>
                <p className="text-[10px] text-[#e06d69]">{faNum(1012000)} تومان</p>
                <Link href="/product" className="mt-1 inline-block text-[9px] font-bold text-gray-500 underline">
                  مشاهده
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* شبکه */}
        <div className="order-1 lg:order-2">
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3">
            <p className="text-[11px] font-bold text-gray-700">{toFa(list.length)} محصول</p>
            <p className="flex items-center gap-1 text-[10px] text-gray-400">
              مرتب‌سازی: <span className="font-bold text-gray-600">پیشنهادی</span>
              <ChevronDown className="h-3 w-3" />
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {list.map((p) => {
              const liked = wishlist.includes(p.id);
              const out = p.stock === 0;
              return (
                <div key={p.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white">
                  <div className="relative overflow-hidden">
                    <Link href={`/product/${p.slug}`}>
                      <img src={p.img} alt={p.name} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </Link>
                    {out && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                        <span className="rounded-full bg-gray-800 px-4 py-1.5 text-[11px] font-bold text-white">ناموجود</span>
                      </div>
                    )}
                    <button
                      onClick={() => toggleWish(p.id)}
                      className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 ${liked ? 'text-[#e06d69]' : 'text-gray-500'}`}
                      aria-label="علاقه‌مندی"
                    >
                      {liked ? <HeartFill className="h-3.5 w-3.5" /> : <Heart className="h-3.5 w-3.5" />}
                    </button>
                    {p.discount > 0 && (
                      <span className="absolute left-2 top-2 rounded-full bg-[#c94459] px-2 py-0.5 text-[9px] font-bold text-white">
                        ٪{toFa(p.discount)} تخفیف
                      </span>
                    )}
                  </div>

                  <div className="p-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[9px] font-bold text-[#e06d69]">{p.brand}</span>
                      <Stars value={p.rating} className="h-2 w-2" />
                    </div>
                    <p className="line-clamp-1 text-[12px] font-bold text-gray-800">{p.name}</p>
                    <div className="mt-1.5 flex items-center gap-1">
                      {p.colors.map((c) => (
                        <span key={c.hex} className="h-3 w-3 rounded-full ring-1 ring-gray-200" style={{ background: c.hex }} />
                      ))}
                      <span className="ms-auto text-[9px] text-gray-400">{p.sizes.join(' · ')}</span>
                    </div>
                    <p className="mt-2 text-[12px] font-extrabold text-[#e06d69]">{faNum(p.price)} تومان</p>
                    <button
                      onClick={() =>
                        add({
                          id: p.id,
                          name: p.name,
                          brand: p.brand,
                          code: `کد ${p.code}`,
                          size: p.sizes[0],
                          color: p.colors[0].name,
                          colorHex: p.colors[0].hex,
                          price: p.price,
                          img: p.img,
                        })
                      }
                      disabled={out}
                      className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#e06d69] py-2 text-[10px] font-bold text-white transition-colors hover:bg-[#d45853] disabled:bg-gray-200 disabled:text-gray-400"
                    >
                      <Bag className="h-3 w-3" />
                      افزودن به سبد
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {list.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
              <p className="text-sm font-bold text-gray-700">در این دسته با فیلترهای فعلی کالایی نیست</p>
              <button
                onClick={() => {
                  setBrands([]);
                  setPrice(0);
                  setOnlySale(false);
                  setOnlyStock(false);
                }}
                className="mt-3 text-[11px] font-bold text-[#e06d69]"
              >
                حذف فیلترها
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
