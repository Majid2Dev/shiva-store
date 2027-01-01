'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {LOGOS, CONTACT } from '@/lib/brand';
import PwaInstall from './PwaInstall';
import {
  CheckCircle,
  ChevronLeft,
  ChevronUp,
  Clock,
  Bale,
  Instagram,
  Rubika,
  Mail,
  Phone,
  Pin,
  Telegram,
} from '@/components/Icons';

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
      setErr('ایمیل را به شکل name@example.com وارد کنید.');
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
              <h3 className="text-base font-black text-gray-800 md:text-lg">عضو خانواده فروشگاه لیو شو!</h3>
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
                    onChange={(e) => { setEmail(e.target.value); setErr(''); }}
                    placeholder="ایمیل شما"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-all focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10 ${
                      err ? 'border-red-300' : 'border-gray-200'
                    }`}
                  />
                  {err && <p role="alert" className="absolute -bottom-5 right-0 text-[10px] text-red-500">{err}</p>}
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
        <div className="mb-10 border-b border-gray-200 pb-10">
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-2.5">
              <Image src={LOGOS.square} alt="" width={44} height={44} className="h-11 w-11 rounded-2xl object-cover" />
              <div>
                <p className="text-lg font-black text-gray-800">فروشگاه لیو</p>
                <p className="-mt-0.5 text-[10px] text-gray-400">Leeo — پوشاک زنانه و مردانه</p>
              </div>
            </Link>
            <p className="mb-5 max-w-md text-[13px] leading-8 text-gray-600">
              Leeo فروشگاه آنلاین پوشاک زنانه و مردانه است. کالکشن‌های جدید Leeo به‌زودی از طریق همین سایت عرضه می‌شوند.
            </p>

            <p className="mb-2 text-[11px] font-bold text-gray-500">ما را دنبال کنید</p>
            <div className="flex items-center gap-2">
              {[
                { icon: Instagram, label: 'اینستاگرام', href: CONTACT.instagram },
                { icon: Telegram, label: 'تلگرام', href: CONTACT.telegram },
                { icon: Bale, label: 'بله', href: CONTACT.bale },
                { icon: Rubika, label: 'روبیکا', href: CONTACT.rubika },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#e06d69] hover:bg-[#e06d69] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ستون‌های لینک */}
        <div className="mb-10 grid grid-cols-2 gap-8 border-b border-gray-200 pb-10 sm:grid-cols-2 lg:grid-cols-5">
          <FooterCol title="فروشگاه لیو">
            {[
              { t: 'درباره ما', h: '/about' },
              { t: 'تماس با ما', h: '/contact' },
              { t: 'مجله مد', h: '/blog' },
              { t: 'سوالات متداول', h: '/faq' },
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
            <PwaInstall />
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
            {['زنانه', 'مردانه'].map((t) => (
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
                <span className="leading-6 text-gray-600">{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#e06d69]" />
                <a href={CONTACT.phoneHref} dir="ltr" className="font-bold text-gray-700 transition-colors hover:text-[#e06d69]">
                  {CONTACT.phoneFa}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#e06d69]" />
                <a href={CONTACT.emailHref} dir="ltr" className="text-gray-600 transition-colors hover:text-[#e06d69]">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#e06d69]" />
                <span className="text-gray-600">{CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* نوار پایانی */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row">
          <p className="text-center text-[12px] leading-6 text-gray-500 md:text-right">
            © ۱۴۰۵ <span className="font-bold text-[#e06d69]">Leeo</span> — تمامی حقوق محفوظ است.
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
