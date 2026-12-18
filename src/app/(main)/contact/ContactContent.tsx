'use client';

import { useFormValidation } from '@/components/useFormValidation';

import { useState } from 'react';
import Link from 'next/link';
import { BRANCHES, IMG } from '@/lib/data';
import { Accordion } from '@/components/ui';
import { CheckCircle, ChevronLeft, Clock, Mail, Phone, Pin, Send } from '@/components/Icons';

export default function ContactContent({ embedded = false }: { embedded?: boolean }) {
  const validation = useFormValidation();
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <Phone className="h-3 w-3" /> تماس با ما
          </span>
          <h1 className="mt-3 text-2xl font-black text-gray-800 md:text-3xl">
            هر سوالی داری، <span className="text-[#e06d69]">بپرس</span>
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-[12px] leading-7 text-gray-500">
            تیم پشتیبانی ما هر روز از ۹ صبح تا ۹ شب آماده پاسخگویی است؛ از انتخاب سایز تا پیگیری سفارش.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          {/* فرم */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
            <h2 className="mb-4 text-sm font-extrabold text-gray-800">فرم تماس</h2>

            {sent ? (
              <div className="flex flex-col items-center py-12 text-center">
                <CheckCircle className="h-12 w-12 text-emerald-500" />
                <p className="mt-3 text-sm font-bold text-gray-800">پیام شما ثبت شد</p>
                <p className="mt-1 text-[11px] text-gray-500">حداکثر تا ۲۴ ساعت آینده پاسخ می‌دهیم.</p>
                <button onClick={() => setSent(false)} className="mt-4 rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">
                  ارسال پیام دیگر
                </button>
              </div>
            ) : (
              <form noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!validation.validate(e)) return;
                  setSent(true);
                }}
                className="space-y-3"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[10px] font-bold text-gray-600">نام و نام خانوادگی *</span>
                    <input {...validation.field('fullName', 'نام و نام خانوادگی')}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                    />
                    {validation.error('fullName')}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[10px] font-bold text-gray-600">ایمیل *</span>
                    <input
                      {...validation.field('email', 'ایمیل')} type="email"
                      required
                      dir="ltr"
                      className="w-full rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                    />
                    {validation.error('email')}
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-bold text-gray-600">موضوع *</span>
                  <select className="w-full rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69]">
                    <option>پیگیری سفارش</option>
                    <option>مشاوره انتخاب سایز</option>
                    <option>مرجوعی و تعویض</option>
                    <option>همکاری و فروش عمده</option>
                    <option>سایر موارد</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 flex items-center justify-between text-[10px] font-bold text-gray-600">
                    پیام *
                    <span className="font-normal text-gray-400">{msg.length}/۵۰۰</span>
                  </span>
                  <textarea {...validation.field('message', 'پیام خود')}
                    required
                    maxLength={500}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    rows={5}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] leading-6 outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                  />
                  {validation.error('message')}
                </label>

                <label className="flex items-start gap-2 text-[10px] leading-5 text-gray-500">
                  <input {...validation.field('consent', 'اجازه تماس')} type="checkbox" required className="mt-0.5 h-3.5 w-3.5 accent-[#e06d69]" />
                  موافقم که فروشگاه لیو برای پاسخ‌دهی از طریق شماره یا ایمیل با من تماس بگیرد.
                </label>
                {validation.error('consent')}

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#e06d69] px-6 py-3 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]"
                >
                  <Send className="h-4 w-4" />
                  ارسال پیام
                </button>
              </form>
            )}
          </div>

          {/* سوالات */}
          <div>
            {!embedded && <div className="rounded-2xl border border-gray-100 bg-white p-5">
              <h2 className="mb-4 text-sm font-extrabold text-gray-800">پرسش‌های پرتکرار</h2>
              <Accordion
                items={[
                  { q: 'زمان پاسخ‌دهی چقدر است؟', a: 'پیام‌های فرم معمولاً تا ۲۴ ساعت کاری و تیکت‌های پشتیبانی تا ۴ ساعت پاسخ داده می‌شوند.' },
                  { q: 'چطور سفارشم را پیگیری کنم؟', a: 'از طریق پنل کاربری و بخش «سفارش‌های من» می‌توانی وضعیت و کد رهگیری مرسوله را ببینی.' },
                  { q: 'آیا امکان مراجعه حضوری هست؟', a: 'بله، سه شعبه حضوری داریم و می‌توانی قبل از خرید لباس را پرو کنی.' },
                ]}
              />
              <Link href="/policies" className="mt-3 flex items-center gap-1 text-[11px] font-bold text-[#e06d69]">
                مشاهده همه پرسش‌ها <ChevronLeft className="h-3 w-3" />
              </Link>
            </div>}

            <div className="mt-3 grid gap-2 rounded-2xl border border-gray-100 bg-white p-5">
              <a href="tel:01791513204" className="flex items-center gap-2.5 text-[11px] text-gray-600">
                <Phone className="h-4 w-4 text-[#e06d69]" /> ۰۱۷۹۱۵۱۳۲۰۴
              </a>
              <a href="mailto:info@padmira.ir" dir="ltr" className="flex items-center justify-end gap-2.5 text-[11px] text-gray-600">
                <Mail className="h-4 w-4 text-[#e06d69]" /> info@padmira.ir
              </a>
              <p className="flex items-center gap-2.5 text-[11px] text-gray-600">
                <Clock className="h-4 w-4 text-[#e06d69]" /> شنبه تا پنجشنبه ۹ تا ۲۱
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* شعبه‌ها */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-5">
          <h2 className="text-lg font-black text-gray-800 md:text-xl">شعبه‌ها — حضوری هم در کنارتون هستیم</h2>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {BRANCHES.map((b) => (
            <div key={b.name} className="rounded-2xl border border-gray-100 bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-[12px] font-extrabold text-gray-800">{b.name}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                    b.open ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {b.open ? 'باز است' : 'تعطیل'}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-[10px] text-gray-500">
                <li className="flex items-start gap-1.5">
                  <Pin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e06d69]" /> {b.address}
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#e06d69]" /> {b.hours}
                </li>
                <li className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#e06d69]" />
                  <a href={`tel:${b.phone}`} dir="ltr" className="font-bold text-gray-700">
                    {b.phone}
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* نقشه */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <div className="relative overflow-hidden rounded-2xl">
          <img src={IMG.map} alt="نقشه" className="h-64 w-full object-cover md:h-96" />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/95 px-4 py-3 backdrop-blur">
            <div>
              <p className="text-[11px] font-bold text-gray-800">شعبه مرکزی گرگان</p>
              <p className="mt-0.5 text-[9px] text-gray-400">گلستان، گرگان، بلوار خلیج‌فارس، مرکز خرید فروشگاه لیو</p>
            </div>
            <a href="#" className="rounded-lg bg-[#e06d69] px-3 py-2 text-[10px] font-bold text-white">
              مسیریابی
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
