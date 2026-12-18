import { getCategories } from '@/lib/categories-server';
import { ShopBody } from '@/components/storefront/ShopBody';

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  const search = process.env.GITHUB_PAGES !== '1' && (await searchParams).search;
  return { title: 'فروشگاه', alternates: { canonical: '/products/' }, ...(search && { robots: { index: false, follow: true } }) };
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ onSale?: string; categoryId?: string; search?: string }> }) {
  const preview = process.env.GITHUB_PAGES === '1';
  const query = preview ? {} : await searchParams;
  const search = typeof query.search === 'string' ? query.search.trim().slice(0, 100) : '';
  const initialCategory = typeof query.categoryId === 'string' && /^[1-9][0-9]*$/.test(query.categoryId) ? query.categoryId : '';
  const categories = preview ? [] : await getCategories().catch(() => []);
  return (
    <>
      <ShopBody key={JSON.stringify([initialCategory, search, query.onSale])} saleOnly={query.onSale === 'true'} categories={categories} initialCategory={initialCategory} initialSearch={search} />
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-[2rem] bg-white p-6 text-center md:p-8">
          <h2 className="text-lg font-black text-gray-800">همه کالکشن‌های فروشگاه لیو</h2>
          <p className="mx-auto mt-2 max-w-lg text-[12px] leading-6 text-gray-500">
            از بافت‌های پاییزی تا ست‌های رسمی؛ هر چیزی که برای یک کمد کامل لازم داری، در دسته‌بندی‌های زیر جمع شده است.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {['زنانه', 'مردانه', 'بچگانه', 'کفش و صندل', 'خانه و آشپزخانه', 'بهداشتی', 'تخفیفات'].map((t) => (
              <span key={t} className="rounded-full bg-[#f1f1f4] px-4 py-2 text-[11px] font-bold text-gray-600">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
