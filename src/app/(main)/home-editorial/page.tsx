import { redirect } from 'next/navigation';
import Link from 'next/link';
import { EditorialCard } from '@/components/storefront/cards';
import { Countdown, Progress, SectionHead, Stars } from '@/components/ui';
import { PRODUCTS } from '@/lib/catalog/preview';
import { BRANDS, CIRCLES, FAQ, IMG, TESTIMONIALS } from '@/lib/data';
import { faNum, toFa } from '@/lib/format';
import {
  Bag,
  Bolt,
  Check,
  ChevronLeft,
  Clock,
  Gift,
  Heart,
  Lock,
  Play,
  Refresh,
  Star,
  Truck,
  Whatsapp,
} from '@/components/Icons';

export default function HomeEditorial() {
  if (process.env.GITHUB_PAGES !== '1') redirect('/');
  const week = PRODUCTS.slice(0, 8);

  return (
    <>
      {/* ============ هیرو لوک‌بوک ============ */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="overflow-hidden rounded-[36px] bg-gradient-to-l from-[#fdfaf8] via-[#f6f1ed] to-[#f3ebe4] p-6 md:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* متن */}
            <div className="order-2 lg:order-1">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#e06d69] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" />
                لوک‌بوک پاییز ۱۴۰۵ منتشر شد
              </span>
              <h1 className="text-3xl font-black leading-[1.35] text-[#1d2d4f] md:text-5xl md:leading-[1.3]">
                استایل{' '}
                <span className="relative inline-block text-[#e06d69]">
                  پاییزی
                  <svg className="absolute -bottom-2 right-0 h-3 w-full text-[#e06d69]/30" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <path d="M0,4 Q25,0 50,4 T100,4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>{' '}
                به روایت فروشگاه لیو
              </h1>
              <p className="mt-6 max-w-lg text-[13px] leading-8 text-gray-600">
                کالکشنی از بافت‌های گرم، پالتوهای کلاسیک و رنگ‌های خاکی؛ طراحی‌شده برای روزهایی که می‌خواهی هم راحت باشی و هم
                خاص دیده شوی. هر قطعه با دقت انتخاب شده تا با بقیه کمدت ست شود.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/blog" className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5">
                  <Play className="h-3.5 w-3.5 text-[#e06d69]" />
                  مشاهده لوک‌بوک
                </Link>
                <Link href="/products" className="flex items-center gap-2 rounded-xl bg-[#e06d69] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  خرید کالکشن
                </Link>
              </div>
            </div>

            {/* کلاژ */}
            <div className="relative order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-3">
                <img src={IMG.ig3} alt="مانتو پاییزه" className="h-56 w-full rounded-3xl object-cover md:h-80" />
                <img src={IMG.storeFront} alt="شوروم فروشگاه لیو" className="mt-8 h-56 w-full rounded-3xl object-cover md:h-80" />
              </div>

              <div className="absolute -top-3 right-0 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-xl">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e06d69]/10">
                  <Truck className="h-3.5 w-3.5 text-[#e06d69]" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold text-gray-800">ارسال رایگان</p>
                  <p className="text-[9px] text-gray-400">خرید بالای ۵۰۰ هزار تومان</p>
                </div>
              </div>

              <div className="absolute -bottom-4 left-0 w-40 rounded-2xl bg-[#1d2d4f] p-3 text-center text-white shadow-2xl">
                <p className="text-[9px] text-white/60">تخفیف اولین خرید</p>
                <p className="mt-1 text-2xl font-black text-[#f3b07c]">۱۵٪</p>
                <p className="mt-1 rounded-lg bg-white/10 py-1 text-[9px] font-bold">با کد HELLO15</p>
              </div>

              <div className="absolute bottom-6 right-4 flex w-36 items-center gap-2 rounded-2xl bg-white p-2 shadow-xl">
                <img src={IMG.knit} alt="" className="h-9 w-9 rounded-lg object-cover" />
                <div>
                  <p className="text-[9px] font-bold text-gray-800">پیلوور بافت یقه‌دار</p>
                  <p className="text-[9px] text-[#e06d69]">{faNum(1090000)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ مزیت‌ها ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Truck, t: 'ارسال سریع و رایگان', d: 'تحویل ۲ تا ۴ روز کاری', c: 'bg-rose-50 text-rose-500' },
            { i: Refresh, t: 'ضمانت بازگشت کالا', d: '۷ روز بدون قید و شرط', c: 'bg-emerald-50 text-emerald-500' },
            { i: Lock, t: 'پرداخت امن', d: 'درگاه معتبر شاپرک', c: 'bg-sky-50 text-sky-500' },
            { i: Whatsapp, t: 'مشاوره استایل', d: 'رایگان از طریق واتساپ', c: 'bg-amber-50 text-amber-500' },
          ].map((u) => (
            <div key={u.t} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${u.c}`}>
                <u.i className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[12px] font-extrabold text-gray-800">{u.t}</p>
                <p className="mt-0.5 text-[10px] text-gray-400">{u.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ نوار تیره متحرک ============ */}
      <section className="mt-4 overflow-hidden bg-[#141a30] py-4">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-8 pl-8">
              {['دوخت ایرانی', 'کیفیت ماندگار', 'استایل بی‌زمان', 'بافت‌های گرم', 'ارسال سراسر کشور'].map((t) => (
                <span key={t} className="flex items-center gap-8 whitespace-nowrap text-lg font-black text-white/90">
                  {t}
                  <span className="text-[#e06d69]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ تیکر مرجانی ============ */}
      <section className="overflow-hidden bg-[#e06d69] py-2.5">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-6 pl-6">
              {[
                '۱۵٪ تخفیف اولین خرید با کد HELLO15',
                'تحویل اکسپرس در گرگان و گنبد',
                'بسته‌بندی هدیه رایگان',
                '۷ روز ضمانت بازگشت',
              ].map((t) => (
                <span key={t} className="flex items-center gap-6 whitespace-nowrap text-[11px] font-bold text-white">
                  {t}
                  <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ از کجا شروع کنیم ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-black text-gray-800 md:text-2xl">از کجا شروع کنیم؟</h2>
          <Link href="/category" className="flex items-center gap-1 text-[11px] font-bold text-[#e06d69]">
            همه دسته‌بندی‌ها <ChevronLeft className="h-3 w-3" />
          </Link>
        </div>

        <div className="no-scrollbar flex gap-5 overflow-x-auto pb-2">
          {CIRCLES.map((c) => (
            <Link key={c.n} href="/category" className="group flex w-[92px] shrink-0 flex-col items-center">
              <div
                className={`relative overflow-hidden rounded-full p-[3px] transition-all ${
                  c.live ? 'bg-[#e06d69]' : 'bg-gray-200 group-hover:bg-[#e06d69]/60'
                }`}
              >
                <img src={c.img} alt={c.n} className="h-[84px] w-[84px] rounded-full border-[3px] border-white object-cover" />
                {c.live && (
                  <span className="absolute -top-1 right-2 rounded-full bg-[#e06d69] px-1.5 py-0.5 text-[7px] font-black text-white">
                    NEW
                  </span>
                )}
              </div>
              <p className="mt-2 text-center text-[11px] font-bold text-gray-700">{c.n}</p>
              <p className="text-[9px] text-gray-400">{c.c} محصول</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ لوک‌بوک ============ */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'رنگ‌های شاد', d: 'تونیک و بلوزهای روشن', img: IMG.ig6, n: '۶۴' },
            { t: 'گرم و نرم', d: 'بافت‌ها و پلیورهای پاییزی', img: IMG.knit, n: '۹۶' },
            { t: 'رسمی و مجلسی', d: 'کت‌وشلوار و ست‌های مشکی', img: IMG.ig4, n: '۳۲' },
            { t: 'کلاسیک شهری', d: 'پالتو، کت و رنگ‌های خنثی', img: IMG.ig8, n: '۴۸' },
          ].map((s, i) => (
            <Link key={s.t} href="/category" className="group relative h-72 overflow-hidden rounded-3xl">
              <img src={s.img} alt={s.t} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-gray-700">
                {s.n} محصول
              </span>
              <div className="absolute inset-x-4 bottom-5 text-white">
                <p className="text-lg font-black">{s.t}</p>
                <p className="mt-1 text-[11px] text-white/70">{s.d}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold">
                  مشاهده <ChevronLeft className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ انتخاب‌های این هفته ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <Star className="h-2.5 w-2.5" /> ویترین فروشگاه لیو
          </span>
          <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
            انتخاب‌های <span className="text-[#e06d69]">این هفته</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {week.map((p) => (
            <EditorialCard key={p.id} p={p} />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-[11px] text-gray-500">نمایش ۸ از ۸ محصول</p>
          <div className="h-1.5 w-48 overflow-hidden rounded-full bg-gray-200">
            <div className="h-full w-full rounded-full bg-[#e06d69]" />
          </div>
          <Link href="/products" className="mt-2 rounded-full bg-[#1d2d4f] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#16203a]">
            رفتن به فروشگاه
          </Link>
        </div>
      </section>

      {/* ============ پیشنهاد هفته ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="overflow-hidden rounded-[32px] bg-[#1d2d4f] p-6 md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <img src={PRODUCTS[6].img} alt="پیشنهاد هفته" className="h-72 w-full rounded-3xl object-cover md:h-96" />
              <div className="absolute -left-2 top-4 hidden flex-col gap-2 md:flex">
                {[IMG.knit, IMG.panda, IMG.hoodie].slice(0, 3).map((im) => (
                  <img key={im} src={im} alt="" className="h-16 w-14 rounded-xl border-2 border-white/20 object-cover" />
                ))}
              </div>
              <span className="absolute right-4 top-4 rounded-full bg-[#e06d69] px-3 py-1.5 text-[11px] font-black text-white">٪۳۵ تخفیف</span>
            </div>

            <div className="order-1 text-white lg:order-2">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold">
                <Bolt className="h-3 w-3 text-[#f3b07c]" /> پیشنهاد هفته
              </span>
              <h2 className="text-2xl font-black md:text-3xl">{PRODUCTS[6].name}</h2>
              <p className="mt-2 text-[12px] leading-7 text-white/60">بافت نرم و گرم پاییزی با دوخت تمیز؛ مناسب استایل روزمره و رسمی.</p>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-[10px] text-white/50">پایان پیشنهاد:</span>
                <div className="flex items-center gap-1.5">
                  {[
                    { v: '۰۲', t: 'روز' },
                    { v: '۰۸', t: 'ساعت' },
                    { v: '۴۲', t: 'دقیقه' },
                    { v: '۱۵', t: 'ثانیه' },
                  ].map((b) => (
                    <div key={b.t} className="flex flex-col items-center">
                      <span className="rounded-lg bg-white/10 px-2.5 py-1.5 text-sm font-black">{b.v}</span>
                      <span className="mt-1 text-[9px] text-white/40">{b.t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-[11px] text-white/50">سایز:</p>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL'].map((s, i) => (
                    <span
                      key={s}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-[11px] font-bold ${
                        i === 1 ? 'bg-white text-[#1d2d4f]' : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-[10px]">
                  <span className="text-amber-300">فقط ۱۴ عدد باقی مانده</span>
                  <span className="text-white/50">۴۸٪ فروخته شده</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[48%] rounded-full bg-[#e06d69]" />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-white/40 line-through">{faNum(1390000)} تومان</p>
                  <p className="text-xl font-black text-[#f3b07c]">{faNum(1090000)} تومان</p>
                </div>
                <button className="flex items-center gap-2 rounded-xl bg-[#e06d69] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]">
                  <Bag className="h-4 w-4" />
                  افزودن به سبد
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ دو بنر تبلیغاتی ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { img: IMG.tileSport, t: 'استایل ورزشی' },
            { img: IMG.tileTrend, t: 'استایل ترند' },
          ].map((b) => (
            <Link key={b.t} href="/category" className="group overflow-hidden rounded-3xl">
              <img src={b.img} alt={b.t} className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-52" />
            </Link>
          ))}
        </div>
      </section>

      {/* ============ درباره ما ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            <img src={IMG.showroom} alt="شوروم" className="col-span-2 h-48 w-full rounded-3xl object-cover" />
            <img src={IMG.niloo} alt="فروشگاه" className="h-36 w-full rounded-3xl object-cover" />
            <div className="flex flex-col justify-center gap-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center">
                <p className="text-xl font-black text-[#1d2d4f]">۱۷</p>
                <p className="text-[10px] text-gray-400">شهر تحت پوشش</p>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center">
                <p className="text-xl font-black text-[#e06d69]">۹۵٪</p>
                <p className="text-[10px] text-gray-400">رضایت از خرید</p>
              </div>
            </div>
          </div>

          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
              درباره ما
            </span>
            <h2 className="text-2xl font-black leading-tight text-gray-800 md:text-3xl">
              از یک چرخ خیاطی تا <span className="text-[#e06d69]">یک خانواده بزرگ</span>
            </h2>
            <p className="mt-4 text-[13px] leading-8 text-gray-600">
              سال ۱۳۹۸ بود که مریم با یک چرخ خیاطی دست‌دوم و در اتاق پذیرایی خانه‌شان شروع کرد. امروز فروشگاه لیو با تیمی از
              خیاط، طراح، عکاس و پشتیبان، لباس باکیفیت را به دست بیش از دوازده هزار خانواده ایرانی می‌رساند.
            </p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#e06d69]">
              بیشتر درباره فروشگاه لیو <ChevronLeft className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ نظرات ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
              <Star className="h-2.5 w-2.5" /> صدای مشتری
            </span>
            <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
              آنچه مشتری‌ها <span className="text-[#e06d69]">درباره ما می‌گویند</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4">
            <div className="text-center">
              <p className="text-2xl font-black text-[#1d2d4f]">۴.۹</p>
              <Stars value={5} className="mt-1 h-2.5 w-2.5" />
            </div>
            <div className="w-28 space-y-1">
              {[5, 4, 3, 2].map((s) => (
                <div key={s} className="flex items-center gap-1.5">
                  <span className="w-2 text-[8px] text-gray-400">{toFa(s)}</span>
                  <Progress value={s === 5 ? 92 : s === 4 ? 6 : s === 3 ? 1.5 : 0.5} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { n: 'مریم احمدی', city: 'گرگان', t: 'جنس بافت واقعاً عالیه، دقیقاً همون رنگی که تو عکس بود. سایزبندی هم دقیق بود و با جدول راهنما کاملاً می‌خوند. بسته‌بندی هم خیلی شیک بود.', c: '#e06d69', i: 'م' },
            { n: 'نیلوفر رضایی', city: 'گنبد', t: 'برای مراسم خریدم و همه پرسیدن از کجا گرفتم! دوختش تمیزه و پارچه‌اش اصلاً چروک نمی‌شه.', c: '#10b981', i: 'ن' },
            { n: 'فاطمه حسینی', city: 'رشت', t: 'پشتیبانی خیلی خوب راهنماییم کرد که چه سایزی بردارم. قد شلوار هم دقیقاً اندازه‌ست و فرمش خیلی قشنگ می‌ایسته.', c: '#ec4899', i: 'ف' },
          ].map((t) => (
            <div key={t.n} className="rounded-2xl border border-gray-100 bg-white p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600">
                  <Check className="h-2.5 w-2.5" /> خریدار
                </span>
                <Stars value={5} className="h-3 w-3" />
              </div>
              <p className="text-[12px] leading-7 text-gray-600">{t.t}</p>
              <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: t.c }}>
                  {t.i}
                </span>
                <div>
                  <p className="text-[11px] font-bold text-gray-800">{t.n}</p>
                  <p className="text-[9px] text-gray-400">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
