import { notFound } from 'next/navigation';
import { PRODUCTS, bySlug } from '@/lib/data';
import { ProductDetail } from '@/components/ProductDetail';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductBySlug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = bySlug(slug);
  if (!product) notFound();
  return <ProductDetail p={product} />;
}
