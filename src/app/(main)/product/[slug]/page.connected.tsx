import type {} from 'react/canary';
import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { readProduct, readProductBySlug } from '@/lib/catalog/live';
import { productHref } from '@/lib/product-href';
import { categoryHref } from '@/lib/categories';
import { getCategories } from '@/lib/categories-server';
import { publicUrl } from '@/lib/seo';
import { ProductDetail } from '@/components/storefront/ProductDetail';

export const dynamic = 'force-dynamic';

const loadProduct = cache(async (slug: string, name?: string) => {
  if (name !== undefined) return readProduct(slug).catch(() => undefined);
  const numeric = /^[1-9][0-9]*$/.test(slug);
  const detail = await readProductBySlug(slug).catch(() => undefined);
  return !detail && numeric ? readProduct(slug).catch(() => undefined) : detail;
});

type ProductParams = Promise<{ slug: string; name?: string }>;

export async function generateMetadata({ params }: { params: ProductParams }) {
  const { slug, name } = await params;
  const detail = await loadProduct(slug, name);
  if (!detail) return { title: 'محصول', robots: { index: false, follow: true } };
  const { product } = detail;
  const description = product.desc.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155)
    || [product.name, product.cat].filter(Boolean).join('، ');
  const canonical = productHref(product);
  return { title: product.name, description, alternates: { canonical },
    openGraph: { title: product.name, description, url: canonical, images: [product.img] } };
}

export default async function ProductPage({ params, searchParams }: { params: ProductParams; searchParams: Promise<{ variantId?: string | string[] }> }) {
  const { slug, name } = await params;
  const [detail, categories] = await Promise.all([loadProduct(slug, name), getCategories().catch(() => [])]);
  if (detail === null) notFound();
  if (!detail) return <p role="alert" className="mx-auto max-w-7xl p-8">دریافت جزئیات محصول ممکن نشد.</p>;
  const { variantId } = await searchParams;
  const initialVariantId = typeof variantId === 'string' ? variantId : undefined;
  const { product } = detail;
  const href = productHref(product);
  if (String(product.id) !== slug || product.slug !== name) permanentRedirect(productHref(product, initialVariantId));
  const selected = detail.variants.find(item => item.id === initialVariantId)
    ?? (detail.variants.length === 1 ? detail.variants[0] : undefined);
  const live = selected?.product.live;
  const url = publicUrl(href);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    url,
    image: (product.gallery ?? [product.img]).map(publicUrl),
    ...(product.brand && { brand: { '@type': 'Brand', name: product.brand } }),
    ...(selected?.product.code && { sku: selected.product.code }),
    ...(live?.priceIrr !== undefined && { offers: {
      '@type': 'Offer',
      url: initialVariantId ? url + '?' + new URLSearchParams({ variantId: initialVariantId }) : url,
      price: live.priceIrr,
      priceCurrency: 'IRR',
      availability: 'https://schema.org/' + (live.available ? 'InStock' : 'OutOfStock'),
    } }),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <ProductDetail key={slug + ':' + (initialVariantId ?? '')} p={product} catalog={{ ...detail, categoryPath: categoryHref(detail.categorySlug, categories) }} initialVariantId={initialVariantId} />
  </>;
}
