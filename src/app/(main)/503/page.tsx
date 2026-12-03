import Link from 'next/link';
import { Countdown } from '@/components/ui';
import { Alert, Check, Clock, Refresh, Shield } from '@/components/Icons';

export default function MaintenancePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <div className="rounded-[36px] border border-gray-100 bg-white p-6 text-center md:p-12">
        <div className="flex items-center justify-center gap-2">
          <span className="text-6xl font-black tracking-tight text-[#e06d69] md:text-8xl">۵۰۳</span>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e06d69]/10 text-[#e06d69] md:h-20 md:w-20">
            <Refresh className="h-7 w-7 md:h-9 md:w-9" />
          </span>
        </div>

        <h1 className="mt-4 text-xl font-black text-gray-800 md:text-2xl">نگهداری موقت — خطای ۵۰۳</h1>
        <p className="mt-2 text-[12px] font-bold text-[#e06d69]">کارگاه فروشگاه لیو در حال دوخت‌ودوز و بروزرسانی است!</p>
        <p className="mx-auto mt-3 max-w-md text-[11px] leading-7 text-gray-500">
          تیم فنی ما در حال بهبود سرعت و افزودن امکانات جدید است. نگران نباش، سبد خریدت و سفارش‌های قبلی‌ات محفوظ می‌مانند.
          چند لحظه دیگر برمی‌گردیم.
        </p>

        <div className="mt-6 flex items-center justify-center">
          <Countdown hours={1} minutes={47} seconds={11} />
        </div>

        <div className="mx-auto mt-6 max-w-md">
          <div className="mb-1.5 flex items-center justify-between text-[10px] text-gray-500">
            <span>پیشرفت تعمیر و بروزرسانی</span>
            <span className="font-bold text-[#e06d69]">۶۸٪ — در حال تعمیر</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-l from-[#e06d69] to-[#c94459]" />
          </div>
        </div>

        <ul className="mx-auto mt-6 max-w-sm space-y-2 text-right">
          {[
            { t: 'فروشگاه آنلاین', s: 'فعال' },
            { t: 'پیگیری سفارش', s: 'فعال' },
            { t: 'پشتیبانی تلفنی', s: 'فعال' },
          ].map((x) => (
            <li key={x.t} className="flex items-center justify-between rounded-xl bg-[#f7f7f8] px-3 py-2">
              <span className="flex items-center gap-1.5 text-[11px] text-gray-600">
                <Check className="h-3.5 w-3.5 text-emerald-500" /> {x.t}
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-600">{x.s}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-[#e06d69]/20 bg-[#fdf1f1] p-4">
          <p className="text-[11px] font-bold text-gray-700">می‌خواهید به‌محض آماده‌شدن باخبر شوید؟</p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              placeholder="ایمیل شما"
              className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69]"
            />
            <button className="rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">اطلاع بده</button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Link href="/" className="rounded-xl bg-[#1d2d4f] px-5 py-2.5 text-[11px] font-bold text-white">
            تلاش دوباره
          </Link>
          <Link href="/contact" className="rounded-xl border border-gray-200 px-5 py-2.5 text-[11px] font-bold text-gray-600">
            تماس با پشتیبانی
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-gray-100 pt-4 text-[9px] text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> آخرین بروزرسانی: امروز، ۱۰:۳۰
          </span>
          <span className="flex items-center gap-1">
            <Alert className="h-3 w-3" /> کد خطا: 503 Service Unavailable
          </span>
          <span className="flex items-center gap-1">
            <Shield className="h-3 w-3" /> داده‌های شما امن است
          </span>
        </div>
      </div>
    </div>
  );
}
