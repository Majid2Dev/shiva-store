import { listCollections } from '@/lib/catalog/collections';
import { LiveCheckout } from '@/components/storefront/LiveCheckout';
import { PreviewCart } from './PreviewCart';

export default async function CartPage() {
  if (process.env.GITHUB_PAGES === '1') return <PreviewCart />;
  const recommendations = await listCollections('Cart').catch(() => []);
  return <div className="mx-auto max-w-7xl px-4 pb-10">
    <h1 className="mb-4 text-xl font-black">سبد خرید</h1>
    <LiveCheckout recommendations={recommendations} />
  </div>;
}
