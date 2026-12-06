import { notFound, permanentRedirect } from 'next/navigation';
import { readProduct, readProductBySlug } from '@/lib/catalog/live';
import { ProductDetail } from '@/components/storefront/ProductDetail';

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ variantId?: string | string[] }> }) {
  const { slug } = await params;
  let detail = await readProductBySlug(slug).catch(() => undefined);
  if (!detail && /^[1-9][0-9]*$/.test(slug)) detail = await readProduct(slug).catch(() => undefined);
  if (detail === null) notFound();
  if (!detail) return <p role="alert" className="mx-auto max-w-7xl p-8">دریافت جزئیات محصول ممکن نشد.</p>;
  const { variantId } = await searchParams;
  if (detail.product.slug !== slug) permanentRedirect('/product/' + encodeURIComponent(detail.product.slug) + '/' + (typeof variantId === 'string' ? '?' + new URLSearchParams({ variantId }) : ''));
  const initialVariantId = typeof variantId === 'string' ? variantId : undefined;
  return <ProductDetail key={slug + ':' + (initialVariantId ?? '')} p={detail.product} catalog={detail} initialVariantId={initialVariantId} />;
}
