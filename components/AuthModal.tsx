'use client';

import { useState } from 'react';
import { CheckCircle, Close, Lock, Phone, User } from '@/components/Icons';
import { toFa } from '@/lib/format';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [otp, setOtp] = useState(false);
  const [done, setDone] = useState(false);
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setOtp(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative bg-gradient-to-l from-[#e06d69] to-[#c94459] px-6 pb-8 pt-6 text-white">
          <button
            onClick={onClose}
            className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
            aria-label="بستن"
          >
            <Close className="h-4 w-4" />
          </button>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
            <User className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-black">{tab === 'login' ? 'خوش برگشتی!' : 'به ما بپیوند 👋'}</h3>
          <p className="mt-1 text-[11px] text-white/80">
            {tab === 'login' ? 'برای ادامه، شماره موبایل و رمزت را وارد کن.' : 'در کمتر از یک دقیقه حساب بساز.'}
          </p>
        </div>

        <div className="p-6">
          <div className="mb-5 flex rounded-xl bg-[#f1f1f4] p-1">
            {(['login', 'register'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  setOtp(false);
                }}
                className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
                  tab === t ? 'bg-white text-[#e06d69] shadow-sm' : 'text-gray-500'
                }`}
              >
                {t === 'login' ? 'ورود' : 'ثبت‌نام'}
              </button>
            ))}
          </div>

          {done ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle className="h-12 w-12 text-emerald-500" />
              <p className="mt-3 text-sm font-bold text-gray-800">
                {tab === 'login' ? 'خوش آمدی!' : 'حسابت با موفقیت ساخته شد!'}
              </p>
              <p className="mt-1 text-[11px] text-gray-500">در حال انتقال به حساب کاربری…</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {otp ? (
                <>
                  <p className="text-[11px] text-gray-500">
                    کد ۵ رقمی ارسال‌شده به {toFa(phone || '۰۹۱۲۳۴۵۶۷۸۹')} را وارد کنید.
                  </p>
                  <div className="flex justify-between gap-2" dir="ltr">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <input
                        key={i}
                        maxLength={1}
                        inputMode="numeric"
                        className="h-12 w-full rounded-xl border border-gray-200 bg-[#f7f7f8] text-center text-lg font-black outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
                      />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold text-gray-600">شماره موبایل *</span>
                    <div className="relative">
                      <Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="۰۹xxxxxxxxx"
                        inputMode="tel"
                        className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 pl-4 pr-10 text-sm outline-none transition focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10"
                      />
                    </div>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold text-gray-600">رمز عبور *</span>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        type={showPass ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 pl-10 pr-10 text-sm outline-none transition focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-400 hover:text-[#e06d69]"
                      >
                        {showPass ? 'پنهان' : 'نمایش'}
                      </button>
                    </div>
                  </label>
                  <div className="flex items-center justify-between text-[11px]">
                    <label className="flex items-center gap-1.5 text-gray-500">
                      <input type="checkbox" className="h-3.5 w-3.5 accent-[#e06d69]" defaultChecked /> مرا به خاطر بسپار
                    </label>
                    <button type="button" className="font-bold text-[#e06d69]">
                      فراموشی رمز عبور
                    </button>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#e06d69] py-3 text-sm font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]"
              >
                {otp ? 'تایید و ورود' : tab === 'login' ? 'ورود به شیوا استور' : 'ساخت حساب'}
              </button>

              {!otp ? (
                <button
                  type="button"
                  onClick={() => setOtp(true)}
                  className="w-full rounded-xl border border-gray-200 py-3 text-xs font-bold text-gray-600 transition-colors hover:border-[#e06d69] hover:text-[#e06d69]"
                >
                  ورود با کد یکبار مصرف
                </button>
              ) : (
                <button type="button" onClick={() => setOtp(false)} className="w-full text-center text-[11px] text-gray-400">
                  بازگشت به ورود با رمز
                </button>
              )}

              <p className="pt-1 text-center text-[10px] leading-5 text-gray-400">
                با ورود یا ثبت‌نام، <span className="text-[#e06d69]">قوانین و مقررات</span> و{' '}
                <span className="text-[#e06d69]">سیاست حریم خصوصی</span> شیوا استور را می‌پذیری.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
