import Link from 'next/link';
import { LiveCheckout, type Basket } from '@/components/storefront/LiveCheckout';
import { PurchaseSuggestions } from '@/components/cart/PurchaseSuggestions';
import type { Collection } from '@/lib/catalog/collections';

export function CheckoutForm({ initialBasket, recommendations }: { initialBasket: Basket; recommendations: Collection[] }) {
  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 pb-16">
      <h1 className="text-xl font-black">نهایی‌کردن خرید</h1>
      <PurchaseSuggestions collections={recommendations} />
      <LiveCheckout initialBasket={initialBasket} />
      <Link href="/products" className="inline-block text-sm font-bold text-[#a33e3c]">بازگشت به محصولات</Link>

    </div>
  );
}
