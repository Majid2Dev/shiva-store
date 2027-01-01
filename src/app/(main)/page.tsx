import { createHash } from 'node:crypto';
import Link from 'next/link';
import { connection } from 'next/server';
import { getHomeBanners, type HomeBanner } from '@/lib/home-banners';
import { categoryHref } from '@/lib/categories';
import { getCategories } from '@/lib/categories-server';
import { listProducts } from '@/lib/catalog/live';
import { listHomeProductRows } from '@/lib/catalog/home-products';
import { listCollections } from '@/lib/catalog/collections';
import { HeroSlider, ScrollRow } from '@/components/storefront/HeroSlider';
import { ProductCard } from '@/components/storefront/cards';
import { Accordion, Countdown, SectionHead } from '@/components/ui';
import { Suspense } from 'react';
import { CollectionLoading, DynamicProductCollection } from '@/components/storefront/DynamicProductCollection';
import { PRODUCTS } from '@/lib/catalog/preview';
import { FAQ, IMG } from '@/lib/data';
import { faNum, toFa } from '@/lib/format';
import { CONTACT } from '@/lib/brand';
import {
  Bag,
  Bolt,
  CheckCircle,
  ChevronLeft,
  Instagram,
  Phone,
  Star,
} from '@/components/Icons';

function CampaignBanner({ banner, alt, className, imageClassName }: {
  banner: HomeBanner;
  alt: string;
  className: string;
  imageClassName: string;
}) {
  const image = (
    <picture>
      {banner.mobile && <source media="(max-width: 767px)" srcSet={banner.mobile} />}
      <img src={banner.desktop} alt={banner.title ?? alt} loading="lazy" decoding="async" className={imageClassName} />
    </picture>
  );
  return banner.href
    ? <Link href={banner.href} className={className}>{image}</Link>
    : <div className={className}>{image}</div>;
}

function CampaignRow({ banners, label }: { banners: HomeBanner[]; label: string }) {
  if (!banners.length) return null;
  return (
    <div aria-label={label} className={banners.length === 2 ? 'grid grid-cols-2 gap-4' : 'grid'}>
      {banners.map((banner, index) => (
        <CampaignBanner key={index} banner={banner} alt={label} className="block overflow-hidden rounded-xl"
          imageClassName="h-20 w-full object-cover md:h-28" />
      ))}
    </div>
  );
}

async function HomeCategoryRows({ banners }: { banners: HomeBanner[] }) {
  const categories = await getCategories().catch(() => null);
  const mainCategories = categories?.filter(category => category.parentId === null) ?? [];
  const rows = [];
  for (let i = 0; i < mainCategories.length; i += 4) {
    rows.push(...await Promise.all(mainCategories.slice(i, i + 4).map(async category => {
      const query = new URLSearchParams({ categoryId: category.id, descendants: 'true', pageSize: '20' });
      const result = await listProducts(query).catch(() => null);
      return { category, products: result?.products ?? [] };
    })));
  }

  const visibleRows = rows.filter(row => row.products.length);
  return <>
    {!categories && <p role="status" className="mx-auto max-w-7xl px-4 py-4 text-sm">دریافت دسته‌بندی‌ها ممکن نشد.</p>}
    {visibleRows.map(({ category, products }, index) => (
    <section key={category.id} className="mx-auto max-w-7xl space-y-3 px-4 py-4" aria-labelledby={'home-category-' + category.id}>
      <div className="flex items-center justify-between gap-3">
        <h2 id={'home-category-' + category.id} className="text-lg font-black md:text-2xl">{category.name}</h2>
        <Link href={categoryHref(category.slug, categories ?? [])} className="flex items-center gap-1 text-xs font-bold text-[#a33e3c]">
          مشاهده همه <ChevronLeft className="h-4 w-4" />
        </Link>
      </div>
      <ScrollRow key={createHash('sha256').update(JSON.stringify(products)).digest('base64url')}>
        {products.map(product => <div key={product.id} className="w-[46%] shrink-0 sm:w-[29%] lg:w-[20.3%]">
          <ProductCard p={product} />
        </div>)}
      </ScrollRow>
      {banners[index] && <CampaignRow banners={[banners[index]]} label={'بنر ' + category.name} />}
    </section>
    ))}
    {banners.length > visibleRows.length && <div className="mx-auto max-w-7xl space-y-3 px-4 py-3">
      {banners.slice(visibleRows.length).map((banner, index) => <CampaignRow key={index} banners={[banner]} label="بنر فروشگاه" />)}
    </div>}
  </>;
}

async function HomeCollections() {
  const [placements, productRows] = await Promise.all([
    Promise.all((['HomeTop', 'HomeMiddle', 'HomeBottom'] as const).map(placement => listCollections(placement).catch(() => []))),
    listHomeProductRows(),
  ]);
  const collections = placements.flat();
  const defaults = productRows.filter(row =>
    row.products.length && !collections.some(collection => collection.slug === row.slug));
  return <>
    {placements[0].map(collection => <DynamicProductCollection key={collection.slug} collection={collection} />)}
    {defaults.map(row => (
      <section key={row.slug} className="mx-auto max-w-7xl space-y-3 px-4 py-4" aria-labelledby={'home-' + row.slug}>
        <h2 id={'home-' + row.slug} className="text-lg font-black md:text-2xl">{row.title}</h2>
        <ScrollRow key={createHash('sha256').update(JSON.stringify(row.products)).digest('base64url')}>
          {row.products.map(product => <div key={product.id} className="w-[46%] shrink-0 sm:w-[29%] lg:w-[20.3%]">
            <ProductCard p={product} />
          </div>)}
        </ScrollRow>
      </section>
    ))}
    {[...placements[1], ...placements[2]].map(collection => <DynamicProductCollection key={collection.slug} collection={collection} />)}
  </>;
}

export const metadata = { title: { absolute: 'فروشگاه لیو | Leeo' }, alternates: { canonical: '/' } };

export default async function HomeClassic() {
  if (process.env.GITHUB_PAGES !== '1') await connection();
  const { slides, secondRow, thirdRow, belowNewest } = await getHomeBanners();
  const preview = process.env.GITHUB_PAGES === '1';
  const products = preview ? PRODUCTS : [];
  const fresh = products.slice(0, 7);
  const collection = products.slice(7, 12);

  return (
    <>
      <section className="w-full pb-2">
        <HeroSlider compact className="!rounded-none" images={slides.length ? slides : [IMG.slide1, IMG.slide2, IMG.slide3, IMG.slide4]} />
      </section>

      {!preview && <Suspense fallback={<CollectionLoading />}>
        <HomeCategoryRows banners={[...secondRow, ...thirdRow]} />
      </Suspense>}

      {!preview && <Suspense fallback={<CollectionLoading />}><HomeCollections /></Suspense>}
      {preview && <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 rounded-[2rem] bg-gradient-to-b from-[#fdf1f1] to-[#fae6e5] px-5 py-8 md:px-10 md:py-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-bold text-[#e06d69] shadow-sm backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e06d69] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e06d69]" />
                </span>
                به‌روزرسانی روزانه
              </span>
              <h2 className="text-2xl font-black leading-tight text-gray-800 md:text-3xl">
                تازه‌ترین‌های{' '}
                <span className="relative inline-block text-[#e06d69]">
                  فروشگاه لیو
                  <svg className="absolute -bottom-1 right-0 h-2 w-full text-[#e06d69]/30" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <path d="M0,4 Q25,0 50,4 T100,4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
              <p className="mt-3 text-xs text-gray-500 md:text-sm">جدیدترین محصولات با کیفیت بالا و قیمت مناسب</p>
            </div>
            <Link
              href="/products"
              className="group flex items-center gap-2 self-start rounded-full bg-white py-2.5 pl-3 pr-4 text-sm font-bold text-[#e06d69] shadow-md shadow-[#e06d69]/10 transition-all hover:-translate-y-0.5 hover:shadow-lg md:self-auto"
            >
              مشاهده همه
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e06d69] text-white transition-transform duration-300 group-hover:rotate-180">
                <ChevronLeft className="h-3 w-3" />
              </span>
            </Link>
          </div>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:gap-[26px]">

          {fresh.map((p) => (
            <div key={p.id} className="w-[46%] shrink-0 sm:w-[29%] lg:w-[20.3%]">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </section>}

      {belowNewest.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-6">
          <CampaignRow banners={belowNewest.slice(0, 1)} label="بنر زیر جدیدترین محصولات" />
        </section>
      )}

     

      {preview && <>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <SectionHead title="تازه ترین های" accent="فروشگاه لیو" href="/products" />

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:gap-[26px]">
          {products.slice(1, 8).map((p) => (
            <div key={p.id} className="w-[46%] shrink-0 sm:w-[29%] lg:w-[20.3%]">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ============ کالکشن جدید پاییز (تیره) ============ */}
      <section className="bg-[#1d2d4f] py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white">
                <Star className="h-2.5 w-2.5 text-amber-300" />
                کالکشن جدید پاییز
              </span>
              <h2 className="text-2xl font-black leading-tight text-white md:text-3xl">
                تازه‌ترین‌های <span className="text-[#f3b07c]">فروشگاه لیو</span>
              </h2>
              <p className="mt-2 text-xs text-white/60 md:text-sm">منتخبی از جدیدترین محصولات که همین الان موجود شدند.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2">
                <span className="text-[10px] text-white/60">پایان تخفیف:</span>
                <Countdown dark hours={23} minutes={45} seconds={30} />
              </div>
              <Link href="/products" className="flex items-center gap-1 text-xs font-bold text-[#f3b07c]">
                مشاهده همه <ChevronLeft className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {collection.map((p) => (
              <div key={p.id} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative">
                  <img src={p.img} alt={p.name} className="aspect-[3/4] w-full object-cover" />
                  {p.badge === 'new' && (
                    <span className="absolute right-2 top-2 rounded-full bg-[#e06d69] px-2 py-0.5 text-[9px] font-bold text-white">جدید</span>
                  )}
                  {p.badge === 'best' && (
                    <span className="absolute right-2 top-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold text-white">پرفروش</span>
                  )}
                </div>
                <div className="p-3">
                  <p className="line-clamp-1 text-[12px] font-bold text-gray-800">{p.name}</p>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-gray-400">
                    <span>کد {p.code}</span>
                    <span className="flex items-center gap-1">
                      ({toFa(p.reviews)}) <Star className="h-2.5 w-2.5 text-amber-400" />
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] font-extrabold text-[#e06d69]">{faNum(p.price)} تومان</p>
                  <p className="mt-0.5 text-[10px] text-gray-400">+{toFa(p.colors.length)} رنگ</p>
                  <button className="mt-2 w-full rounded-lg bg-[#e06d69] py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#d45853]">
                    افزودن به سبد خرید
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      </>}
      {/* ============ روند خرید ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <Bolt className="h-3 w-3" /> روند خرید و دریافت محصول
          </span>
          <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
            از سبد خرید تا درب خونه، فقط <span className="text-[#e06d69]">۴ قدم!</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: '۱',
              t: 'انتخاب محصول و سبد خرید',
              d: 'محصولت رو انتخاب کن، سایز و رنگ دلخواهت رو بزن و به سبد خرید اضافه کن.',
            },
            {
              n: '۲',
              t: 'ورود و ثبت نشانی',
              d: 'با شماره موبایل وارد حساب کاربری شو و اطلاعات گیرنده و نشانی تحویل رو روی نقشه ثبت کن.',
            },
            {
              n: '۳',
              t: 'روش ارسال و ثبت سفارش',
              d: 'روش ارسال رو انتخاب کن و سفارش رو ثبت کن؛ درگاه پرداخت فعلاً فعال نیست و مبلغی ازت دریافت نمی‌شه.',
            },
            {
              n: '۴',
              t: 'پیگیری سفارش',
              d: 'وضعیت سفارشت رو در حساب کاربری، بخش سفارش‌ها، پیگیری کن.',
            },
          ].map((s) => (
            <div key={s.n} className="relative rounded-2xl border border-gray-100 bg-white p-6 text-center">
              <span className="absolute -top-4 right-1/2 flex h-8 w-8 translate-x-1/2 items-center justify-center rounded-full bg-[#e06d69] text-xs font-black text-white shadow-lg shadow-[#e06d69]/30">
                {s.n}
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-gray-800">{s.t}</h3>
              <p className="mt-2 text-[11px] leading-6 text-gray-500">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/dashboard/orders" className="rounded-xl border border-[#e06d69] px-5 py-3 text-xs font-bold text-[#e06d69] transition-colors hover:bg-[#e06d69]/5">
            پیگیری سفارش
          </Link>
          <Link href="/products" className="flex items-center gap-2 rounded-xl bg-[#e06d69] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853]">
            <Bag className="h-4 w-4" />
            شروع خرید از فروشگاه لیو
          </Link>
        </div>
      </section>

      {/* ============ سوالات پرتکرار ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
              <CheckCircle className="h-3 w-3" /> کنجکاوی‌هاتون رو بخونید!
            </span>
            <h2 className="text-2xl font-black leading-tight text-gray-800 md:text-3xl">
              سوال‌هات رو <span className="text-[#e06d69]">قورت نده!</span>
            </h2>
            <p className="mt-3 text-xs leading-6 text-gray-500">
              هر چی دوست داری بپرس؛ جواب پرتکرارترین سوال‌ها رو همین جا برات آماده کردیم که معطل نمونی.
            </p>

            <div className="mt-6 rounded-2xl border border-[#e06d69]/20 bg-white p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e06d69]/10">
                <Phone className="h-5 w-5 text-[#e06d69]" />
              </div>
              <h4 className="text-sm font-extrabold text-gray-800">پشتیبانی آنلاین</h4>
              <p className="mt-1 text-[11px] leading-6 text-gray-500">{CONTACT.hours} آماده پاسخگویی هستیم.</p>
              <a href={CONTACT.phoneHref} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#e06d69] py-2.5 text-xs font-bold text-white">
                چت با پشتیبانی
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Accordion items={FAQ} numbered />
            <Link href="/faq" className="mt-3 inline-block text-sm font-bold text-[#a33e3c]">مشاهدهٔ سوالات متداول</Link>
          </div>
        </div>
      </section>

      {/* ============ چرا Leeo ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
            چرا <span className="text-[#e06d69]">Leeo؟</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: 'کالکشن زنانه و مردانه', d: 'کالکشن‌های جدید Leeo به‌زودی عرضه می‌شوند.' },
            { t: 'خرید آنلاین', d: 'فعلاً فقط آنلاین هستیم؛ به‌زودی لوکیشن دفتر را اعلام می‌کنیم.' },
            { t: 'پشتیبانی', d: CONTACT.hours },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-gray-100 bg-white p-5 text-center">
              <p className="text-sm font-extrabold text-gray-800">{c.t}</p>
              <p className="mt-2 text-[11px] leading-6 text-gray-500">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ اینستاگرام ============ */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
              <Instagram className="h-3 w-3" /> اینستاگرام فروشگاه لیو
            </span>
            <h2 className="text-2xl font-black text-gray-800 md:text-3xl">
              استایل‌هامون رو{' '}
              <span className="bg-gradient-to-l from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent">از نزدیک</span> ببین!
            </h2>
            <p className="mt-2 text-xs text-gray-500">برای اطلاع از کالکشن‌های جدید، Leeo را در اینستاگرام دنبال کنید.</p>
          </div>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-l from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#ee2a7b]/20 md:self-auto"
          >
            <Instagram className="h-4 w-4" />
            دنبال کردن {CONTACT.instagramId}
          </a>
        </div>

      </section>
    </>
  );
}
