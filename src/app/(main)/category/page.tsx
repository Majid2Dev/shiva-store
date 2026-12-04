import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CollectionLoading, CollectionsAt } from '@/components/storefront/DynamicProductCollection';
import { ChevronLeft } from '@/components/Icons';
import { IMG } from '@/lib/data';
import { categoryHref } from '@/lib/categories';
import { getCategories } from '@/lib/categories-server';
import Preview from './Preview';

const images = [IMG.shirt, IMG.knit, IMG.mom, IMG.set];

export default async function CategoryPage({ searchParams }: {
  searchParams: Promise<{ slug?: string | string[] }>;
}) {
  if (process.env.GITHUB_PAGES === '1') return <Preview />;

  const { slug } = await searchParams;
  const categories = await getCategories().catch(() => null);
  const selected = typeof slug === 'string' ? categories?.find(category => category.slug === slug) : undefined;
  if (categories && slug !== undefined && !selected) notFound();

  const parent = categories?.find(category => category.id === selected?.parentId);
  const children = categories?.filter(category => category.parentId === (selected?.id ?? null));
  const title = selected?.name ?? 'دسته‌بندی‌ها';

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10">
      <nav aria-label="مسیر دسته‌بندی" className="mb-4 flex flex-wrap items-center gap-1.5 text-[10px] text-gray-400">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <Link href="/products" className="hover:text-[#e06d69]">فروشگاه</Link>
        <ChevronLeft className="h-3 w-3" />
        {selected && <>
          <Link href={categoryHref()} className="hover:text-[#e06d69]">دسته‌بندی‌ها</Link>
          <ChevronLeft className="h-3 w-3" />
          {parent && <>
            <Link href={categoryHref(parent.slug)} className="hover:text-[#e06d69]">{parent.name}</Link>
            <ChevronLeft className="h-3 w-3" />
          </>}
        </>}
        <span aria-current="page" className="text-gray-600">{title}</span>
      </nav>

      <div className="mb-5 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#fdf1f1] to-[#fae6e5] p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-black text-gray-800 md:text-3xl">{title}</h1>
          <div className="relative hidden h-32 w-40 shrink-0 md:block">
            <img src={IMG.set} alt="" className="absolute left-8 top-0 h-28 w-24 rounded-2xl object-cover shadow-lg" />
            <img src={IMG.shirt} alt="" className="absolute right-0 top-4 h-24 w-20 rounded-2xl object-cover shadow-lg" />
          </div>
        </div>
      </div>

      {selected && <Suspense fallback={<CollectionLoading />}><CollectionsAt placement="CategoryPage" targetId={selected.id} /></Suspense>}
      {children?.length ? (
        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {children.map((category, index) => (
            <Link key={category.id} href={categoryHref(category.slug)} className="group relative overflow-hidden rounded-2xl">
              <img src={images[index % images.length]} alt="" className="h-24 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute inset-x-3 bottom-2.5 text-[11px] font-bold text-white">{category.name}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
          <p role={categories ? undefined : 'alert'} className="text-sm font-bold text-gray-700">
            {!categories ? 'دریافت دسته‌بندی‌ها ممکن نشد.' : selected ? 'این دسته زیردسته‌ای ندارد.' : 'هنوز دسته‌بندی‌ای منتشر نشده است.'}
          </p>
          <Link href={selected ? '/products/?categoryId=' + selected.id : categories ? '/products' : categoryHref(typeof slug === 'string' ? slug : undefined)} className="mt-3 inline-block text-[11px] font-bold text-[#e06d69]">
            {selected ? 'مشاهده محصولات این دسته' : categories ? 'مشاهده همه محصولات' : 'تلاش دوباره'}
          </Link>
        </div>
      )}
    </div>
  );
}
