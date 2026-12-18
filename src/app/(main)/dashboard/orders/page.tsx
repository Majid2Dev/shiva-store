import { OrderItems } from '../OrderItems';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import { formatRetailToman } from '@/lib/format';

import { customerOrderHref, isOrder, orderReference, type OrderSummary } from '@/lib/customer-orders';

export default async function CustomerOrdersPage({ searchParams }: {
  searchParams: Promise<{ reference?: string | string[] }>;
}) {
  if (process.env.GITHUB_PAGES === '1') return <p className="mx-auto max-w-xl p-8">پیگیری سفارش در فروشگاه آنلاین در دسترس است.</p>;

  const token = (await cookies()).get('leeo_access')?.value;
  const { reference } = await searchParams;
  const entered = typeof reference === 'string' ? reference.trim().slice(0, 25) : '';
  const digits = /^LOS\/([0-9]{7,19})$/i.exec(entered)?.[1];
  const id = digits?.replace(/^0+/, '');
  const valid = id && BigInt(id) <= BigInt('9223372036854775807');
  const next = valid ? '/dashboard/orders/?reference=LOS/' + digits : '/dashboard/orders/';
  const login = '/authentication/?' + new URLSearchParams({ next });
  if (!token) redirect(login);
  let orders: OrderSummary[] = [];
  let message = '';
  if (entered && !valid) {
    message = 'کد سفارش را با قالب LOS/0000001 وارد کنید.';
  } else {
    try {
      const result = await callLeeoApi('/v1/checkout/orders' + (id ? '/' + id : ''), {
        headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
      });
      const entries = id ? [result] : result;
      if (!Array.isArray(entries) || !entries.every(isOrder)) throw new Error('Invalid order response');
      orders = entries;
      if (!orders.length) message = 'هنوز سفارشی در حساب شما ثبت نشده است.';
    } catch (error) {
      if (error instanceof LeeoApiError && (error.status === 401 || error.status === 403)) redirect(login);
      message = error instanceof LeeoApiError && error.status === 404 && id
        ? 'سفارشی با این کد در حساب شما پیدا نشد.'
        : 'دریافت سفارش‌ها ممکن نشد. دوباره تلاش کنید.';
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-4 px-4 pb-10">
      <h1 className="text-xl font-black">سفارش‌های من</h1>
      <form className="flex flex-wrap items-end gap-2">
        <label className="grid gap-1 text-sm">
          کد پیگیری سفارش
          <input name="reference" dir="ltr" type="search" defaultValue={entered} maxLength={25}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2" placeholder="LOS/0000001" />
        </label>
        <button className="rounded-lg bg-[#a33e3c] px-4 py-2 text-sm text-white">جست‌وجو</button>
        {entered && <Link href="/dashboard/orders" className="p-2 text-sm underline">همه سفارش‌ها</Link>}
      </form>
      {message && <p role="status" className="text-sm">{message}</p>}
      <ul className="space-y-3">
        {orders.map(order => (
          <li key={order.orderId} className="rounded-xl border border-gray-100 bg-white p-4 text-sm">
            <Link href={customerOrderHref(order)} className="font-bold underline">
              <bdi>{orderReference(order)}</bdi>
            </Link>
            <p className="mt-2">وضعیت سفارش: {order.status} · پرداخت: {order.paymentStatus}</p>
            {order.currency === 'IRR' && /^[0-9]+$/.test(order.totalAmount) && <p className="mt-1">{formatRetailToman(order.totalAmount)} تومان</p>}
            {id ? <OrderItems order={order} /> : <details className="mt-3">
              <summary className="cursor-pointer text-xs font-bold text-[#a33e3c]">جزئیات کالاها</summary>
              <OrderItems order={order} />
            </details>}
          </li>
        ))}
      </ul>
    </section>
  );
}
