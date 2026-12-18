import Link from 'next/link';
import Image from 'next/image';
import { LOGOS } from '@/lib/brand';
import { OtpForm } from '@/components/account/OtpForm';
import { Check, ChevronLeft, Home, Lock, Phone, Shield } from '@/components/Icons';

export default async function AuthPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = process.env.GITHUB_PAGES === '1' ? undefined : (await searchParams).next;
  const returnTo = typeof next === 'string' && /^\/(?:dashboard\/orders\/(?:\?reference=LOS\/[0-9]{7,19})?|dashboard\/?|cart\/?|checkout\/?|product\/(?:[1-9][0-9]*\/)?[a-zA-Z0-9%_-]+\/(?:\?variantId=[1-9][0-9]*)?)$/.test(next) ? next : undefined;
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* پنل مرجانی — سمت راست */}
      <div className="relative order-2 overflow-hidden bg-gradient-to-br from-[#e06d69] to-[#c94459] px-5 py-5 text-white lg:w-1/3 lg:p-8 xl:p-10">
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

          <div className="mt-3 lg:mt-auto">
            <span className="hidden items-center gap-1.5 rounded-full lg:inline-flex bg-white/15 px-3 py-1.5 text-[11px] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              بیش از ۱۲,۵۰۰ کاربر فعال
            </span>

            <h2 className="hidden lg:block mt-4 text-2xl font-black leading-[1.5] xl:text-3xl md:leading-[1.4]">
              به خانواده‌ی
              <br />
              فروشگاه لیو خوش اومدی
            </h2>
            <p className="hidden lg:block mt-3 max-w-sm text-[11px] leading-7 text-white/75">
              با شماره موبایل وارد حساب کاربری‌ات شو.
            </p>

            <ul className="space-y-1.5 lg:mt-7 lg:space-y-3">
              {[
                { t: '۱۵٪ تخفیف اولین خرید', d: 'فقط برای اعضای جدید باشگاه فروشگاه لیو' },
                { t: 'پیگیری آسان سفارش‌ها', d: 'رهگیری مرسولات از پنل کاربری' },
                { t: 'جمع‌آوری امتیاز با هر خرید', d: 'امتیازها را با تخفیف تبدیل کن' },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-2 lg:items-start lg:gap-3">
                  <span className="flex h-4 w-4 lg:mt-0.5 lg:h-6 lg:w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <Check className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="text-[12px] font-bold">{f.t}</p>
                    <p className="hidden text-[10px] text-white/60 lg:block">{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/20 pt-3 text-center lg:mt-auto lg:pt-5">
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
      <div className="order-1 flex flex-1 flex-col bg-[#f7f7f8] px-4 py-5 lg:px-16 lg:py-12">
        <Link href="/" className="flex items-center gap-1.5 self-start text-[11px] font-bold text-gray-500 hover:text-[#e06d69]">
          <Home className="h-3.5 w-3.5" />
          بازگشت به فروشگاه
        </Link>

        <div className="mx-auto w-full max-w-md py-5 lg:py-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" />
            ورود به حساب
          </span>

          <h1 className="mt-3 text-2xl font-black text-gray-800 md:text-3xl">خوش برگشتی! 👋</h1>
          <p className="mt-2 text-[12px] text-gray-500">
            برای ادامه، شماره موبایلت را وارد کن.
          </p>

          <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm sm:p-6">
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
