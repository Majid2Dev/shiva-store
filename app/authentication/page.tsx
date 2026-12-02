'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toFa } from '@/lib/format';
import { Apple, Check, CheckCircle, ChevronLeft, Google, Home, Lock, Phone, Shield, User } from '@/components/Icons';

export default function AuthPage() {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [otp, setOtp] = useState(false);
  const [done, setDone] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState('');

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* پنل مرجانی — سمت راست */}
      <div className="relative order-1 overflow-hidden bg-gradient-to-br from-[#e06d69] to-[#c94459] p-8 text-white lg:order-2 lg:w-[45%] lg:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

        <div className="relative flex h-full flex-col">
          <div className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black">پ</span>
            <div>
              <p className="text-lg font-black">شیوا استور</p>
              <p className="text-[10px] text-white/70">از ۱۳۹۸ با عشق به پوشاک</p>
            </div>
          </div>

          <div className="mt-10 lg:mt-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              بیش از ۱۲,۵۰۰ کاربر فعال
            </span>

            <h2 className="mt-4 text-2xl font-black leading-[1.5] md:text-3xl md:leading-[1.4]">
              به خانواده‌ی
              <br />
              شیوا استور خوش اومدی
            </h2>
            <p className="mt-3 max-w-sm text-[11px] leading-7 text-white/75">
              وارد حساب کاربری‌ات شو یا در کمتر از یک دقیقه ثبت‌نام کن؛ منتظر کلی تخفیف اختصاصی و امتیاز باشگاه مشتریان است.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                { t: '۱۵٪ تخفیف اولین خرید', d: 'فقط برای اعضای جدید باشگاه شیوا استور' },
                { t: 'پیگیری آسان سفارش‌ها', d: 'رهگیری مرسولات از پنل کاربری' },
                { t: 'جمع‌آوری امتیاز با هر خرید', d: 'امتیازها را با تخفیف تبدیل کن' },
              ].map((f) => (
                <li key={f.t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <Check className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="text-[12px] font-bold">{f.t}</p>
                    <p className="text-[10px] text-white/60">{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-2 border-t border-white/20 pt-5 text-center lg:mt-auto">
            {[
              { v: '۱۲,۵۰۰', t: 'مشتری راضی' },
              { v: '+۸۵۰', t: 'محصول متنوع' },
              { v: '۳۱', t: 'شهر تحت پوشش' },
            ].map((s) => (
              <div key={s.t}>
                <p className="text-base font-black">{s.v}</p>
                <p className="mt-0.5 text-[9px] text-white/60">{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* فرم — سمت چپ */}
      <div className="order-2 flex flex-1 flex-col bg-[#f7f7f8] px-5 py-8 lg:order-1 lg:px-16 lg:py-12">
        <Link href="/" className="flex items-center gap-1.5 self-start text-[11px] font-bold text-gray-500 hover:text-[#e06d69]">
          <Home className="h-3.5 w-3.5" />
          بازگشت به فروشگاه
        </Link>

        <div className="mx-auto w-full max-w-md py-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" />
            {tab === 'login' ? 'ورود به حساب' : 'ساخت حساب جدید'}
          </span>

          <h1 className="mt-3 text-2xl font-black text-gray-800 md:text-3xl">خوش برگشتی! 👋</h1>
          <p className="mt-2 text-[12px] text-gray-500">
            {tab === 'login' ? 'برای ادامه، شماره موبایل و رمزت را وارد کن.' : 'برای ساخت حساب، شماره موبایلت را وارد کن.'}
          </p>

          {/* تب‌ها */}
          <div className="mt-6 flex rounded-2xl bg-white p-1 shadow-sm">
            {(['login', 'register'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  setOtp(false);
                  setDone(false);
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[11px] font-bold transition-all ${
                  tab === t ? 'bg-[#e06d69] text-white shadow-lg shadow-[#e06d69]/25' : 'text-gray-500'
                }`}
              >
                {t === 'login' ? <User className="h-3.5 w-3.5" /> : <PlusIcon />}
                {t === 'login' ? 'ورود' : 'ثبت‌نام'}
              </button>
            ))}
          </div>

          {/* کارت فرم */}
          <div className="mt-4 rounded-3xl bg-white p-6 shadow-sm">
            {done ? (
              <div className="py-10 text-center">
                <CheckCircle className="mx-auto h-14 w-14 text-emerald-500" />
                <p className="mt-3 text-sm font-bold text-gray-800">
                  {tab === 'login' ? 'خوش آمدی علی جان!' : `${name || 'دوست عزیز'}، حسابت ساخته شد!`}
                </p>
                <p className="mt-1 text-[11px] text-gray-500">در حال انتقال به داشبورد…</p>
                <Link href="/dashboard" className="mt-4 inline-block rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">
                  رفتن به داشبورد
                </Link>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
                className="space-y-4"
              >
                {tab === 'register' && (
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold text-gray-600">نام و نام خانوادگی *</span>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثلاً علی محمدی"
                        className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 pl-4 pr-10 text-sm outline-none focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10"
                      />
                    </div>
                  </label>
                )}

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold text-gray-600">شماره موبایل *</span>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      placeholder="۰۹xxxxxxxxx"
                      inputMode="tel"
                      className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 pl-4 pr-10 text-sm outline-none focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10"
                    />
                  </div>
                </label>

                {otp ? (
                  <>
                    <p className="text-[10px] text-gray-500">کد ۵ رقمی ارسال‌شده را وارد کنید.</p>
                    <div className="flex justify-between gap-2" dir="ltr">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <input
                          key={i}
                          maxLength={1}
                          inputMode="numeric"
                          className="h-12 w-full rounded-xl border border-gray-200 bg-[#f7f7f8] text-center text-lg font-black outline-none focus:border-[#e06d69]"
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-bold text-gray-600">رمز عبور *</span>
                      <div className="relative">
                        <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 pl-10 pr-10 text-sm outline-none focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400"
                        >
                          {showPass ? 'پنهان' : 'نمایش'}
                        </button>
                      </div>
                    </label>

                    <div className="flex items-center justify-between text-[10px]">
                      <label className="flex items-center gap-1.5 text-gray-500">
                        <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#e06d69]" /> مرا به خاطر بسپار
                      </label>
                      <button type="button" className="font-bold text-[#e06d69]">
                        فراموشی رمز عبور
                      </button>
                    </div>
                  </>
                )}

                <button type="submit" className="w-full rounded-xl bg-[#e06d69] py-3 text-[12px] font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]">
                  {otp ? 'تایید و ورود' : tab === 'login' ? 'ورود به شیوا استور' : 'ساخت حساب کاربری'}
                </button>

                {!otp ? (
                  <button
                    type="button"
                    onClick={() => setOtp(true)}
                    className="w-full rounded-xl border border-gray-200 py-3 text-[11px] font-bold text-gray-600 transition-colors hover:border-[#e06d69] hover:text-[#e06d69]"
                  >
                    ورود با کد یکبار مصرف
                  </button>
                ) : (
                  <button type="button" onClick={() => setOtp(false)} className="w-full text-center text-[10px] text-gray-400">
                    بازگشت به ورود با رمز
                  </button>
                )}

                <div className="flex items-center gap-3 pt-1">
                  <span className="h-px flex-1 bg-gray-100" />
                  <span className="text-[10px] text-gray-400">یا ورود با</span>
                  <span className="h-px flex-1 bg-gray-100" />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button type="button" className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-[11px] font-bold text-gray-600">
                    <Apple className="h-4 w-4" /> اپل
                  </button>
                  <button type="button" className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-[11px] font-bold text-gray-600">
                    <Google className="h-4 w-4" /> گوگل
                  </button>
                </div>
              </form>
            )}
          </div>

          <ul className="mt-4 space-y-2">
            {[
              { i: Shield, t: 'اتصال امن SSL' },
              { i: Lock, t: 'حفظ حریم خصوصی' },
              { i: Phone, t: 'پشتیبانی ۲۴/۷' },
            ].map((x) => (
              <li key={x.t} className="flex items-center gap-2 text-[10px] text-gray-400">
                <x.i className="h-3.5 w-3.5 text-emerald-500" /> {x.t}
              </li>
            ))}
          </ul>

          <p className="mt-3 text-center text-[9px] leading-5 text-gray-400">
            با ورود یا ثبت‌نام، <span className="text-[#e06d69]">قوانین و مقررات</span> و{' '}
            <span className="text-[#e06d69]">سیاست حریم خصوصی</span> شیوا استور را می‌پذیری.
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between text-[9px] text-gray-400">
          <span>© ۱۳۹۸ - ۱۴۰۵ شیوا استور</span>
          <Link href="/policies" className="flex items-center gap-1">
            سیاست‌ها <ChevronLeft className="h-2.5 w-2.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-3.5 w-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
