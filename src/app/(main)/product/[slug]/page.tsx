import { notFound } from 'next/navigation';
import { PRODUCTS, bySlug } from '@/lib/catalog/preview';
import { ProductDetail } from '@/components/storefront/ProductDetail';

export function generateStaticParams() {
  return PRODUCTS.map(product => ({ slug: product.slug }));
}

export default async function ProductBySlug({ params }: { params: Promise<{ slug: string }> }) {
  const product = bySlug((await params).slug);
  if (!product) notFound();
  return <ProductDetail p={product} />;
}
