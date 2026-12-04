import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DynamicProductCollection } from '@/components/storefront/DynamicProductCollection';
import { getCollection } from '@/lib/catalog/collections';
import { toFa } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function CollectionPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { slug } = await params;
  const query = (await searchParams).page;
  const page = typeof query === 'string' && /^[1-9]\d{0,3}$/.test(query) ? Number(query) : 1;
  const collection = await getCollection(slug, page).catch(() => undefined);
  if (collection === null || collection && page > Math.max(1, collection.totalPages)) notFound();
  if (!collection) return <p role="alert" className="mx-auto max-w-7xl p-8">دریافت کالکشن ممکن نشد.</p>;
  const href = '/collections/' + slug + '/?page=';
  return <>
    <DynamicProductCollection collection={collection} full />
    {collection.totalPages > 1 && <nav aria-label="صفحه‌بندی کالکشن" className="mb-8 flex justify-center gap-5 text-sm">
      {page > 1 && <Link href={href + (page - 1)}>صفحهٔ قبل</Link>}
      <span>{toFa(page)} از {toFa(collection.totalPages)}</span>
      {page < collection.totalPages && <Link href={href + (page + 1)}>صفحهٔ بعد</Link>}
    </nav>}
  </>;
}
