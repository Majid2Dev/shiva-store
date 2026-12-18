import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import { purchaseSuggestions } from '@/lib/catalog/collections';
import { publicUrl } from '@/lib/seo';
import type { Basket } from '@/components/storefront/LiveCheckout';
import { CheckoutForm } from './CheckoutForm';

export const metadata = { title: 'نهایی‌کردن خرید', robots: { index: false, follow: true } };

export default async function CheckoutPage() {
  if (process.env.GITHUB_PAGES === '1') return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center">
      <a href={publicUrl('/checkout/')} className="font-bold text-[#a33e3c] underline">ادامهٔ خرید در فروشگاه آنلاین</a>
    </div>
  );

  const login = '/authentication/?next=%2Fcheckout%2F';
  const token = (await cookies()).get('leeo_access')?.value;
  if (!token) redirect(login);

  let basket: Basket;
  try {
    basket = await callLeeoApi('/v1/checkout/basket', {
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
    }) as Basket;
    if (!Array.isArray(basket?.items)) throw new Error('Invalid basket');
  } catch (error) {
    if (error instanceof LeeoApiError && [401, 403].includes(error.status)) redirect(login);
    return <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center">
      <p role="alert">بررسی نشست و دریافت سبد خرید ممکن نشد.</p>
      <Link href="/checkout/" className="mt-3 inline-block font-bold text-[#a33e3c] underline">تلاش دوباره</Link>
    </div>;
  }

  const recommendations = await purchaseSuggestions('Checkout').catch(() => []);
  return <CheckoutForm initialBasket={basket} recommendations={recommendations} />;
}
