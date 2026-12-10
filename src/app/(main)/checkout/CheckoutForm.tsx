import Link from 'next/link';
import { LiveCheckout, type Basket } from '@/components/storefront/LiveCheckout';
import { ProductCard } from '@/components/storefront/cards';
import type { Collection } from '@/lib/catalog/collections';

export function CheckoutForm({ initialBasket, recommendations }: { initialBasket: Basket; recommendations: Collection[] }) {
  const productIds = new Set(initialBasket.items.map(item => String(item.productId)));
  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 pb-16">
      <h1 className="text-xl font-black">نهایی‌کردن خرید</h1>
      <LiveCheckout initialBasket={initialBasket} />
      <Link href="/products" className="inline-block text-sm font-bold text-[#a33e3c]">بازگشت به محصولات</Link>
      {recommendations.map(collection => {
        const products = collection.products.filter(product => product.live?.available && !productIds.has(String(product.id)));
        if (!products.length) return null;
        return (
          <section key={collection.slug} className="mb-6" aria-labelledby={'checkout-' + collection.slug}>
            <h2 id={'checkout-' + collection.slug} className="mb-3 text-lg font-bold">{collection.title}</h2>
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
              {products.map(product => <div key={product.id} className="w-40 shrink-0 sm:w-48"><ProductCard p={product} /></div>)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
