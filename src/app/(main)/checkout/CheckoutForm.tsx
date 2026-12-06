'use client';

import { LiveCheckout } from '@/components/storefront/LiveCheckout';
import { useState } from 'react';
import type { Collection } from '@/lib/catalog/collections';
import { ProductCard } from '@/components/storefront/cards';
import Link from 'next/link';
import { useShop } from '@/components/cart/ShopProvider';
import { faNum, oldPrice, toFa } from '@/lib/format';
import { Bag, Check, CheckCircle, ChevronLeft, ChevronRight, Clock, Lock, Pin, Shield, Truck, Wallet } from '@/components/Icons';

const STEPS = ['سبد خرید', 'اطلاعات ارسال', 'روش ارسال', 'پرداخت و ثبت'];

const METHODS = [
  { id: 'post', t: 'پست پیشتاز', d: '۲ تا ۴ روز کاری', price: 145000, chip: null as string | null, icon: Truck },
  { id: 'tipax', t: 'ارسال فوری (تیپاکس)', d: '۱ تا ۲ روز کاری', price: 85000, chip: 'سریع‌ترین', icon: Clock },
  { id: 'pickup', t: 'دریافت حضوری', d: 'آماده‌سازی در ۲۴ ساعت', price: 0, chip: 'رایگان', icon: Pin },
];

const SLOTS = [
  { t: 'امروز', h: '۹ تا ۱۲', off: false },
  { t: 'امروز', h: '۱۲ تا ۱۵', off: true },
  { t: 'امروز', h: '۱۵ تا ۱۸', off: false },
  { t: 'فردا', h: '۹ تا ۱۲', off: false },
  { t: 'فردا', h: '۱۲ تا ۱۵', off: false },
  { t: 'فردا', h: '۱۵ تا ۱۸', off: false },
];

export function CheckoutForm({ recommendations, preview }: { recommendations: Collection[]; preview: boolean }) {
  const { items, setQty, remove, total } = useShop();
  const [step, setStep] = useState(3);
  const [method, setMethod] = useState('post');
  const [slot, setSlot] = useState(0);
  const [pay, setPay] = useState('gateway');
  const [done, setDone] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const saved = items.reduce((s, i) => s + (i.discount ? oldPrice(i.price, i.discount) - i.price : 0) * i.qty, 0);
  const coupon = Math.round(subtotal * 0.23);
  const ship = subtotal >= 500000 ? 0 : METHODS.find((m) => m.id === method)?.price ?? 0;
  const payable = Math.max(0, subtotal - coupon + ship);

  const suggestions = recommendations.map(collection => {
    const products = collection.products.filter(product => product.live?.available && !items.some(item => item.id === product.id));
    if (!products.length) return null;
    return (
      <section key={collection.slug} className="mb-6" aria-labelledby={'checkout-' + collection.slug}>
        <h2 id={'checkout-' + collection.slug} className="mb-3 text-lg font-bold">{collection.title}</h2>
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {products.map(product => <div key={product.id} className="w-40 shrink-0 sm:w-48"><ProductCard p={product} /></div>)}
        </div>
      </section>
    );
  });

  if (!preview) return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 pb-16">
      <h1 className="text-xl font-black">نهایی‌کردن خرید</h1>
      <LiveCheckout checkout />
      <Link href="/products" className="inline-block text-sm font-bold text-[#a33e3c]">بازگشت به محصولات</Link>
      {suggestions}
    </div>
  );

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-16">
        <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle className="h-9 w-9 text-emerald-500" />
          </span>
          <h1 className="mt-4 text-xl font-black text-gray-800">سفارش شما ثبت شد!</h1>
          <p className="mt-2 text-[12px] leading-7 text-gray-500">
            کد پیگیری سفارش: <b className="text-[#e06d69]" dir="ltr">PD-۹۸۲۳۴۱</b>
            <br />
            همکاران ما به‌زودی برای هماهنگی ارسال با شما تماس می‌گیرند.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/dashboard" className="rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">
              پیگیری سفارش
            </Link>
            <Link href="/products" className="rounded-xl border border-gray-200 px-5 py-2.5 text-[11px] font-bold text-gray-600">
              ادامه خرید
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      {/* پله‌ها */}
      <div className="mb-6 flex items-center justify-center gap-1 overflow-x-auto pb-2 md:gap-3">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const active = n === step;
          const passed = n < step;
          return (
            <div key={s} className="flex items-center">
              <button onClick={() => setStep(n)} className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-[#e06d69] text-white shadow-lg shadow-[#e06d69]/30'
                      : passed
                        ? 'bg-emerald-500 text-white'
                        : 'border border-gray-200 bg-white text-gray-400'
                  }`}
                >
                  {passed ? <Check className="h-4 w-4" /> : toFa(n)}
                </span>
                <span className={`whitespace-nowrap text-[10px] ${active ? 'font-bold text-[#e06d69]' : 'text-gray-400'}`}>{s}</span>
              </button>
              {i < STEPS.length - 1 && <span className={`mx-1 mb-4 h-0.5 w-8 md:w-16 ${passed ? 'bg-emerald-400' : 'bg-gray-200'}`} />}
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {/* مرحله ۲ — اطلاعات ارسال */}
          {step === 2 && (
            <div className="rounded-2xl border border-gray-100 bg-white p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-gray-800">
                <Pin className="h-4 w-4 text-[#e06d69]" /> اطلاعات ارسال
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { l: 'نام و نام خانوادگی', p: 'علی محمدی' },
                  { l: 'شماره موبایل', p: '۰۹۱۲۳۴۵۶۷۸۹' },
                  { l: 'استان', p: 'گلستان' },
                  { l: 'شهر', p: 'گرگان' },
                  { l: 'کد پستی', p: '۴۹۱۳۷۴۴۵۶۷' },
                  { l: 'پلاک / واحد', p: '۱۲ / ۳' },
                ].map((f) => (
                  <label key={f.l} className="block">
                    <span className="mb-1.5 block text-[10px] font-bold text-gray-600">{f.l} *</span>
                    <input
                      defaultValue={f.p}
                      className="w-full rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                    />
                  </label>
                ))}
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-bold text-gray-600">آدرس کامل *</span>
                  <textarea
                    defaultValue="گلستان، گرگان، بلوار خلیج‌فارس، کوچه ۱۲، ساختمان نگین، طبقه ۲"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                  />
                </label>
              </div>
              <button
                onClick={() => setStep(3)}
                className="mt-4 flex items-center gap-1.5 rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white"
              >
                ادامه به روش ارسال <ChevronLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* مرحله ۳ — روش ارسال */}
          {step === 3 && (
            <>
              <div className="rounded-2xl border border-gray-100 bg-white p-5">
                <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-gray-800">
                  <Truck className="h-4 w-4 text-[#e06d69]" /> روش ارسال
                </h2>
                <div className="grid gap-3 md:grid-cols-3">
                  {METHODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMethod(m.id)}
                      className={`relative rounded-xl border p-4 text-right transition-all ${
                        method === m.id ? 'border-[#e06d69] bg-[#fdf1f1]' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {m.chip && (
                        <span
                          className={`absolute left-3 top-3 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                            m.chip === 'رایگان' ? 'bg-emerald-500 text-white' : 'bg-[#e06d69] text-white'
                          }`}
                        >
                          {m.chip}
                        </span>
                      )}
                      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${method === m.id ? 'bg-[#e06d69] text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <m.icon className="h-4 w-4" />
                      </span>
                      <p className="mt-3 text-[12px] font-bold text-gray-800">{m.t}</p>
                      <p className="mt-1 text-[10px] text-gray-400">{m.d}</p>
                      <p className={`mt-2 text-[11px] font-extrabold ${m.price === 0 ? 'text-emerald-600' : 'text-[#e06d69]'}`}>
                        {m.price === 0 ? 'رایگان' : `${faNum(m.price)} ت`}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-sm font-extrabold text-gray-800">
                    <Clock className="h-4 w-4 text-[#e06d69]" /> زمان تحویل
                  </h2>
                  <p className="text-[10px] text-gray-400">بازه زمانی دلخواه خود را انتخاب کنید.</p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SLOTS.map((s, i) => (
                    <button
                      key={i}
                      disabled={s.off}
                      onClick={() => setSlot(i)}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        s.off
                          ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300'
                          : slot === i
                            ? 'border-[#e06d69] bg-[#fdf1f1]'
                            : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <p className="text-[11px] font-bold">{s.t}</p>
                      <p className="mt-1 text-[10px]">{s.h}</p>
                      {s.off && <p className="mt-1 text-[8px]">تکمیل</p>}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <button onClick={() => setStep(2)} className="flex items-center gap-1 text-[11px] text-gray-400">
                    <ChevronRight className="h-3.5 w-3.5" /> بازگشت
                  </button>
                  <button onClick={() => setStep(4)} className="flex items-center gap-1.5 rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">
                    ادامه به پرداخت <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* مرحله ۴ — پرداخت */}
          {step === 4 && (
            <div className="rounded-2xl border border-gray-100 bg-white p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-gray-800">
                <Lock className="h-4 w-4 text-[#e06d69]" /> روش پرداخت
              </h2>
              <div className="space-y-2">
                {[
                  { id: 'gateway', t: 'پرداخت آنلاین با درگاه شاپرک', d: 'انتقال به درگاه امن بانکی', i: Lock },
                  { id: 'wallet', t: 'پرداخت با کیف پول فروشگاه لیو', d: 'موجودی: ۱٬۸۵۰٬۰۰۰ تومان', i: Wallet },
                  { id: 'cod', t: 'پرداخت در محل', d: 'فقط برای گرگان، گنبد و ساری', i: Pin },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPay(m.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-right transition-all ${
                      pay === m.id ? 'border-[#e06d69] bg-[#fdf1f1]' : 'border-gray-200'
                    }`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${pay === m.id ? 'bg-[#e06d69] text-white' : 'bg-gray-100 text-gray-500'}`}>
                      <m.i className="h-4 w-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[11px] font-bold text-gray-800">{m.t}</span>
                      <span className="block text-[10px] text-gray-400">{m.d}</span>
                    </span>
                    <span className={`h-3.5 w-3.5 rounded-full border ${pay === m.id ? 'border-[#e06d69] bg-[#e06d69]' : 'border-gray-300'}`} />
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <p className="flex items-center gap-1.5 text-[10px] text-gray-400">
                  <Shield className="h-3.5 w-3.5 text-emerald-500" /> <Link href="/policies">شرایط مرجوعی کالا</Link>
                </p>
                <button onClick={() => setDone(true)} className="rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
                  پرداخت و ثبت سفارش
                </button>
              </div>
            </div>
          )}
        </div>

        {/* خلاصه سفارش */}
        <aside className="lg:sticky lg:top-[200px] lg:self-start">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center justify-between text-[12px] font-extrabold text-gray-800">
              سفارش شما
              <Link href="/cart" className="text-[10px] font-bold text-[#e06d69]">
                بازگشت به سبد
              </Link>
            </h3>

            <ul className="space-y-3">
              {items.map((i) => (
                <li key={i.id + i.size} className="flex items-center gap-2.5 border-b border-gray-50 pb-3 last:border-0">
                  <div className="relative shrink-0">
                    <img src={i.img} alt={i.name} className="h-14 w-12 rounded-lg object-cover" />
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#e06d69] text-[8px] font-bold text-white">
                      {toFa(i.qty)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[10px] font-bold text-gray-700">{i.name}</p>
                    <p className="text-[9px] text-gray-400">{i.size}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold text-gray-700">{faNum(i.price * i.qty)}</span>
                    <button onClick={() => remove(i.id)} className="text-[9px] text-gray-300 hover:text-red-500">
                      حذف
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-3 space-y-2 border-t border-gray-100 pt-3 text-[10px]">
              <li className="flex justify-between">
                <span className="text-gray-500">قیمت کالاها</span>
                <span className="font-bold text-gray-700">{faNum(subtotal)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">تخفیف کالاها</span>
                <span className="font-bold text-emerald-600">- {faNum(saved)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">کد تخفیف (PAD25)</span>
                <span className="font-bold text-emerald-600">- {faNum(coupon)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">هزینه ارسال</span>
                <span className={ship === 0 ? 'font-bold text-emerald-600' : 'font-bold text-gray-700'}>
                  {ship === 0 ? 'رایگان' : faNum(ship)}
                </span>
              </li>
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="text-[11px] font-bold text-gray-700">قابل پرداخت</span>
              <span className="text-[15px] font-black text-[#e06d69]">
                {faNum(payable)} <span className="text-[9px] font-bold text-gray-500">تومان</span>
              </span>
            </div>

            <button
              onClick={() => setStep(step === 4 ? 4 : step + 1)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#e06d69] py-3 text-[11px] font-bold text-white"
            >
              {step === 4 ? 'ثبت نهایی سفارش' : 'ادامه'}
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] text-gray-400">
              <Bag className="h-3 w-3" /> {toFa(items.length)} کالا • {faNum(total)} تومان
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
