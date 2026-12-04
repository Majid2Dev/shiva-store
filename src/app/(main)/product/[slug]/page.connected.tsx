import { notFound } from 'next/navigation';
import { readProduct } from '@/lib/catalog/live';
import { ProductDetail } from '@/components/storefront/ProductDetail';

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = await readProduct(slug).catch(() => undefined);
  if (detail === null) notFound();
  if (!detail) return <p role="alert" className="mx-auto max-w-7xl p-8">دریافت جزئیات محصول ممکن نشد.</p>;
  return <ProductDetail p={detail.product} catalog={detail} />;
}
