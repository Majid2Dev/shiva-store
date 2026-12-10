import Link from 'next/link';
import Image from 'next/image';
import { LOGOS } from '@/lib/brand';
import { OtpForm } from '@/components/account/OtpForm';
import { Check, ChevronLeft, Home, Lock, Phone, Shield } from '@/components/Icons';

export default async function AuthPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = process.env.GITHUB_PAGES === '1' ? undefined : (await searchParams).next;
  const returnTo = typeof next === 'string' && /^\/(?:dashboard\/?|cart\/?|checkout\/?|product\/(?:[1-9][0-9]*\/)?[a-zA-Z0-9%_-]+\/(?:\?variantId=[1-9][0-9]*)?)$/.test(next) ? next : undefined;
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* پنل مرجانی — سمت راست */}
      <div className="relative order-1 overflow-hidden bg-gradient-to-br from-[#e06d69] to-[#c94459] p-8 text-white lg:order-2 lg:w-[45%] lg:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

        <div className="relative flex h-full flex-col">
          <div className="flex items-center gap-2.5">
            <Image src={LOGOS.square} alt="" width={44} height={44} className="h-11 w-11 rounded-2xl object-cover" />
            <div>
              <p className="text-lg font-black">فروشگاه لیو</p>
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
              فروشگاه لیو خوش اومدی
            </h2>
            <p className="mt-3 max-w-sm text-[11px] leading-7 text-white/75">
              با شماره موبایل وارد حساب کاربری‌ات شو.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                { t: '۱۵٪ تخفیف اولین خرید', d: 'فقط برای اعضای جدید باشگاه فروشگاه لیو' },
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
            ورود به حساب
          </span>

          <h1 className="mt-3 text-2xl font-black text-gray-800 md:text-3xl">خوش برگشتی! 👋</h1>
          <p className="mt-2 text-[12px] text-gray-500">
            برای ادامه، شماره موبایلت را وارد کن.
          </p>

          <div className="mt-4 rounded-3xl bg-white p-6 shadow-sm">
            <OtpForm returnTo={returnTo} />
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
        </div>

        <div className="mt-auto flex items-center justify-between text-[9px] text-gray-400">
          <span>© ۱۳۹۸ - ۱۴۰۵ فروشگاه لیو</span>
          <Link href="/policies" className="flex items-center gap-1">
            سیاست‌ها <ChevronLeft className="h-2.5 w-2.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
