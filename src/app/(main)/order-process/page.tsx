import Link from 'next/link';
import { toFa } from '@/lib/format';

export const metadata = { title: 'روند ثبت سفارش', alternates: { canonical: '/order-process/' } };

const STEPS = [
  {
    t: 'انتخاب محصول و سایز و رنگ',
    d: 'در صفحه هر محصول، سایز و رنگ موردنظرتان را انتخاب کنید.',
  },
  {
    t: 'افزودن به سبد خرید',
    d: 'محصول انتخاب‌شده را به سبد خرید اضافه کنید؛ می‌توانید خرید را ادامه دهید یا از سبد خرید وارد مرحله ثبت سفارش شوید.',
  },
  {
    t: 'ورود یا عضویت',
    d: 'برای ثبت سفارش لازم است با شماره موبایل و کد تأیید وارد حساب کاربری شوید.',
  },
  {
    t: 'ثبت اطلاعات گیرنده و آدرس',
    d: 'محل تحویل را روی نقشه مشخص کنید و اطلاعات گیرنده و نشانی (نام و نام خانوادگی، شماره موبایل، کد پستی، پلاک، طبقه و واحد) را ثبت کنید. نشانی‌های ذخیره‌شده در حساب کاربری را هم می‌توانید انتخاب کنید.',
  },
  {
    t: 'انتخاب روش ارسال',
    d: 'روش ارسال (ارسال یا دریافت حضوری) را انتخاب کنید. هزینه ارسال پیش از ثبت نهایی سفارش، در همان مرحله نمایش داده می‌شود.',
  },
  {
    t: 'ثبت نهایی سفارش',
    d: 'درگاه پرداخت فعلاً فعال نیست و با ثبت سفارش مبلغی از شما دریافت نمی‌شود. پس از ثبت نهایی، شماره سفارش و کد پیگیری به شما نمایش داده می‌شود.',
  },
  {
    t: 'پیگیری سفارش',
    d: 'وضعیت سفارش را می‌توانید در حساب کاربری، بخش سفارش‌ها، مشاهده و پیگیری کنید.',
  },
];

export default function OrderProcessPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" /> راهنمای خرید
      </span>
      <h1 className="text-2xl font-black leading-[1.5] text-gray-800 md:text-4xl md:leading-[1.4]">
        روند ثبت سفارش در <span className="text-[#e06d69]">Leeo</span>
      </h1>
      <ol className="mt-8 space-y-3">
        {STEPS.map((s, i) => (
          <li key={s.t} className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e06d69] text-xs font-black text-white">
              {toFa(i + 1)}
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-gray-800">{s.t}</h2>
              <p className="mt-1.5 text-[13px] leading-7 text-gray-600">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/products" className="rounded-xl bg-[#e06d69] px-5 py-3 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
          مشاهده محصولات
        </Link>
        <Link href="/dashboard/orders" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-[11px] font-bold text-gray-700">
          پیگیری سفارش
        </Link>
      </div>
    </section>
  );
}
