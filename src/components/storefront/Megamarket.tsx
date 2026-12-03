'use client';

import { useMemo, useState } from 'react';
import { PRODUCTS } from '@/lib/catalog/preview';
import { faNum, toFa } from '@/lib/format';
import { useShop } from '@/components/cart/ShopProvider';
import { Bag, Check, Gift, Refresh, Shield, Wallet } from '@/components/Icons';

/* ---------------- ست‌ساز ---------------- */
export function OutfitBuilder() {
  const { add, notify } = useShop();
  const steps = [
    { t: 'بالاتنه', ids: [0, 2, 7] },
    { t: 'پایین‌تنه', ids: [5, 9, 3] },
    { t: 'بالاپوش', ids: [6, 1, 4] },
  ];

  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>([null, null, null]);

  const items = picked.map((id) => (id === null ? null : PRODUCTS[id]));
  const total = items.reduce((s, p) => s + (p ? p.price : 0), 0);
  const chosen = items.filter(Boolean).length;

  const pick = (id: number) => {
    const next = [...picked];
    next[step] = next[step] === id ? null : id;
    setPicked(next);
  };

  const random = () => {
    setPicked(steps.map((s) => s.ids[Math.floor(Math.random() * s.ids.length)]));
  };

  const addSet = () => {
    const list = items.filter(Boolean) as typeof PRODUCTS;
    if (!list.length) return;
    list.forEach((p) =>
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
      }),
    );
    notify(`ست ${toFa(list.length)} قطعه‌ای به سبد اضافه شد`);
  };

  return (
    <div className="rounded-[36px] bg-gradient-to-l from-[#fdf1f1] to-[#fae6e5] p-5 md:p-9">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#e06d69] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" /> ست‌ساز فروشگاه لیو
          </span>
          <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
            استایل خودت را <span className="text-[#e06d69]">بساز</span>
          </h2>
          <p className="mt-2 text-[11px] text-gray-500">
            از هر بخش یک قطعه انتخاب کن؛ ست کامل سه‌تکه <b className="text-[#e06d69]">۱۰٪ تخفیف</b> می‌گیرد.
          </p>
        </div>
        <button
          onClick={random}
          className="flex items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-[11px] font-bold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 md:self-auto"
        >
          <Refresh className="h-3.5 w-3.5 text-[#e06d69]" />
          ست تصادفی
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {/* خلاصه ست */}
        <div className="order-1 rounded-3xl bg-white p-4 lg:order-1">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-gray-800">ست شما</h3>
            <span className="rounded-full bg-[#e06d69]/10 px-2 py-0.5 text-[10px] font-bold text-[#e06d69]">{toFa(chosen)} / ۳</span>
          </div>

          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {items.map((p, i) => (
              <div
                key={i}
                className={`flex flex-col items-center rounded-2xl border p-2 ${
                  p ? 'border-gray-100' : 'border-dashed border-gray-300 bg-gray-50/60'
                }`}
              >
                {p ? (
                  <>
                    <img src={p.img} alt={p.name} className="h-16 w-full rounded-xl object-cover" />
                    <p className="mt-1 line-clamp-1 w-full text-center text-[9px] font-bold text-gray-700">{p.name}</p>
                    <p className="text-[9px] text-[#e06d69]">{faNum(p.price)}</p>
                  </>
                ) : (
                  <div className="flex h-16 w-full items-center justify-center text-[9px] text-gray-400">
                    {steps[i].t}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
            <span className="text-[10px] text-gray-500">جمع کل</span>
            <span className="text-[13px] font-extrabold text-[#e06d69]">{faNum(total)} تومان</span>
          </div>

          <button
            onClick={addSet}
            disabled={chosen === 0}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#e06d69] py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-[#d45853] disabled:bg-gray-200 disabled:text-gray-400"
          >
            <Bag className="h-3.5 w-3.5" />
            افزودن {chosen > 0 ? toFa(chosen) : ''} قطعه به سبد
          </button>
        </div>

        {/* انتخاب‌ها */}
        <div className="order-2 lg:col-span-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {steps.map((s, i) => (
              <button
                key={s.t}
                onClick={() => setStep(i)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-bold transition-colors ${
                  step === i ? 'bg-[#1d2d4f] text-white' : 'bg-white text-gray-600 hover:text-[#e06d69]'
                }`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] ${step === i ? 'bg-white/20' : 'bg-[#e06d69]/10 text-[#e06d69]'}`}>
                  {toFa(i + 1)}
                </span>
                {s.t}
                {picked[i] !== null && <Check className="h-3 w-3 text-emerald-400" />}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {steps[step].ids.map((id) => {
              const p = PRODUCTS[id];
              const active = picked[step] === id;
              return (
                <button
                  key={id}
                  onClick={() => pick(id)}
                  className={`group relative overflow-hidden rounded-2xl bg-white p-1.5 text-right transition-all ${
                    active ? 'ring-2 ring-[#e06d69]' : 'ring-1 ring-transparent hover:ring-gray-200'
                  }`}
                >
                  <img src={p.img} alt={p.name} className="aspect-square w-full rounded-xl object-cover" />
                  {active && (
                    <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#e06d69] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                  <p className="mt-2 line-clamp-1 px-1 text-[10px] font-bold text-gray-800">{p.name}</p>
                  <p className="px-1 pb-1 text-[10px] text-[#e06d69]">{faNum(p.price)}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- کارت هدیه ---------------- */
export function GiftCardBox() {
  const [name, setName] = useState('سارا');
  const [amount, setAmount] = useState(500000);

  return (
    <div className="grid items-center gap-6 rounded-[32px] border border-gray-100 bg-white p-6 md:p-8 lg:grid-cols-2">
      <div>
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
          <Gift className="h-3 w-3" /> کارت هدیه خرید
        </span>
        <h2 className="text-2xl font-black text-gray-800">هدیه‌ای که سلیقه‌اش با خودش است</h2>
        <p className="mt-2 text-[12px] leading-7 text-gray-500">
          کارت هدیه فروشگاه لیو را با هر مبلغی بخر و برای عزیزانت بفرست؛ تا یک سال اعتبار دارد.
        </p>

        <div className="mt-5 space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold text-gray-600">تقدیم به</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="نام گیرنده"
              className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] px-4 py-2.5 text-sm outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
            />
          </label>
          <div>
            <span className="mb-1.5 block text-[11px] font-bold text-gray-600">مبلغ کارت</span>
            <div className="flex flex-wrap gap-2">
              {[200000, 500000, 1000000, 2000000].map((a) => (
                <button
                  key={a}
                  onClick={() => setAmount(a)}
                  className={`rounded-xl px-3 py-2 text-[11px] font-bold transition-colors ${
                    amount === a ? 'bg-[#e06d69] text-white' : 'bg-[#f1f1f4] text-gray-600 hover:text-[#e06d69]'
                  }`}
                >
                  {faNum(a)}
                </button>
              ))}
            </div>
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d2d4f] py-3 text-xs font-bold text-white transition-colors hover:bg-[#16203a]">
            <Wallet className="h-4 w-4" />
            خرید کارت هدیه — {faNum(amount)} تومان
          </button>
        </div>
      </div>

      {/* پیش‌نمایش */}
      <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-br from-[#e06d69] to-[#c94459] p-6 text-white shadow-2xl shadow-[#e06d69]/30">
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -right-8 h-36 w-36 rounded-full bg-white/10" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] text-white/70">کارت هدیه</p>
              <p className="text-lg font-black">فروشگاه لیو</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
              <Gift className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-8 text-[10px] text-white/70">تقدیم به</p>
          <p className="text-lg font-black">{name || '—'}</p>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-[9px] text-white/60">مبلغ</p>
              <p className="text-xl font-black">{faNum(amount)}</p>
            </div>
            <p className="text-[9px] text-white/60">اعتبار: ۱۲ ماه</p>
          </div>

          <div className="mt-4 flex items-center gap-1.5 border-t border-white/20 pt-3 text-[9px] text-white/70">
            <Shield className="h-3 w-3" /> خرید امن • به‌صرفه برای هر مناسبت
          </div>
        </div>
      </div>
    </div>
  );
}
