'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toFa } from '@/lib/format';
import { Alert, Check, ChevronLeft, Clock, Lock, Printer, Refresh, Search, Share, Shield, Truck } from '@/components/Icons';
import { CONTACT } from '@/lib/brand';

const SECTIONS = [
  {
    t: 'شرایط استفاده از سایت',
    b: [
      'استفاده از خدمات فروشگاه لیو به معنای پذیرش کامل این شرایط است. شما متعهد می‌شوید اطلاعات صحیح و به‌روز وارد کنید.',
      'هرگونه سوءاستفاده از کد تخفیف، ثبت سفارش جعلی یا تلاش برای نفوذ به سیستم، موجب مسدودسازی حساب کاربری خواهد شد.',
      'قیمت‌ها به تومان و شامل مالیات بر ارزش افزوده است؛ فروشگاه لیو حق تغییر قیمت‌ها را پیش از ثبت نهایی سفارش محفوظ می‌داند.',
    ],
  },
  {
    t: 'ثبت‌نام و حساب کاربری',
    b: [
      'برای ثبت سفارش لازم است شماره موبایل خود را تایید کنید. حساب کاربری شخصی است و انتقال آن به دیگران مجاز نیست.',
      'مسئولیت حفظ رمز عبور با کاربر است. در صورت مشاهده فعالیت مشکوک، سریعاً با پشتیبانی تماس بگیرید.',
    ],
  },
  {
    t: 'حریم خصوصی و امنیت اطلاعات',
    b: [
      'اطلاعات شما فقط برای پردازش سفارش و بهبود تجربه خرید استفاده می‌شود و در اختیار شخص ثالث قرار نمی‌گیرد.',
      'پرداخت‌ها از طریق درگاه امن شاپرک انجام می‌شود و اطلاعات کارت بانکی شما هرگز در سرورهای ما ذخیره نمی‌شود.',
      'می‌توانید هر زمان درخواست حذف حساب و داده‌های خود را از طریق پشتیبانی ثبت کنید.',
    ],
  },
  {
    t: 'شرایط ارسال و تحویل',
    b: [
      'ارسال به گرگان و گنبد با پیک همان‌روز و به سایر شهرها با پست پیشتاز یا تیپاکس انجام می‌شود.',
      'زمان تحویل برای شهرهای بزرگ ۲ تا ۴ روز کاری و برای مناطق دورافتاده تا ۵ روز کاری است.',
      'حد ارسال رایگان بر اساس مبلغ کالاها پس از تخفیف محاسبه می‌شود. هزینه ارسال پیش از پرداخت به‌صورت شفاف نمایش داده می‌شود.',
    ],
  },
  {
    t: 'رویه مرجوعی و بازگشت کالا',
    b: [
      'تا ۷ روز پس از دریافت می‌توانید برای مرجوعی یا تعویض کالای استفاده‌نشده با بسته‌بندی سالم درخواست بدهید.',
      'هزینه ارسال مرجوعی در صورت ایراد کالا بر عهده فروشگاه لیو و در صورت انصراف شخصی بر عهده خریدار است.',
      'کالاهای سفارشی‌دوخت و اقلام بهداشتی مشمول مرجوعی نیستند.',
    ],
  },
  {
    t: 'راهنمای انتخاب سایز',
    b: [
      'در هر صفحه محصول جدول اندازه دقیق (دور سینه، دور کمر، قد) درج شده است. توصیه می‌کنیم پیش از خرید اندازه‌های خود را با متر بگیرید.',
      'در صورت تردید بین دو سایز، سایز بزرگ‌تر را انتخاب کنید یا از مشاوره آنلاین استفاده کنید.',
    ],
  },
  {
    t: 'روش‌های پرداخت',
    b: [
      'پرداخت آنلاین با تمام کارت‌های عضو شتاب، کیف پول فروشگاه لیو و پرداخت در محل (در سه شهر گرگان، گنبد و ساری) امکان‌پذیر است.',
      'در پرداخت در محل، هزینه در زمان تحویل به مامور پیک پرداخت می‌شود و امکان بررسی کالا وجود دارد.',
    ],
  },
  {
    t: 'تضمین اصالت و کیفیت',
    b: [
      'تمام محصولات فروشگاه لیو در کارگاه خود ما یا کارگاه‌های همکار تحت نظارت تولید می‌شوند و پیش از ارسال کنترل کیفیت می‌شوند.',
      'در صورت مشاهده هر ایراد دوخت یا پارچه، تعویض رایگان انجام می‌شود.',
    ],
  },
  {
    t: 'قوانین تخفیف و باشگاه مشتریان',
    b: [
      'کدهای تخفیف یک‌بار مصرف‌اند و با سایر تخفیف‌ها قابل جمع نیستند مگر در کمپین‌های مشخص‌شده.',
      'امتیازهای باشگاه مشتریان تا یک سال اعتبار دارند و قابل انتقال به حساب دیگران نیستند.',
    ],
  },
  {
    t: 'تغییر در سیاست‌ها',
    b: [
      'این سیاست‌ها ممکن است به دلیل تغییر قوانین یا بهبود خدمات به‌روزرسانی شوند. تاریخ آخرین بروزرسانی در بالای همین صفحه درج شده است.',
      'ادامه استفاده از سایت پس از هر تغییر، به معنای پذیرش نسخه جدید سیاست‌هاست.',
    ],
  },
];

export default function PoliciesPage() {
  const [active, setActive] = useState(0);
  const [q, setQ] = useState('');

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12">
      <nav className="mb-4 flex items-center gap-1.5 text-[10px] text-gray-400">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <span className="text-gray-600">سیاست‌های فروشگاه</span>
      </nav>

      {/* هیرو */}
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-l from-[#e06d69] to-[#c94459] p-6 text-white md:p-10">
        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> آخرین بروزرسانی: ۱۵ مهر ۱۴۰۵
            </span>
            <h1 className="mt-3 text-xl font-black md:text-3xl">سیاست‌ها و قوانین فروشگاه لیو</h1>
            <p className="mt-3 max-w-xl text-[11px] leading-7 text-white/80">
              برای اینکه تجربه خرید امن و شفافی داشته باشی، تمام قواعد مربوط به ثبت سفارش، ارسال، مرجوعی، گارانتی و حریم
              خصوصی را در این صفحه شفاف نوشتیم.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => window.print()} className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-[10px] font-bold text-[#e06d69]">
                <Printer className="h-3.5 w-3.5" /> چاپ / ذخیره PDF
              </button>
              <button className="flex items-center gap-1.5 rounded-xl border border-white/40 px-4 py-2.5 text-[10px] font-bold text-white">
                <Share className="h-3.5 w-3.5" /> اشتراک‌گذاری
              </button>
            </div>
          </div>
          <span className="hidden h-24 w-24 items-center justify-center rounded-3xl bg-white/15 md:flex">
            <Shield className="h-12 w-12" />
          </span>
        </div>
      </div>

      {/* کارت‌های سریع */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { t: 'شرایط استفاده', d: 'قواعد ثبت‌نام و حساب', i: Shield, c: 'bg-rose-50 text-rose-500' },
          { t: 'حریم خصوصی', d: 'امنیت اطلاعات شما', i: Lock, c: 'bg-emerald-50 text-emerald-500' },
          { t: 'ارسال و تحویل', d: 'زمان‌بندی و هزینه', i: Truck, c: 'bg-sky-50 text-sky-500' },
          { t: 'مرجوعی', d: '۷ روز ضمانت بازگشت', i: Refresh, c: 'bg-amber-50 text-amber-500' },
        ].map((c) => (
          <div key={c.t} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.c}`}>
              <c.i className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-gray-800">{c.t}</p>
              <p className="text-[9px] text-gray-400">{c.d}</p>
            </div>
          </div>
        ))}
      </div>

      {/* هشدار */}
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[10px] leading-6 text-amber-800">
        <Alert className="mt-0.5 h-4 w-4 shrink-0" />
        توجه: این سیاست‌ها ممکن است به دلیل تغییر قوانین یا بهبود خدمات به‌روزرسانی شوند؛ تاریخ آخرین بازبینی در بالای همین
        صفحه درج شده است. مسئولیت بررسی نسخه جدید بر عهده کاربر است.
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[260px_1fr]">
        {/* فهرست */}
        <aside className="lg:sticky lg:top-[200px] lg:self-start">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center justify-between text-[12px] font-extrabold text-gray-800">
              فهرست مطالب
              <span className="text-[10px] font-normal text-gray-400">{toFa(SECTIONS.length)} بخش</span>
            </h3>
            <div className="relative mb-3">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="جستجو در سیاست‌ها…"
                className="w-full rounded-lg border border-gray-200 bg-[#fafafa] py-2 pl-8 pr-3 text-[10px] outline-none focus:border-[#e06d69]"
              />
              <Search className="absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-400" />
            </div>
            <ul className="space-y-1">
              {SECTIONS.map((s, i) => (
                <li key={s.t}>
                  <a
                    href={`#sec-${i}`}
                    onClick={() => setActive(i)}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] transition-colors ${
                      active === i ? 'bg-[#e06d69]/10 font-bold text-[#e06d69]' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-[9px] text-gray-300">{toFa(i + 1)}</span>
                    {s.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-gray-800">
              <Clock className="h-3.5 w-3.5 text-[#e06d69]" /> سوالی داری؟
            </p>
            <p className="mt-1.5 text-[10px] leading-5 text-gray-500">پشتیبانی {CONTACT.hours} پاسخگوی شماست.</p>
            <a href={CONTACT.phoneHref} className="mt-2 block rounded-lg bg-[#e06d69]/10 py-2 text-center text-[10px] font-bold text-[#e06d69]">
              {CONTACT.phoneFa}
            </a>
          </div>
        </aside>

        {/* متن */}
        <div className="space-y-3">
          {SECTIONS.map((s, i) => (
            <section key={s.t} id={`sec-${i}`} className="scroll-mt-40 rounded-2xl border border-gray-100 bg-white p-5">
              <h2 className="mb-3 flex items-center gap-2 text-[13px] font-extrabold text-gray-800">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#e06d69]/10 text-[10px] text-[#e06d69]">
                  {toFa(i + 1)}
                </span>
                {s.t}
              </h2>
              <ul className="space-y-2">
                {s.b.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[11px] leading-7 text-gray-600">
                    <Check className="mt-1.5 h-3 w-3 shrink-0 text-[#e06d69]" />
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
