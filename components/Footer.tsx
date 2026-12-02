'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Aparat,
  Apple,
  CheckCircle,
  ChevronLeft,
  ChevronUp,
  Clock,
  Download,
  GooglePlay,
  Instagram,
  Mail,
  Phone,
  Pin,
  Shield,
  Telegram,
  Whatsapp,
} from '@/components/Icons';

const DEMO = [
  { h: '/', t: 'خانه کلاسیک' },
  { h: '/home-editorial', t: 'خانه ادیتوریال' },
  { h: '/home-megamarket', t: 'خانه مگامارکت' },
  { h: '/shop', t: 'فروشگاه' },
  { h: '/category', t: 'دسته‌بندی' },
  { h: '/product', t: 'محصول' },
  { h: '/cart', t: 'سبد خرید' },
  { h: '/checkout', t: 'تسویه حساب' },
  { h: '/dashboard', t: 'داشبورد' },
  { h: '/authentication', t: 'ورود و عضویت' },
  { h: '/about', t: 'درباره ما' },
  { h: '/contact', t: 'تماس با ما' },
  { h: '/policies', t: 'سیاست‌ها' },
  { h: '/blog', t: 'وبلاگ' },
  { h: '/blog/layering-paeiz', t: 'تک نوشته' },
  { h: '/503', t: '۵۰۳' },
  { h: '/missing-page', t: '۴۰۴' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setDone(true);
      setErr('');
    } else {
      setErr('ایمیل معتبر وارد کنید');
    }
  };

  return (
    <footer className="mt-14 bg-[#f7f7f8]">
      {/* خبرنامه */}
      <div className="mx-auto max-w-8xl px-4 pt-12">
        <div className="flex flex-col items-center justify-between gap-5 rounded-[2rem] border border-[#e06d69]/15 bg-gradient-to-l from-[#fff4f2] to-[#fdf1f1] p-6 md:p-8 lg:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#e06d69] shadow-sm">
              <Mail className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-black text-gray-800 md:text-lg">عضو خانواده شیوا استور شو!</h3>
              <p className="mt-1 text-[11px] leading-6 text-gray-500 md:text-xs">
                تخفیف‌ها و کالکشن‌های جدید را زودتر از همه ببین؛ به‌علاوه ۱۵٪ تخفیف اولین خرید 🎁
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="w-full lg:w-auto">
            {!done ? (
              <div className="flex w-full gap-2 lg:w-[420px]">
                <div className="relative flex-1">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل شما"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-all focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10 ${
                      err ? 'border-red-300' : 'border-gray-200'
                    }`}
                  />
                  {err && <p className="absolute -bottom-5 right-0 text-[10px] text-red-500">{err}</p>}
                </div>
                <button type="submit" className="shrink-0 rounded-xl bg-[#e06d69] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#d45853]">
                  عضویت
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700">
                <CheckCircle className="h-5 w-5" />
                ثبت شد! کد تخفیف ۱۵٪ برایتان ایمیل شد
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-4 pb-10 pt-12">
        {/* برند + اپلیکیشن */}
        <div className="mb-10 grid gap-10 border-b border-gray-200 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="mb-5 inline-flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e06d69] to-[#c94459] shadow-md shadow-[#e06d69]/25">
                <span className="text-2xl font-black text-white">پ</span>
              </span>
              <div>
                <p className="text-lg font-black text-gray-800">شیوا استور</p>
                <p className="-mt-0.5 text-[10px] text-gray-400">از ۱۳۹۸ با عشق به پوشاک</p>
              </div>
            </Link>
            <p className="mb-5 max-w-md text-[13px] leading-8 text-gray-600">
              شیوا استور یک برند ایرانی پوشاک است که با هدف ارائه لباس باکیفیت و قیمت منصفانه به خانواده‌های ایرانی، کار خود را
              در گرگان آغاز کرد. امروز بیش از <b className="text-gray-800">۱۲,۵۰۰ خانواده</b> به سلیقه و صداقت ما اعتماد کرده‌اند.
            </p>

            <p className="mb-2 text-[11px] font-bold text-gray-500">ما را دنبال کنید</p>
            <div className="flex items-center gap-2">
              {[
                { icon: Instagram, label: 'اینستاگرام' },
                { icon: Telegram, label: 'تلگرام' },
                { icon: Whatsapp, label: 'واتساپ' },
                { icon: Aparat, label: 'آپارات' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#e06d69] hover:bg-[#e06d69] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#e06d69]/15 bg-gradient-to-l from-white to-[#fff4f2] p-6 md:flex-row md:items-center md:p-7">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e06d69] to-[#c94459] shadow-lg shadow-[#e06d69]/30">
                    <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                      />
                    </svg>
                  </span>
                  <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-extrabold text-white ring-2 ring-white">۵★</span>
                </div>
                <div>
                  <h4 className="mb-1 text-base font-extrabold text-gray-800">اپلیکیشن شیوا استور</h4>
                  <p className="text-[11px] leading-5 text-gray-500">خرید آسان‌تر، تخفیف‌های اختصاصی و پیگیری سفارش در جیب شما</p>
                </div>
              </div>
              <div className="flex w-full items-center gap-2 md:w-auto">
                <a href="#" className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-white shadow-sm transition-colors hover:bg-black">
                  <GooglePlay className="h-5 w-5" />
                  <div className="text-right">
                    <p className="text-[9px] leading-none text-gray-300">دانلود از</p>
                    <p className="text-[12px] font-bold leading-tight">گوگل پلی</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-white shadow-sm transition-colors hover:bg-black">
                  <Apple className="h-5 w-5" />
                  <div className="text-right">
                    <p className="text-[9px] leading-none text-gray-300">دانلود از</p>
                    <p className="text-[12px] font-bold leading-tight">App Store</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-2 rounded-xl bg-[#e06d69] px-4 py-2.5 text-white shadow-sm transition-colors hover:bg-[#d45853]">
                  <Download className="h-5 w-5" />
                  <div className="text-right">
                    <p className="text-[9px] leading-none text-white/80">دانلود مستقیم</p>
                    <p className="text-[12px] font-bold leading-tight">نسخه اندروید</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ستون‌های لینک */}
        <div className="mb-10 grid grid-cols-2 gap-8 border-b border-gray-200 pb-10 sm:grid-cols-2 lg:grid-cols-5">
          <FooterCol title="شیوا استور">
            {[
              { t: 'درباره ما', h: '/about' },
              { t: 'تماس با ما', h: '/contact' },
              { t: 'مجله مد', h: '/blog' },
              { t: 'سوالات متداول', h: '/contact' },
              { t: 'فرصت‌های شغلی', h: '/about' },
              { t: 'فروشنده شوید', h: '/contact' },
            ].map((l) => (
              <li key={l.t}>
                <Link href={l.h} className="group inline-flex items-center gap-1 text-gray-600 transition-colors hover:text-[#e06d69]">
                  {l.t}
                  <ChevronLeft className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="راهنمای خرید">
            {['روند ثبت سفارش', 'شرایط ارسال', 'رویه مرجوعی', 'راهنمای سایز', 'روش‌های پرداخت', 'پیگیری سفارش'].map((t) => (
              <li key={t}>
                <Link href="/policies" className="text-gray-600 transition-colors hover:text-[#e06d69]">
                  {t}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="دسته‌بندی‌ها">
            {['زنانه', 'مردانه', 'بچگانه', 'کفش و کتانی', 'اکسسوری', 'تخفیفات'].map((t) => (
              <li key={t}>
                <Link href="/category" className="text-gray-600 transition-colors hover:text-[#e06d69]">
                  {t}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="اطلاعات">
            {[
              { t: 'حریم خصوصی', h: '/policies' },
              { t: 'قوانین سایت', h: '/policies' },
              { t: 'ثبت شکایت', h: '/contact' },
              { t: 'نقشه سایت', h: '/policies' },
              { t: 'همکاری با ما', h: '/contact' },
            ].map((l) => (
              <li key={l.t}>
                <Link href={l.h} className="text-gray-600 transition-colors hover:text-[#e06d69]">
                  {l.t}
                </Link>
              </li>
            ))}
          </FooterCol>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-gray-800">
              <span className="h-4 w-1 rounded-full bg-[#e06d69]" />
              ارتباط با ما
            </h4>
            <ul className="space-y-4 text-[13px]">
              <li className="flex items-start gap-2.5">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-[#e06d69]" />
                <span className="leading-6 text-gray-600">گلستان، گرگان، بلوار خلیج‌فارس، مرکز خرید شیوا استور</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#e06d69]" />
                <a href="tel:01791513204" dir="ltr" className="font-bold text-gray-700 transition-colors hover:text-[#e06d69]">
                  ۰۱۷۹۱۵۱۳۲۰۴
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#e06d69]" />
                <a href="mailto:info@padmira.ir" dir="ltr" className="text-gray-600 transition-colors hover:text-[#e06d69]">
                  info@padmira.ir
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#e06d69]" />
                <span className="text-gray-600">شنبه تا پنجشنبه ۹ تا ۲۱</span>
              </li>
            </ul>
          </div>
        </div>

        {/* نمادهای اعتماد */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <p className="ml-2 text-[11px] font-bold text-gray-500">نمادهای اعتماد:</p>
          {[
            { t: 'اینماد', c: 'bg-emerald-100 text-emerald-600', d: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z' },
            { t: 'ساماندهی', c: 'bg-blue-100 text-blue-600', d: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
            { t: 'شاپرک', c: 'bg-amber-100 text-amber-600', d: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z' },
            { t: 'SSL امن', c: 'bg-purple-100 text-purple-600', d: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z' },
            { t: 'اتحادیه', c: 'bg-rose-100 text-rose-600', d: 'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 3.75h6m-6 0c0 .621.504 1.125 1.125 1.125h3.75c.621 0 1.125-.504 1.125-1.125' },
          ].map((b) => (
            <a
              key={b.t}
              href="#"
              className="flex h-20 w-20 flex-col items-center justify-center gap-1.5 rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${b.c}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d={b.d} />
                </svg>
              </div>
              <span className="text-[9px] font-bold text-gray-600">{b.t}</span>
            </a>
          ))}
        </div>

        {/* لینک همه صفحات قالب */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-4">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-bold text-gray-500">
            <Shield className="h-3.5 w-3.5 text-[#e06d69]" />
            همه صفحات این قالب
          </p>
          <div className="flex flex-wrap gap-2">
            {DEMO.map((d) => (
              <Link
                key={d.h}
                href={d.h}
                className="rounded-lg bg-[#f1f1f4] px-2.5 py-1.5 text-[11px] font-medium text-gray-600 transition-colors hover:bg-[#e06d69] hover:text-white"
              >
                {d.t}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* نوار پایانی */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row">
          <p className="text-center text-[12px] leading-6 text-gray-500 md:text-right">
            © ۱۳۹۸ - ۱۴۰۵ فروشگاه پوشاک <span className="font-bold text-[#e06d69]">شیوا استور</span> — تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-4">
            <p className="hidden items-center gap-1.5 text-[11px] text-gray-400 sm:flex">
              ساخته‌شده با
              <svg fill="currentColor" viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#e06d69]">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
              برای استایل زیبای شما
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="بازگشت به بالا"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e06d69] text-white shadow-md shadow-[#e06d69]/25 transition-all hover:-translate-y-1 hover:bg-[#d45853]"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-gray-800">
        <span className="h-4 w-1 rounded-full bg-[#e06d69]" />
        {title}
      </h4>
      <ul className="space-y-3 text-[13px]">{children}</ul>
    </div>
  );
}
