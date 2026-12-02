import Link from 'next/link';
import { IMG } from '@/lib/data';
import { Progress } from '@/components/ui';
import { ChevronLeft, Heart, Mail, Pin, Shield, Sparkles, Star, Tag, Tshirt } from '@/components/Icons';

export default function AboutPage() {
  return (
    <>
      {/* هیرو */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <img src={IMG.showroom} alt="فروشگاه شیوا استور" className="h-52 w-full rounded-3xl object-cover md:h-64" />
              <img src={IMG.niloo} alt="شعبه" className="mt-6 h-52 w-full rounded-3xl object-cover md:h-64" />
              <img src={IMG.interior} alt="دکوراسیون" className="h-52 w-full rounded-3xl object-cover md:h-64" />
              <img src={IMG.storeFront} alt="ورودی فروشگاه" className="mt-6 h-52 w-full rounded-3xl object-cover md:h-64" />
            </div>
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-black text-[#e06d69] shadow-xl">
              پ
            </span>
          </div>

          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" /> درباره شیوا استور
            </span>
            <h1 className="text-2xl font-black leading-[1.5] text-gray-800 md:text-4xl md:leading-[1.4]">
              ما اینجا هستیم تا <span className="text-[#e06d69]">استایل خوب</span> حق همه باشه، نه یک امتیاز.
            </h1>
            <p className="mt-5 text-[13px] leading-8 text-gray-600">
              شیوا استور از یک کارگاه کوچک دو نفره در گرگان شروع شد؛ با یک باور ساده: لباس خوب نباید گران تمام شود. امروز
              بیش از دوازده هزار خانواده ایرانی به سلیقه و صداقت ما اعتماد کرده‌اند.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-xl bg-[#e06d69] px-5 py-3 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
                تماس با ما
              </Link>
              <Link href="/shop" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-[11px] font-bold text-gray-700">
                دیدن فروشگاه
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* آمار */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { v: '۱۲٬۵۰۰+', t: 'مشتری راضی' },
            { v: '۸۵۰+', t: 'محصول متنوع' },
            { v: '۳۱', t: 'شهر تحت پوشش' },
            { v: '۹۵٪', t: 'رضایت از خرید' },
          ].map((s) => (
            <div key={s.t} className="rounded-2xl border border-gray-100 bg-white p-5 text-center">
              <p className="text-xl font-black text-[#1d2d4f]">{s.v}</p>
              <p className="mt-1 text-[10px] text-gray-400">{s.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* داستان ما */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[32px]">
            <img src={IMG.atelier} alt="کارگاه دوخت" className="h-80 w-full object-cover md:h-[420px]" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#e06d69]">داستان ما</span>
            <h2 className="mt-2 text-2xl font-black leading-tight text-gray-800 md:text-3xl">
              از یک چرخ خیاطی، تا یک <span className="text-[#e06d69]">خانواده بزرگ</span>
            </h2>
            <div className="mt-4 space-y-3 text-[12px] leading-8 text-gray-600">
              <p>
                سال ۱۳۹۸ بود که مریم با پس‌انداز چند ساله‌اش یک چرخ خیاطی دست‌دوم خرید و در اتاق پذیرایی خانه شروع به
                دوختن کرد. اولین سفارش‌ها را با پیک موتوری می‌فرستاد و پشت جعبه‌ها دست‌نویس می‌نوشت: «ممنون که به ما اعتماد
                کردید.»
              </p>
              <p>
                کم‌کم اتاق پذیرایی کوچک شد. یک کارگاه کوچک اجاره کردیم، دو نفر شدیم، ده نفر شدیم. اما چیزی که هیچ‌وقت عوض
                نشد، همان یادداشت دست‌نویس است که هنوز پشت بسته‌های شیوا استور می‌چسبد.
              </p>
              <p>
                امروز شیوا استور یک خانواده است؛ از خیاط و طراح تا پشتیبان و عکاس. همه ما یک چیز را باور داریم: لباس خوب
                باید در دسترس همه باشد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ارزش‌های ما */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 text-center">
          <span className="text-[11px] font-bold text-[#e06d69]">ارزش‌های ما</span>
          <h2 className="mt-2 text-2xl font-black text-gray-800 md:text-3xl">چیزهایی که هرگز عوض نمی‌شوند</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'کیفیت بدون توافق', d: 'هر قطعه پیش از ارسال، کنترل کیفیت سه‌مرحله‌ای می‌شود.', i: Heart, c: 'bg-rose-50 text-rose-500' },
            { t: 'صداقت در قیمت', d: 'قیمت واقعی، بدون تخفیف الکی و اعداد بزرگ‌شده.', i: Tag, c: 'bg-amber-50 text-amber-500' },
            { t: 'خلاقیت روزمره', d: 'طرح‌هایی که برای زندگی واقعی طراحی شده‌اند.', i: Sparkles, c: 'bg-violet-50 text-violet-500' },
            { t: 'مشتری، اول', d: 'پاسخگویی واقعی، حتی بعد از فروش.', i: Shield, c: 'bg-emerald-50 text-emerald-500' },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-gray-100 bg-white p-5">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${v.c}`}>
                <v.i className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[13px] font-extrabold text-gray-800">{v.t}</h3>
              <p className="mt-1.5 text-[11px] leading-6 text-gray-500">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* مسیر ما */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 text-center">
          <span className="text-[11px] font-bold text-[#e06d69]">مسیر ما</span>
          <h2 className="mt-2 text-2xl font-black text-gray-800 md:text-3xl">هفت سال، قدم‌به‌قدم</h2>
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 top-6 hidden h-0.5 bg-gray-200 md:block" />
          <div className="grid gap-4 md:grid-cols-5">
            {[
              { y: '۱۳۹۸', t: 'تولد در یک اتاق پذیرایی', d: 'اولین چرخ خیاطی و اولین سفارش.' },
              { y: '۱۳۹۹', t: 'اولین کارگاه', d: 'اجاره کارگاه کوچک و استخدام دو خیاط.' },
              { y: '۱۴۰۱', t: 'راه‌اندازی فروشگاه آنلاین', d: 'شروع ارسال به سراسر کشور.' },
              { y: '۱۴۰۳', t: 'ده هزار مشتری', d: 'ورود به باشگاه برندهای محبوب.' },
              { y: '۱۴۰۵', t: 'امروز', d: 'سه شعبه و بیش از ۱۲ هزار خانواده.' },
            ].map((m) => (
              <div key={m.y} className="relative rounded-2xl border border-gray-100 bg-white p-4 text-center">
                <span className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#e06d69] text-[10px] font-black text-white">
                  {m.y.slice(-2)}
                </span>
                <p className="text-[10px] font-bold text-[#e06d69]">{m.y}</p>
                <p className="mt-1 text-[11px] font-extrabold text-gray-800">{m.t}</p>
                <p className="mt-1 text-[9px] leading-5 text-gray-500">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* تیم */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 text-center">
          <span className="text-[11px] font-bold text-[#e06d69]">تیم ما</span>
          <h2 className="mt-2 text-2xl font-black text-gray-800 md:text-3xl">آدم‌هایی که شیوا استور را می‌سازند</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: 'مریم شیوا استور', r: 'بنیان‌گذار', c: '#e06d69', i: 'م' },
            { n: 'سام راد', r: 'مدیر خلاقیت', c: '#1d2d4f', i: 'س' },
            { n: 'لیلا احمدی', r: 'مدیر محصول', c: '#10b981', i: 'ل' },
            { n: 'امید کاظمی', r: 'مدیر پشتیبانی', c: '#b08968', i: 'ا' },
          ].map((m) => (
            <div key={m.n} className="rounded-2xl border border-gray-100 bg-white p-5 text-center">
              <span
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-xl font-black text-white"
                style={{ background: m.c }}
              >
                {m.i}
              </span>
              <p className="mt-3 text-[12px] font-extrabold text-gray-800">{m.n}</p>
              <p className="text-[10px] text-gray-400">{m.r}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-[32px] bg-gradient-to-l from-[#e06d69] to-[#c94459] p-8 text-white md:flex-row">
          <div>
            <h2 className="text-xl font-black md:text-2xl">دوست داری بخشی از این خانواده باشی؟</h2>
            <p className="mt-2 text-[11px] text-white/80">ما همیشه دنبال آدم‌های خوب هستیم؛ از خیاط تا پشتیبان.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/contact" className="rounded-xl bg-white px-5 py-3 text-[11px] font-bold text-[#e06d69]">
              فرصت‌های شغلی
            </Link>
            <Link href="/contact" className="rounded-xl border border-white/40 px-5 py-3 text-[11px] font-bold text-white">
              تماس با ما
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
