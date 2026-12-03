'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/catalog/preview';
import { PRODUCTS } from '@/lib/catalog/preview';
import { faNum, oldPrice, toFa } from '@/lib/format';
import { useShop } from '@/components/cart/ShopProvider';
import { Countdown, QtyStepper, Stars } from '@/components/ui';
import { ProductCard } from '@/components/storefront/cards';
import {
  Alert,
  Bag,
  Bolt,
  Check,
  ChevronLeft,
  Heart,
  HeartFill,
  Refresh,
  Search,
  Share,
  Shield,
  Star,
  Truck,
  Zoom,
} from '@/components/Icons';

export function ProductDetail({ p }: { p: Product }) {
  const { add, wishlist, toggleWish, notify } = useShop();
  const gallery = p.gallery ?? [p.img, PRODUCTS[0].img, PRODUCTS[3].img, PRODUCTS[6].img, PRODUCTS[8].img];
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'reviews' | 'qa'>('desc');
  const [warn, setWarn] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(true);

  const liked = wishlist.includes(p.id);
  const old = oldPrice(p.price, p.discount);

  const addToCart = () => {
    if (!size) {
      setWarn(true);
      return;
    }
    add({
      id: p.id,
      name: p.name,
      brand: p.brand,
      code: `کد ${p.code}`,
      size: `سایز ${size}`,
      color: p.colors[color].name,
      colorHex: p.colors[color].hex,
      qty,
      price: p.price,
      img: p.img,
    });
    setWarn(false);
  };

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pb-16">
        <nav className="mb-4 flex items-center gap-1.5 text-[10px] text-gray-400">
          <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
          <ChevronLeft className="h-3 w-3" />
          <Link href="/category" className="hover:text-[#e06d69]">زنانه</Link>
          <ChevronLeft className="h-3 w-3" />
          <Link href="/category" className="hover:text-[#e06d69]">مانتو و پالتو</Link>
          <ChevronLeft className="h-3 w-3" />
          <span className="text-gray-600">{p.name}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* گالری */}
          <div className="order-1">
            <div className="flex gap-3">
              <div className="relative flex-1 overflow-hidden rounded-3xl border border-gray-100 bg-white">
                <img src={gallery[img]} alt={p.name} className="aspect-square w-full object-cover" />
                <div className="absolute right-4 top-4 flex flex-col gap-2">
                  <button
                    onClick={() => toggleWish(p.id)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm ${liked ? 'text-[#e06d69]' : 'text-gray-500'}`}
                    aria-label="علاقه‌مندی"
                  >
                    {liked ? <HeartFill className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => notify('لینک محصول کپی شد')}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm"
                    aria-label="اشتراک‌گذاری"
                  >
                    <Share className="h-4 w-4" />
                  </button>
                </div>

                <div className="absolute left-4 top-4 flex flex-col gap-2">
                  {p.badge === 'new' && <span className="rounded-full bg-[#e06d69] px-3 py-1.5 text-[10px] font-bold text-white">جدید</span>}
                  {p.discount > 0 && (
                    <span className="rounded-full bg-[#c94459] px-3 py-1.5 text-[10px] font-bold text-white">٪{toFa(p.discount)} تخفیف</span>
                  )}
                </div>

                <button className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm" aria-label="بزرگ‌نمایی">
                  <Zoom className="h-4 w-4" />
                </button>
              </div>

              <div className="flex w-16 shrink-0 flex-col gap-2">
                {gallery.map((g, i) => (
                  <button
                    key={g + i}
                    onClick={() => setImg(i)}
                    className={`overflow-hidden rounded-xl border-2 transition-all ${
                      img === i ? 'border-[#e06d69]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={g} alt="" className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* اطلاعات */}
          <div className="order-2">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-black leading-8 text-gray-800 md:text-2xl">{p.name}</h1>
                <p className="mt-2 flex items-center gap-2 text-[11px] text-gray-500">
                  برند: <span className="font-bold text-[#e06d69]">{p.brand}</span>
                  <span className="text-gray-300">|</span>
                  کد کالا: <span className="font-bold text-gray-700" dir="ltr">{p.code}</span>
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1.5 text-[10px] font-bold text-amber-600">
                {toFa(p.rating.toFixed(1))}
                <Star className="h-3 w-3" />
                <span className="text-amber-500/70">({toFa(p.reviews)} نظر)</span>
              </span>
            </div>

            {/* قیمت */}
            <div className="mt-4 rounded-2xl bg-gradient-to-l from-[#fdf1f1] to-[#fae6e5] p-4">
              <div className="flex items-center justify-between">
                <div>
                  {p.discount > 0 && (
                    <p className="flex items-center gap-2 text-[11px] text-gray-400">
                      <span className="line-through">{faNum(old)}</span>
                      <span className="rounded bg-[#e06d69] px-1.5 py-0.5 text-[9px] font-bold text-white">٪{toFa(p.discount)}</span>
                    </p>
                  )}
                  <p className="mt-1 text-2xl font-black text-[#e06d69]">{faNum(p.price)} <span className="text-[11px] font-bold text-gray-500">تومان</span></p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500">پایان تخفیف:</span>
                  <Countdown size="sm" hours={4} minutes={22} seconds={13} />
                </div>
              </div>
            </div>

            {/* رنگ */}
            <div className="mt-5">
              <p className="mb-2 flex items-center justify-between text-[11px] font-bold text-gray-700">
                <span>
                  رنگ: <span className="text-gray-500">{p.colors[color].name}</span>
                </span>
                <span className="text-[10px] font-normal text-gray-400">{toFa(p.colors.length)} رنگ موجود</span>
              </p>
              <div className="flex items-center gap-2">
                {p.colors.map((c, i) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                      color === i ? 'ring-2 ring-[#e06d69] ring-offset-2' : 'ring-1 ring-gray-200'
                    }`}
                    style={{ background: c.hex }}
                  >
                    {color === i && <Check className="h-4 w-4 text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            {/* سایز */}
            <div className="mt-5">
              <p className="mb-2 flex items-center justify-between text-[11px] font-bold text-gray-700">
                <span>سایز:</span>
                <Link href="/policies" className="text-[10px] font-normal text-[#e06d69]">
                  راهنمای سایز ↗
                </Link>
              </p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s, i) => {
                  const disabled = p.sizes.length > 3 && i === 3;
                  return (
                    <button
                      key={s}
                      disabled={disabled}
                      onClick={() => {
                        setSize(s);
                        setWarn(false);
                      }}
                      className={`flex h-10 min-w-[46px] items-center justify-center rounded-[14px] px-3 text-[11px] font-bold transition-all ${
                        size === s
                          ? 'bg-[#1d2d4f] text-white'
                          : disabled
                            ? 'cursor-not-allowed bg-gray-50 text-gray-300 line-through'
                            : 'bg-[#f1f1f4] text-gray-700 hover:bg-[#e06d69]/10 hover:text-[#e06d69]'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              {warn && (
                <p className="mt-2 flex items-center gap-1 text-[10px] font-bold text-amber-600">
                  <Alert className="h-3.5 w-3.5" /> لطفا یک سایز انتخاب کنید
                </p>
              )}
            </div>

            {/* خرید */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <QtyStepper value={qty} onChange={setQty} max={4} />
              <button
                onClick={addToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#e06d69] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]"
              >
                <Bag className="h-4 w-4" />
                افزودن به سبد خرید
              </button>
              <button
                onClick={addToCart}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#1d2d4f] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#16203a]"
              >
                <Bolt className="h-4 w-4" />
                خرید فوری
              </button>
            </div>

            {/* مزیت‌ها */}
            <div className="mt-5 grid grid-cols-4 gap-2">
              {[
                { i: Truck, t: 'ارسال سریع' },
                { i: Refresh, t: 'ضمانت بازگشت' },
                { i: Shield, t: 'ضمانت اصالت' },
                { i: Star, t: 'تضمین کیفیت' },
              ].map((t) => (
                <div key={t.t} className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-white py-2.5">
                  <t.i className="h-4 w-4 text-[#e06d69]" />
                  <span className="text-[9px] font-bold text-gray-600">{t.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* تب‌ها */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-100 bg-white">
          <div className="flex items-center gap-1 border-b border-gray-100 px-3">
            {[
              { k: 'desc' as const, t: 'توضیحات و مشخصات' },
              { k: 'reviews' as const, t: `نظرات کاربران ${toFa(p.reviews)}` },
              { k: 'qa' as const, t: 'پرسش و پاسخ ۱۴' },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setTab(t.k)}
                className={`relative px-4 py-3.5 text-[11px] font-bold transition-colors ${
                  tab === t.k ? 'text-[#e06d69]' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.t}
                {tab === t.k && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#e06d69]" />}
              </button>
            ))}
          </div>

          <div className="p-5 md:p-7">
            {tab === 'desc' && (
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-sm font-extrabold text-gray-800">توضیحات محصول</h3>
                  <p className="text-[12px] leading-7 text-gray-600">{p.desc}</p>
                  <p className="mt-3 text-[12px] leading-7 text-gray-600">
                    طراحی مینیمال و برش مدرن این محصول باعث می‌شود به‌راحتی با انواع شومیز، شلوار و شال ست شود. آستر داخلی
                    نرم، جیب‌های کاربردی و دکمه‌های مخفی از دیگر جزئیات این محصول هستند.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {[
                      'پارچه کرپ درجه یک با ایستایی عالی',
                      'آستر داخلی نرم و ضدحساسیت',
                      'دوخت تمیز با دکمه‌های مخفی',
                      'قابل شست‌وشو با آب سرد',
                      'تولید ایران با کنترل کیفیت سه‌مرحله‌ای',
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[11px] text-gray-600">
                        <Check className="h-3.5 w-3.5 text-[#e06d69]" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button onClick={() => setSpecsOpen((v) => !v)} className="mb-3 flex w-full items-center justify-between">
                    <h3 className="text-sm font-extrabold text-gray-800">مشخصات</h3>
                    <ChevronLeft className={`h-4 w-4 text-gray-400 transition-transform ${specsOpen ? '-rotate-90' : 'rotate-0'}`} />
                  </button>
                  {specsOpen && (
                    <dl className="overflow-hidden rounded-xl border border-gray-100 text-[11px]">
                      {[
                        ['جنس', p.material],
                        ['آستر', 'دارد (ویسکوز)'],
                        ['قد لباس', '۹۵ سانتی‌متر'],
                        ['نوع یقه', 'یقه انگلیسی'],
                        ['فصل', p.season],
                        ['کشور تولید', 'ایران'],
                        ['کد کالا', p.code],
                      ].map(([k, v], i) => (
                        <div key={k} className={`flex items-center justify-between px-4 py-2.5 ${i % 2 ? 'bg-white' : 'bg-[#f7f7f8]'}`}>
                          <dt className="text-gray-500">{k}</dt>
                          <dd className="font-bold text-gray-700">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-6 rounded-2xl bg-[#f7f7f8] p-4">
                  <div className="text-center">
                    <p className="text-2xl font-black text-gray-800">{toFa(p.rating.toFixed(1))}</p>
                    <Stars value={p.rating} className="mt-1 h-3 w-3" />
                    <p className="mt-1 text-[9px] text-gray-400">از {toFa(p.reviews)} نظر</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <span className="w-3 text-[9px] text-gray-400">{toFa(s)}</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                          <div className="h-full rounded-full bg-amber-400" style={{ width: `${s === 5 ? 78 : s === 4 ? 15 : s === 3 ? 5 : 1}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { n: 'نگار م.', d: '۲ روز پیش', t: 'پارچه‌اش خیلی خوش‌دست و باکلاسه، دقیقاً همون کرمی که تو عکس بود. سایز M برای قد ۱۶۸ کاملاً اندازه بود.' },
                    { n: 'سمیرا ک.', d: '۵ روز پیش', t: 'دوختش تمیزه و آستر داره که خیلی مهمه. فقط کمی بلندتر از تصورم بود که با کفش پاشنه‌دار عالی شد.' },
                    { n: 'الهام ر.', d: '۱ هفته پیش', t: 'بسته‌بندی خیلی شیک بود، انگار هدیه گرفته باشی. ارسال هم دو روزه رسید.' },
                  ].map((r) => (
                    <div key={r.n} className="rounded-xl border border-gray-100 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[11px] font-bold text-gray-800">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e06d69]/10 text-[9px] text-[#e06d69]">
                            {r.n[0]}
                          </span>
                          {r.n}
                        </span>
                        <Stars value={5} className="h-2.5 w-2.5" />
                      </div>
                      <p className="text-[11px] leading-6 text-gray-600">{r.t}</p>
                      <p className="mt-2 text-[9px] text-gray-400">{r.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'qa' && (
              <div className="space-y-3">
                {[
                  { q: 'این مدل آستر دارد؟', a: 'بله، آستر ویسکوز دارد و کاملاً ضدحساسیت است.' },
                  { q: 'برای قد ۱۷۰ سایز L مناسبه؟', a: 'بله، قد لباس ۹۵ سانتی‌متر است و برای قد ۱۶۵ تا ۱۷۲ سایز L مناسب است.' },
                  { q: 'امکان تعویض سایز هست؟', a: 'تا ۷ روز بدون قید و شرط تعویض سایز انجام می‌شود.' },
                ].map((x) => (
                  <div key={x.q} className="rounded-xl border border-gray-100 p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold text-gray-800">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-[#e06d69]/10 text-[9px] text-[#e06d69]">پ</span>
                      {x.q}
                    </p>
                    <p className="mt-2 border-t border-gray-100 pt-2 text-[11px] leading-6 text-gray-600">{x.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* محصولات مرتبط */}
        <div className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-lg font-black text-gray-800">محصولات مرتبط</h2>
            <Link href="/products" className="flex items-center gap-1 text-[11px] font-bold text-[#e06d69]">
              مشاهده همه <ChevronLeft className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).map((x) => (
              <ProductCard key={x.id} p={x} />
            ))}
          </div>
        </div>
      </div>

      {/* نوار چسبان پایین */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <img src={p.img} alt="" className="h-11 w-10 rounded-lg object-cover" />
            <div>
              <p className="line-clamp-1 text-[11px] font-bold text-gray-800">{p.name}</p>
              <p className="text-[9px] text-gray-400">
                برند: {p.brand} • رنگ: {p.colors[color].name} • سایز: {size ?? '—'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-[13px] font-extrabold text-[#e06d69] sm:block">{faNum(p.price)} تومان</span>
            <button
              onClick={addToCart}
              className="flex items-center gap-1.5 rounded-xl bg-[#e06d69] px-4 py-2.5 text-[11px] font-bold text-white"
            >
              <Bag className="h-3.5 w-3.5" />
              افزودن به سبد
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
