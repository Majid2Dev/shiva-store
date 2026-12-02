import type { Metadata } from 'next';
import { FEATURE } from '@/lib/data';
import { ProductDetail } from '@/components/ProductDetail';

export const metadata: Metadata = {
  title: 'مانتو پاییزه کرم شیوا استور | شیوا استور',
};

export default function ProductPage() {
  return <ProductDetail p={FEATURE} />;
}
