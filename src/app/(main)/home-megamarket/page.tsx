import { redirect } from 'next/navigation';
import Link from 'next/link';
import { HeroSlider } from '@/components/storefront/HeroSlider';
import { CatalogGrid } from '@/components/storefront/CatalogGrid';
import { GiftCardBox, OutfitBuilder } from '@/components/storefront/Megamarket';
import { Accordion, Progress, SectionHead, Stars } from '@/components/ui';
import { PRODUCTS } from '@/lib/catalog/preview';
import { BRANCHES, BRANCHES as BR, FAQ, IMG, POSTS } from '@/lib/data';
import { faNum, toFa } from '@/lib/format';
import {
  Bag,
  Bell,
  Bolt,
  Box,
  Check,
  ChevronLeft,
  Clock,
  Gift,
  Heart,
  Home,
  Pin,
  Refresh,
  Shield,
  Sparkles,
  Star,
  Tag,
  Truck,
  Wallet,
} from '@/components/Icons';

const CAT_LIST = [
  { n: 'پوشاک زنانه', c: '۶۴', i: Heart, badge: '۶۴' },
  { n: 'پوشاک مردانه', c: '', i: Sparkles },
  { n: 'بچگانه و نوزاد', c: '', i: Home },
  { n: 'کفش و کتانی', c: '', i: Box },
  { n: 'کیف و اکسسوری', c: '', i: Wallet },
  { n: 'خانه و آشپزخانه', c: '', i: Home },
  { n: 'آرایشی و بهداشتی', c: '', i: Tag },
  { n: 'ورزشی', c: '', i: Bolt },
  { n: 'حراج و تخفیف', c: '', i: Tag, hot: 'داغ' },
];

export default function HomeMegamarket() {
  if (process.env.GITHUB_PAGES !== '1') redirect('/');
  return (
    <>
      {/* ============ هیرو ============ */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="grid gap-4 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <HeroSlider images={[IMG.slide2, IMG.slide1, IMG.slide3]} arrows />
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center gap-2 border-b border-gray-100 pb-3 text-sm font-extrabold text-gray-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e06d69]/10">
                <Box className="h-4 w-4 text-[#e06d69]" />
              </span>
              دسته‌بندی کالاها
            </h3>
            <ul className="space-y-1">
              {CAT_LIST.map((c) => (
                <li key={c.n}>
                  <Link
                    href="/category"
                    className="flex items-center justify-between rounded-xl px-2 py-2 text-[11px] text-gray-600 transition-colors hover:bg-[#e06d69]/5 hover:text-[#e06d69]"
                  >
                    <span className="flex items-center gap-2">
                      <c.i className="h-3.5 w-3.5 text-gray-400" />
                      {c.n}
                    </span>
                    <span className="flex items-center gap-1.5">
                      {c.badge && <span className="rounded bg-[#e06d69] px-1.5 py-0.5 text-[8px] font-bold text-white">{c.badge}</span>}
                      {c.hot && <span className="rounded bg-red-500 px-1.5 py-0.5 text-[8px] font-bold text-white">{c.hot}</span>}
                      <ChevronLeft className="h-3 w-3 text-gray-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ سه کارت تبلیغاتی ============ */}
      <section className="mx-auto max-w-7xl px-4 py-2">
        <div className="grid gap-3 md:grid-cols-3">
          <Link href="/products" className="group flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5">
            <div>
              <span className="mb-2 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-600">جدید</span>
              <p className="text-sm font-extrabold text-gray-800">ارسال اکسپرس ۳ ساعته</p>
              <p className="mt-1 text-[10px] text-gray-400">ویژه گرگان و گنبد کاووس</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
              <Bolt className="h-5 w-5" />
            </span>
          </Link>

          <Link href="/dashboard" className="group flex items-center justify-between rounded-2xl bg-[#1d2d4f] p-5 text-white">
            <div>
              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold">
                <Wallet className="h-2.5 w-2.5" /> کیف پول فروشگاه لیو
              </span>
              <p className="text-sm font-extrabold">۱۰٪ بازگشت وجه</p>
              <p className="mt-1 text-[10px] text-white/60">با شارژ کیف پول، هر خرید سود دارد</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Wallet className="h-5 w-5" />
            </span>
          </Link>

          <Link href="/products" className="group flex items-center justify-between rounded-2xl bg-[#e06d69] p-5 text-white">
            <div>
              <span className="mb-2 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold">پیشنهاد لحظه‌ای</span>
              <p className="text-sm font-extrabold">تا ۶۰٪ تخفیف</p>
              <p className="mt-1 text-[10px] text-white/70">روی بافت‌ها و پلیورهای پاییزی</p>
            </div>
            <div className="flex gap-1 text-[10px] font-black">
              {['۱', '۵', '۲۸', '۳۳'].map((n, i) => (
                <span key={i} className="rounded bg-white/15 px-1.5 py-1">
                  {n}
                </span>
              ))}
            </div>
          </Link>
        </div>
      </section>

      {/* ============ میانبرهای رنگی ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
          {[
            { t: 'راهنمای سایز', i: Box, c: 'bg-gray-800' },
            { t: 'فروشگاه‌ها', i: Pin, c: 'bg-teal-500' },
            { t: 'باشگاه مشتریان', i: Gift, c: 'bg-emerald-500' },
            { t: 'کارت هدیه', i: Gift, c: 'bg-pink-500' },
            { t: 'ست‌ساز', i: Sparkles, c: 'bg-violet-500' },
            { t: 'پرفروش‌ها', i: Bolt, c: 'bg-orange-500' },
            { t: 'جدیدترین‌ها', i: Star, c: 'bg-sky-500' },
            { t: 'شگفت‌انگیزها', i: Star, c: 'bg-rose-500' },
          ].map((q) => (
            <Link key={q.t} href="/products" className="group flex flex-col items-center gap-2">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-transform group-hover:-translate-y-1 ${q.c}`}>
                <q.i className="h-6 w-6" />
              </span>
              <span className="text-center text-[10px] font-bold text-gray-600">{q.t}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ شگفت‌انگیزها ============ */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-gray-800">
              <Bolt className="h-4 w-4 text-[#e06d69]" /> شگفت‌انگیزهای امروز
            </h3>
            <span className="rounded-full bg-[#e06d69]/10 px-2.5 py-1 text-[10px] font-bold text-[#e06d69]">پایان تا ۰۲:۴۵:۱۰</span>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {PRODUCTS.slice(0, 6).map((p) => (
              <div key={p.id} className="flex w-52 shrink-0 items-center gap-2 rounded-2xl border border-gray-100 p-2">
                <img src={p.img} alt={p.name} className="h-16 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-[10px] font-bold text-gray-800">{p.name}</p>
                  <p className="mt-1 flex items-center gap-1 text-[10px]">
                    <span className="rounded bg-[#e06d69] px-1 py-0.5 text-[8px] font-bold text-white">٪{toFa(p.discount || 24)}</span>
                    <span className="font-extrabold text-[#e06d69]">{faNum(p.price)}</span>
                  </p>
                  <div className="mt-1.5">
                    <Progress value={72} />
                    <p className="mt-1 text-[8px] text-gray-400">۷۲٪ فروخته شده</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ کاتالوگ ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-black text-gray-800 md:text-xl">
            منتخب <span className="text-[11px] font-normal text-gray-400">— ۱۲ کالا در این دسته</span>
          </h2>
          <Link href="/products" className="flex items-center gap-1 text-[11px] font-bold text-[#e06d69]">
            همه محصولات <ChevronLeft className="h-3 w-3" />
          </Link>
        </div>
        <CatalogGrid />
      </section>

      {/* ============ لیست‌های رتبه‌بندی ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { t: 'پرفروش‌ترین‌ها', note: 'فروش در این ماه', key: 'sold' as const },
            { t: 'محبوب‌ترین‌ها', note: 'امتیاز از ۵', key: 'rating' as const },
            { t: 'پربازدیدترین‌ها', note: 'بازدید', key: 'view' as const },
          ].map((col) => (
            <div key={col.t} className="rounded-2xl border border-gray-100 bg-white p-4">
              <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-sm font-extrabold text-gray-800">{col.t}</h3>
                <Link href="/products" className="text-[10px] font-bold text-[#e06d69]">
                  همه
                </Link>
              </div>
              <ul className="space-y-3">
                {PRODUCTS.slice(0, 4).map((p, i) => (
                  <li key={p.id}>
                    <Link href={`/product/${p.slug}`} className="group flex items-center gap-2.5">
                      <span className="w-3 text-[11px] font-black text-gray-300">{toFa(i + 1)}</span>
                      <img src={p.img} alt={p.name} className="h-12 w-11 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-[11px] font-bold text-gray-700 group-hover:text-[#e06d69]">{p.name}</p>
                        <p className="mt-0.5 text-[9px] text-gray-400">
                          {col.key === 'sold' && `${faNum(320 + i * 180)} ${col.note}`}
                          {col.key === 'rating' && `${toFa((5 - i * 0.1).toFixed(1))} ${col.note}`}
                          {col.key === 'view' && `${faNum(21000 - i * 3200)} ${col.note}`}
                        </p>
                      </div>
                      <span className="text-[10px] font-extrabold text-[#e06d69]">{faNum(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ============ ست‌ساز ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <OutfitBuilder />
      </section>

      {/* ============ برندها ============ */}
      <section className="overflow-hidden border-y border-gray-100 bg-white py-5">
        <p className="mb-3 text-center text-[11px] font-bold text-gray-500">
          برندهای همکار <span className="text-gray-300">—</span> بیش از ۴۰ برند ایرانی و خارجی
        </p>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-10 pl-10">
              {['PANIDA', 'Niloo', 'MAHOOR', 'rosa.', 'ARTA', 'Viona', 'DORNA', 'kian kids', 'AVIN', 'Tara&Co', 'SETAREH', 'ilia'].map((b) => (
                <span key={b} className="whitespace-nowrap text-lg font-black tracking-tight text-gray-300">
                  {b}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ کارت هدیه ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <GiftCardBox />
      </section>

      {/* ============ باشگاه مشتریان ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHead pill="باشگاه مشتریان" title="با هر خرید، یک قدم به" accent="سطح بالاتر" />

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: 'سطح برنزی', p: '۰ تا ۵۰۰ هزار تومان', feats: ['۱٪ بازگشت وجه', 'ارسال رایگان بالای ۱ میلیون', 'پشتیبانی تلفنی'], pop: false, c: 'from-amber-100 to-amber-50 text-amber-700' },
            { t: 'سطح نقره‌ای', p: '۵۰۰ هزار تا ۳ میلیون تومان', feats: ['۳٪ بازگشت وجه', 'ارسال رایگان بالای ۵۰۰ هزار', 'دسترسی به فروش ویژه'], pop: true, c: 'from-gray-200 to-gray-50 text-gray-700' },
            { t: 'سطح طلایی', p: 'بالای ۳ میلیون تومان', feats: ['۵٪ بازگشت وجه', 'ارسال رایگان نامحدود', 'مشاور استایل اختصاصی'], pop: false, c: 'from-yellow-200 to-yellow-50 text-yellow-700' },
          ].map((tier) => (
            <div key={tier.t} className={`relative rounded-2xl border border-gray-100 bg-white p-5 ${tier.pop ? 'ring-2 ring-[#e06d69]/30' : ''}`}>
              {tier.pop && (
                <span className="absolute -top-3 right-5 rounded-full bg-[#e06d69] px-2.5 py-1 text-[9px] font-bold text-white">محبوب‌ترین</span>
              )}
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tier.c}`}>
                <Star className="h-5 w-5" />
              </div>
              <h4 className="text-sm font-extrabold text-gray-800">{tier.t}</h4>
              <p className="mt-1 text-[10px] text-gray-400">{tier.p}</p>
              <ul className="mt-4 space-y-2">
                {tier.feats.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[11px] text-gray-600">
                    <Check className="h-3 w-3 text-emerald-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ============ فروشگاه‌ها ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-800">پرو کن، لمس کن، با خیال راحت بخر.</h2>
          <p className="mt-2 text-xs text-gray-500">سه شعبه حضوری، همه روزه میزبان شما هستیم.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-1">
            {BR.map((b, i) => (
              <div
                key={b.name}
                className={`rounded-2xl border bg-white p-4 ${i === 0 ? 'border-[#e06d69]' : 'border-gray-100'}`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-[12px] font-extrabold text-gray-800">{b.name}</h4>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                      b.open ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {b.open ? 'باز' : 'تعطیل'}
                  </span>
                </div>
                <p className="mt-2 text-[10px] leading-5 text-gray-500">{b.address}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {b.hours}
                  </span>
                  <a href={`tel:${b.phone}`} dir="ltr" className="font-bold text-[#e06d69]">
                    {b.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={IMG.map} alt="نقشه شعبه" className="h-64 w-full object-cover md:h-72" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-white/95 px-4 py-3 backdrop-blur">
                <div>
                  <p className="text-[11px] font-bold text-gray-800">{BRANCHES[0].name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-gray-400">
                    <Pin className="h-3 w-3" /> حدود ۱۲ دقیقه از مرکز شهر
                  </p>
                </div>
                <Link href="/contact" className="rounded-lg bg-[#e06d69] px-3 py-2 text-[10px] font-bold text-white">
                  مسیریابی
                </Link>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-gray-800">۴.۸ از ۵</p>
                  <p className="text-[10px] text-gray-400">بر اساس ۸,۴۲۰ نظر ثبت‌شده</p>
                </div>
                <Stars value={5} className="h-3 w-3" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { t: 'کیفیت دوخت', v: 92 },
                  { t: 'ارسال سریع', v: 88 },
                  { t: 'سایزبندی دقیق', v: 85 },
                  { t: 'بسته‌بندی', v: 94 },
                ].map((q) => (
                  <div key={q.t}>
                    <div className="mb-1 flex items-center justify-between text-[10px] text-gray-500">
                      <span>{q.t}</span>
                      <span className="font-bold text-gray-700">{toFa(q.v)}٪</span>
                    </div>
                    <Progress value={q.v} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            { t: 'رنگ زیتونی خیلی خاصه و بافتش اصلاً پرز نمیده. برای قد ۱۶۵ سایز M کاملاً اندازه بود.', n: 'سمیه ک.', d: '۲ روز پیش' },
            { t: 'برای پسرم گرفتم، پارچه ضخیم و گرمه. ارسال هم یک روزه به گنبد رسید. ممنون از فروشگاه لیو.', n: 'محمد ر.', d: '۵ روز پیش' },
            { t: 'فرم شلوار عالیه و قدش برای کفش پاشنه‌دار هم مناسبه. پشتیبانی تو انتخاب سایز کمکم کرد.', n: 'نگار ص.', d: '۱ هفته پیش' },
          ].map((r) => (
            <div key={r.n} className="rounded-2xl border border-gray-100 bg-white p-4">
              <Stars value={5} className="mb-2 h-2.5 w-2.5" />
              <p className="text-[11px] leading-6 text-gray-600">{r.t}</p>
              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2 text-[10px] text-gray-400">
                <span className="font-bold text-gray-700">{r.n}</span>
                <span>{r.d}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ وبلاگ + سوالات ============ */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHead title="از" accent="مجله مد" href="/blog" linkLabel="همه مقالات" />
            <div className="grid gap-3 sm:grid-cols-2">
              {POSTS.slice(0, 4).map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white">
                  <img src={p.img} alt={p.title} className="h-32 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="p-3">
                    <p className="text-[9px] font-bold text-[#e06d69]">{p.category}</p>
                    <p className="mt-1 line-clamp-2 text-[11px] font-bold leading-5 text-gray-800">{p.title}</p>
                    <p className="mt-2 flex items-center justify-between text-[9px] text-gray-400">
                      <span>{p.date}</span>
                      <span>{toFa((p.views / 1000).toFixed(1))}k بازدید</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4">
              <h2 className="text-lg font-black text-gray-800">
                سوالی داری؟ <span className="text-[#e06d69]">جوابش اینجاست</span>
              </h2>
              <a href="tel:01791513204" className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#e06d69]">
                مرکز راهنمای ۰۱۷۹۱۵۱۳۲۰۴
              </a>
            </div>
            <Accordion items={FAQ.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  );
}
