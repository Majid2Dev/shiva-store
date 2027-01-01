import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CollectionLoading, CollectionsAt } from '@/components/storefront/DynamicProductCollection';
import { ShopBody } from '@/components/storefront/ShopBody';
import { ChevronLeft, Grid } from '@/components/Icons';
import { IMG } from '@/lib/data';
import { categoryHref } from '@/lib/categories';
import { getCategories, getCategoryPictures } from '@/lib/categories-server';


const images = [IMG.shirt, IMG.knit, IMG.mom, IMG.set];

export async function CategoryContent({ slug }: { slug?: string }) {
  const [categories, pictures] = await Promise.all([getCategories().catch(() => null), getCategoryPictures()]);
  const selected = typeof slug === 'string' ? categories?.find(category => category.slug === slug) : undefined;
  if (categories && slug !== undefined && !selected) notFound();

  const parent = categories?.find(category => category.id === selected?.parentId);
  const children = categories?.filter(category => category.parentId === (selected?.id ?? null));
  const title = selected?.name ?? 'دسته‌بندی‌ها';

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10">
      <nav aria-label="مسیر دسته‌بندی" className="mb-4 hidden flex-wrap items-center gap-1.5 text-[10px] text-gray-400 md:flex">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <Link href="/products" className="hover:text-[#e06d69]">فروشگاه</Link>
        <ChevronLeft className="h-3 w-3" />
        {selected && <>
          <Link href={categoryHref()} className="hover:text-[#e06d69]">دسته‌بندی‌ها</Link>
          <ChevronLeft className="h-3 w-3" />
          {parent && <>
            <Link href={categoryHref(parent.slug, categories ?? [])} className="hover:text-[#e06d69]">{parent.name}</Link>
            <ChevronLeft className="h-3 w-3" />
          </>}
        </>}
        <span aria-current="page" className="text-gray-600">{title}</span>
      </nav>

      {(() => {
        const banner = selected ? pictures.get(selected.slug) : undefined;
        const bannerSrc = banner?.desktop ?? banner?.mobile;
        if (!bannerSrc) {
          return (
            <div className="mb-4 md:mb-5">
              <h1 className="text-lg font-black text-gray-800 md:text-3xl">{title}</h1>
            </div>
          );
        }
        const darkTitle = /مردانه/.test(selected?.name ?? '');
        return (
          <div className="relative mb-4 overflow-hidden rounded-[28px] md:mb-5">
            <picture>
              {banner?.mobile && <source media="(max-width: 767px)" srcSet={banner.mobile} />}
              <img src={bannerSrc} alt={title} className="h-44 w-full object-cover object-top md:h-64" />
            </picture>
            <h1 className={`absolute inset-x-5 top-5 text-xl font-black md:inset-x-8 md:top-8 md:text-3xl ${darkTitle ? 'text-white' : 'text-[#4a2c1a]'}`}>{title}</h1>
          </div>
        );
      })()}

      {selected && <Suspense fallback={<CollectionLoading />}><CollectionsAt placement="CategoryPage" targetId={selected.id} /></Suspense>}
      {children?.length ? (
        <div className="mb-5 grid gap-2.5 md:grid-cols-4 md:gap-3">
          {children.map((category, index) => (
            <Link key={category.id} href={categoryHref(category.slug, categories ?? [])}
              className="group relative flex min-h-16 items-center gap-3 overflow-hidden rounded-2xl border border-gray-200 bg-white px-3 py-2 hover:border-[#d98783] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a33e3c] md:block md:border-0 md:p-0">
              <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#fbefef] text-[#a33e3c] md:hidden">
                {pictures.get(category.slug)?.mobile || pictures.get(category.slug)?.desktop
                  ? <img src={pictures.get(category.slug)?.mobile ?? pictures.get(category.slug)?.desktop} alt="" loading="lazy" className="size-full object-cover" />
                  : <Grid aria-hidden="true" className="size-5" />}
              </span>
              <img src={images[index % images.length]} alt="" loading="lazy" className="hidden h-24 w-full object-cover transition-transform duration-700 group-hover:scale-110 md:block" />
              <div className="absolute inset-0 hidden bg-gradient-to-t from-black/70 to-transparent md:block" />
              <span className="min-w-0 flex-1 text-sm font-bold text-gray-800 md:absolute md:inset-x-3 md:bottom-2.5 md:text-[11px] md:text-white">{category.name}</span>
              <ChevronLeft aria-hidden="true" className="size-4 shrink-0 text-[#a33e3c] md:hidden" />
            </Link>
          ))}
        </div>
      ) : !selected && (
        <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
          <p role={categories ? undefined : 'alert'} className="text-sm font-bold text-gray-700">
            {!categories ? 'دریافت دسته‌بندی‌ها ممکن نشد.' : 'هنوز دسته‌بندی‌ای منتشر نشده است.'}
          </p>
          <Link href={categories ? '/products' : categoryHref(typeof slug === 'string' ? slug : undefined)} className="mt-3 inline-block text-[11px] font-bold text-[#e06d69]">
            {categories ? 'مشاهده همه محصولات' : 'تلاش دوباره'}
          </Link>
        </div>
      )}
      {selected && <ShopBody key={selected.id} categories={categories ?? []} initialCategory={selected.id} embedded />}
    </div>
  );
}
