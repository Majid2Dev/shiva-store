import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { FEATURE } from '@/lib/catalog/preview';
import { ProductDetail } from '@/components/storefront/ProductDetail';

export const metadata: Metadata = {
  title: 'مانتو پاییزه کرم فروشگاه لیو | فروشگاه لیو',
};

export default function ProductPage() {
  if (process.env.GITHUB_PAGES !== '1') redirect('/products/');
  return <ProductDetail p={FEATURE} />;
}
