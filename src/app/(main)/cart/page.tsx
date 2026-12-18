import { purchaseSuggestions } from '@/lib/catalog/collections';
import { CartView } from '@/components/cart/CartView';
import { PreviewCart } from './PreviewCart';

export default async function CartPage() {
  if (process.env.GITHUB_PAGES === '1') return <PreviewCart />;
  const recommendations = await purchaseSuggestions('Cart').catch(() => []);
  return <CartView recommendations={recommendations} />;
}
