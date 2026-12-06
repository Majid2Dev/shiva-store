'use client';

import { LiveCheckout } from '@/components/storefront/LiveCheckout';
import { useState } from 'react';
import Link from 'next/link';
import { useShop } from '@/components/cart/ShopProvider';
import { MiniCard } from '@/components/storefront/cards';
import { QtyStepper } from '@/components/ui';
import { PRODUCTS } from '@/lib/catalog/preview';
import { faNum, oldPrice, toFa } from '@/lib/format';
import {
  Bag,
  Check,
  ChevronLeft,
  Clock,
  Lock,
  Phone,
  Refresh,
  Shield,
  Tag,
  Trash,
  Truck,
} from '@/components/Icons';

const SAVED = { name: 'شومیز لینن زارا عنابی', price: 524650, img: PRODUCTS[9].img };

export default function CartPage() {
  return process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1' ? <PreviewCart /> : <div className="mx-auto max-w-7xl px-4 pb-10"><h1 className="mb-4 text-xl font-black">سبد خرید</h1><LiveCheckout /></div>;
}

function PreviewCart() {
  const { items, setQty, remove, clear, total } = useShop();
  const [selected, setSelected] = useState<number[]>(items.map((i) => i.id));
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState<string | null>(null);

  const toggle = (id: number) => setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const allOn = items.length > 0 && selected.length === items.length;

  const chosen = items.filter((i) => selected.includes(i.id));
  const subtotal = chosen.reduce((s, i) => s + i.price * i.qty, 0);
  const saved = chosen.reduce((s, i) => s + (i.discount ? oldPrice(i.price, i.discount) - i.price : 0) * i.qty, 0);
  const couponOff = applied ? Math.round(subtotal * 0.25) : 0;
  const payable = subtotal - couponOff;
  const freeShip = subtotal >= 500000;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-black text-gray-800 md:text-2xl">
          سبد خرید <span className="text-[13px] font-normal text-gray-400">— {toFa(items.length)} کالا</span>
        </h1>
        <div className="flex items-center gap-3 text-[11px]">
          <Link href="/products" className="flex items-center gap-1 font-bold text-[#e06d69]">
            ادامه خرید <ChevronLeft className="h-3 w-3" />
          </Link>
          <span className="text-gray-300">|</span>
          <button onClick={clear} className="text-gray-400 hover:text-red-500">
            خالی کردن سبد
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        {/* لیست */}
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3">
            <label className="flex cursor-pointer items-center gap-2 text-[11px] font-bold text-gray-700">
              <input
                type="checkbox"
                checked={allOn}
                onChange={() => setSelected(allOn ? [] : items.map((i) => i.id))}
                className="h-4 w-4 rounded accent-[#e06d69]"
              />
              انتخاب همه ({toFa(items.length)} کالا)
            </label>
            <span className="text-[10px] text-gray-400">ارسال رایگان برای خرید بالای ۵۰۰ هزار تومان</span>
          </div>

          {items.map((item) => {
            const on = selected.includes(item.id);
            const old = item.discount ? oldPrice(item.price, item.discount) : 0;
            return (
              <div key={item.id + item.size} className="rounded-2xl border border-gray-100 bg-white p-4">
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(item.id)}
                    className="mt-1 h-4 w-4 shrink-0 rounded accent-[#e06d69]"
                  />
                  <img src={item.img} alt={item.name} className="h-28 w-24 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[13px] font-bold text-gray-800">{item.name}</h3>
                        <p className="mt-1 text-[10px] text-gray-400">
                          کد: {item.code} • رنگ: {item.color} • سایز: {item.size}
                        </p>
                      </div>
                      <button onClick={() => remove(item.id)} className="text-gray-300 hover:text-red-500" aria-label="حذف">
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <QtyStepper small value={item.qty} onChange={(v) => setQty(item.id, v)} max={4} />
                        <span className="text-[9px] text-gray-400">حداکثر ۴ عدد</span>
                      </div>
                      <div className="text-left">
                        {old > 0 && (
                          <p className="flex items-center gap-1.5 text-[10px] text-gray-400">
                            <span className="line-through">{faNum(old * item.qty)}</span>
                            <span className="text-emerald-600">سود شما: {faNum((old - item.price) * item.qty)}</span>
                          </p>
                        )}
                        <p className="text-[13px] font-extrabold text-[#e06d69]">{faNum(item.price * item.qty)} تومان</p>
                        <p className="text-[9px] text-gray-400">هر عدد: {faNum(item.price)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {items.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
              <Bag className="mx-auto h-10 w-10 text-gray-300" />
              <p className="mt-3 text-sm font-bold text-gray-700">سبد خرید شما خالی است</p>
              <Link href="/products" className="mt-3 inline-block rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">
                رفتن به فروشگاه
              </Link>
            </div>
          )}

          {/* ذخیره برای بعد */}
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center gap-1.5 text-[12px] font-bold text-gray-800">
              ذخیره برای بعد <span className="text-[10px] font-normal text-gray-400">(۱)</span>
            </h3>
            <div className="flex items-center gap-3 rounded-xl bg-[#f7f7f8] p-2.5">
              <img src={SAVED.img} alt="" className="h-14 w-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-[11px] font-bold text-gray-700">{SAVED.name}</p>
                <p className="text-[10px] font-bold text-[#e06d69]">{faNum(SAVED.price)} تومان</p>
              </div>
              <button className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-bold text-gray-600 shadow-sm">
                انتقال به سبد
              </button>
            </div>
          </div>

          {/* پیشنهاد ویژه */}
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 text-[12px] font-bold text-gray-800">پیشنهاد ویژه برای شما</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {PRODUCTS.slice(5, 9).map((p) => (
                <MiniCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </div>

        {/* خلاصه */}
        <aside className="space-y-3 lg:sticky lg:top-[200px] lg:self-start">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            {freeShip && (
              <div className="mb-3 rounded-xl bg-emerald-50 px-3 py-2 text-center text-[10px] font-bold text-emerald-700">
                تبریک! ارسال سفارش شما رایگان شد 🎉
              </div>
            )}

            <ul className="space-y-2.5 text-[11px]">
              <li className="flex items-center justify-between">
                <span className="text-gray-500">قیمت کالاها ({toFa(chosen.length)})</span>
                <span className="font-bold text-gray-700">{faNum(subtotal)}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-500">تخفیف کالاها</span>
                <span className="font-bold text-emerald-600">- {faNum(saved)}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-500">هزینه ارسال</span>
                <span className={freeShip ? 'font-bold text-emerald-600' : 'font-bold text-gray-700'}>
                  {freeShip ? 'رایگان' : faNum(145000)}
                </span>
              </li>
              {applied && (
                <li className="flex items-center justify-between">
                  <span className="text-gray-500">کد تخفیف ({applied})</span>
                  <span className="font-bold text-emerald-600">- {faNum(couponOff)}</span>
                </li>
              )}
            </ul>

            <div className="mt-3 flex items-center gap-1.5 border-t border-gray-100 pt-3">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="کد تخفیف"
                className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2 text-[10px] outline-none focus:border-[#e06d69]"
              />
              <button
                onClick={() => coupon && setApplied(coupon.toUpperCase())}
                className="rounded-lg bg-[#1d2d4f] px-3 py-2 text-[10px] font-bold text-white"
              >
                اعمال
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['PAD25', 'WELCOME10', 'FREESHIP'].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCoupon(c);
                    setApplied(c);
                  }}
                  className="rounded-md bg-[#f1f1f4] px-2 py-1 text-[9px] font-bold text-gray-500 hover:bg-[#e06d69]/10 hover:text-[#e06d69]"
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="text-[11px] font-bold text-gray-700">مبلغ قابل پرداخت</span>
              <span className="text-[15px] font-black text-[#e06d69]">{faNum(payable)} <span className="text-[9px] font-bold text-gray-500">تومان</span></span>
            </div>
            {saved > 0 && <p className="mt-1.5 text-center text-[10px] font-bold text-emerald-600">شما {faNum(saved)} تومان سود کردید!</p>}

            <Link
              href="/checkout"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#e06d69] py-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]"
            >
              ادامه فرایند خرید
              <ChevronLeft className="h-4 w-4" />
            </Link>

            <ul className="mt-3 space-y-2 border-t border-gray-100 pt-3">
              {[
                { i: Lock, t: 'پرداخت امن' },
                { i: Refresh, t: '۷ روز مرجوعی' },
                { i: Shield, t: 'ضمانت اصالت' },
              ].map((x) => (
                <li key={x.t} className="flex items-center gap-2 text-[10px] text-gray-500">
                  <x.i className="h-3.5 w-3.5 text-[#e06d69]" /> {x.t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h4 className="flex items-center gap-1.5 text-[11px] font-bold text-gray-800">
              <Phone className="h-3.5 w-3.5 text-[#e06d69]" />
              سوالی درباره سفارش داری؟
            </h4>
            <p className="mt-1.5 text-[10px] leading-5 text-gray-500">
              کارشناسان ما هر روز از ۹ تا ۲۱ پاسخگوی شما هستند.
            </p>
            <a href="tel:01791513204" className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-[#e06d69]/10 py-2 text-[10px] font-bold text-[#e06d69]">
              تماس با پشتیبانی
            </a>
          </div>
        </aside>
      </div>

      {/* نوار مزیت‌ها */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { i: Truck, t: 'ارسال سریع', d: '۲ تا ۴ روز کاری' },
          { i: Refresh, t: 'بازگشت آسان', d: 'تا ۷ روز' },
          { i: Lock, t: 'پرداخت امن', d: 'درگاه شاپرک' },
          { i: Clock, t: 'پشتیبانی', d: 'هر روز ۹ تا ۲۱' },
        ].map((x) => (
          <div key={x.t} className="flex items-center gap-2.5 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e06d69]/10">
              <x.i className="h-4 w-4 text-[#e06d69]" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-gray-800">{x.t}</p>
              <p className="text-[9px] text-gray-400">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
