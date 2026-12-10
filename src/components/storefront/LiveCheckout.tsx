'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ProductCard } from '@/components/storefront/cards';
import type { Collection } from '@/lib/catalog/collections';
import { commerce } from '@/lib/commerce-client';
import { formatRetailToman } from '@/lib/format';

type Line = { productId: string | number; variantId: string | number; productName?: string; quantity: number; issue?: string; lineAmount?: string };
type Basket = { items: Line[]; totalAmount?: string; quoteToken?: string; issue?: string };
type Address = { id: string | number; fullAddress: string; fullName: string };
type Receipt = { orderId: string; orderReference?: string; paymentState: string };
const price = (amount?: string) => amount && /^[0-9]+$/.test(amount) ? formatRetailToman(amount) + ' تومان' : '—';

export function AddressForm({ onSaved }: { onSaved: () => void }) {
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  return <form className="grid gap-2" onSubmit={async event => {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setMessage('');
    try {
      const result = await commerce<{ isSuccess: boolean }>('', { action: 'address', ...Object.fromEntries(new FormData(form)) });
      if (!result.isSuccess) throw new Error('address');
      form.reset();
      setMessage('نشانی ثبت شد.');
      onSaved();
    } catch { setMessage('ثبت نشانی ممکن نشد. مشخصات را بررسی کنید.'); }
    finally { setPending(false); }
  }}>
    {([['fullName', 'نام گیرنده'], ['phoneNumber', 'موبایل'], ['zipCode', 'کد پستی'],
      ['provice', 'استان'], ['city', 'شهر'], ['fullAddress', 'نشانی کامل']] as const).map(([name, label]) => (
      <label key={name} className="grid gap-1">{label}<input required name={name} maxLength={name === 'fullAddress' ? 500 : 100} className="rounded border px-2 py-1" /></label>
    ))}
    <button disabled={pending} className="justify-self-start underline">ثبت نشانی</button>
    <p role="status">{message}</p>
  </form>;
}

export function CustomerAddresses({ initial }: { initial: Address[] }) {
  const [addresses, setAddresses] = useState(initial);
  const [error, setError] = useState(false);
  return <section className="space-y-3">
    <h2 className="font-bold">نشانی‌های من</h2>
    <ul className="space-y-2">{addresses.map(item => <li key={item.id}>{item.fullName} · {item.fullAddress}</li>)}</ul>
    {error && <p role="alert">به‌روزرسانی فهرست نشانی‌ها ممکن نشد.</p>}
    <details><summary>افزودن نشانی</summary><AddressForm onSaved={() => {
      void commerce<{ isSuccess: boolean; data: Address[] }>('?resource=addresses').then(result => {
        if (!result.isSuccess || !Array.isArray(result.data)) throw new Error('address');
        setAddresses(result.data);
        setError(false);
      }).catch(() => setError(true));
    }} /></details>
  </section>;
}

export function LiveCheckout({ checkout = false, recommendations = [] }: { checkout?: boolean; recommendations?: Collection[] }) {
  const [basket, setBasket] = useState<Basket>();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState('');
  const [locked, setLocked] = useState(false);
  const lock = useRef(false);
  const [receipt, setReceipt] = useState<Receipt>();
  const [quote, setQuote] = useState<Basket>();
  const [login, setLogin] = useState(false);

  function fail(reason: unknown) {
    if (reason instanceof Error && reason.message === '401') setLogin(true);
    else setError(reason instanceof Error && reason.message === '409'
      ? 'سبد یا برآورد تغییر کرده است. دوباره بررسی کنید.'
      : 'انجام درخواست ممکن نشد. دوباره تلاش کنید.');
  }

  useEffect(() => {
    let active = true;
    commerce<Basket>().then(value => { if (active) setBasket(value); }).catch(reason => { if (active) fail(reason); });
    if (checkout) commerce<{ isSuccess: boolean; data: Address[] }>('?resource=addresses')
      .then(result => { if (!result.isSuccess || !Array.isArray(result.data)) throw new Error('address'); if (active) setAddresses(result.data); })
      .catch(reason => { if (active) fail(reason); });
    return () => { active = false; };
  }, [checkout]);

  async function run(operation: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setLocked(true);
    setError('');
    setAdded('');
    try { await operation(); } catch (reason) { setQuote(undefined); fail(reason); }
    finally { lock.current = false; setLocked(false); }
  }

  if (login) return <Link href={'/authentication/?' + new URLSearchParams({ next: checkout ? '/checkout/' : '/cart/' })} className="underline">برای خرید وارد حساب کاربری شوید.</Link>;
  if (receipt) {
    const reference = receipt.orderReference ?? 'LOS/' + receipt.orderId.padStart(7, '0');
    return <p role="status">سفارش ثبت شد. <Link className="underline" href={'/dashboard/orders/?' + new URLSearchParams({ reference })}><bdi>{reference}</bdi></Link> {receipt.paymentState === 'Paid' ? 'پرداخت‌شده' : 'وضعیت پرداخت در سفارش قابل مشاهده است.'}</p>;
  }

  return <section className="space-y-4 rounded-xl bg-white p-4">
    {error && <p role="alert">{error}</p>}
    {!basket && !error && <p role="status">در حال دریافت سبد خرید…</p>}
    {basket?.items.length === 0 && <p>سبد خرید خالی است.</p>}
    <ul className="space-y-3">
      {basket?.items.map(line => (
        <li key={line.variantId} className="flex flex-wrap items-center gap-3 border-b pb-2">
          <span>{line.productName} · {line.quantity} · {price(line.lineAmount)}</span>
          {line.issue && <span>این قلم نیاز به بررسی دارد.</span>}
          {!checkout && <>
            <button disabled={locked || line.quantity >= 99} onClick={() => run(async () => setBasket(await commerce('', { action: 'replace', productId: String(line.productId), variantId: String(line.variantId), quantity: line.quantity + 1 })))}>افزایش</button>
            <button disabled={locked || line.quantity <= 1} onClick={() => run(async () => setBasket(await commerce('', { action: 'replace', productId: String(line.productId), variantId: String(line.variantId), quantity: line.quantity - 1 })))}>کاهش</button>
            <button disabled={locked} onClick={() => run(async () => setBasket(await commerce('', { action: 'remove', variantId: String(line.variantId) })))}>حذف</button>
          </>}
        </li>
      ))}
    </ul>
    {!!basket?.items.length && (checkout ? <>
      <details><summary>افزودن نشانی</summary><AddressForm onSaved={() => {
        void commerce<{ isSuccess: boolean; data: Address[] }>('?resource=addresses')
          .then(result => { if (!result.isSuccess || !Array.isArray(result.data)) throw new Error('address'); setAddresses(result.data); })
          .catch(fail);
      }} /></details>
      {addresses.length === 0 ? <p>برای ثبت سفارش به نشانی ثبت‌شده نیاز است.</p> : <>
        <label className="block">نشانی <select disabled={locked} value={address} onChange={event => { setAddress(event.target.value); setQuote(undefined); }}>
          <option value="">انتخاب نشانی</option>
          {addresses.map(item => <option key={item.id} value={String(item.id)}>{item.fullName} · {item.fullAddress}</option>)}
        </select></label>
        <label className="block">روش تحویل <select disabled={locked} value={method} onChange={event => { setMethod(Number(event.target.value)); setQuote(undefined); }}>
          <option value={1}>ارسال</option><option value={2}>دریافت حضوری</option>
        </select></label>
        <button className="underline" disabled={locked || !address} onClick={() => run(async () => {
          const result = await commerce<Basket>('?' + new URLSearchParams({ address, method: String(method) }));
          setQuote(result);
          setBasket(result);
          if (!result.quoteToken || result.issue) setError('برای این سبد و روش تحویل برآورد قابل ثبت صادر نشد.');
        })}>محاسبهٔ مبلغ نهایی</button>
        {quote?.quoteToken && !quote.issue && <div>
          <p>مبلغ نهایی {price(quote.totalAmount)}</p>
          <button disabled={locked} className="rounded-lg bg-[#a33e3c] px-4 py-2 text-white" onClick={() => run(async () => {
            setReceipt(await commerce('', { action: 'submit', address, method, quoteToken: quote.quoteToken }));
          })}>ثبت سفارش</button>
        </div>}
      </>}
    </> : <>
      <p>جمع سبد {price(basket.totalAmount)}</p>
      <Link href="/checkout" className="underline">ادامهٔ خرید</Link>
    </>)}
    {!checkout && basket && recommendations.map(collection => {
      const products = collection.products.filter(product => product.live?.available);
      if (!products.length) return null;
      return <section key={collection.slug} className="border-t border-gray-100 pt-4" aria-label={collection.title}>
        <h2 className="mb-3 text-lg font-bold">{collection.title}</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {products.map(product => <div key={product.id} className="flex w-44 shrink-0 flex-col gap-2 sm:w-52">
            <ProductCard p={product} />
            {product.simpleCartVariantId ? <button type="button" disabled={locked} className="rounded-lg border border-[#a33e3c] px-3 py-2 text-sm font-bold text-[#a33e3c] disabled:opacity-50" onClick={() => run(async () => {
              setBasket(await commerce('', { action: 'add', productId: String(product.id), variantId: product.simpleCartVariantId, quantity: 1 }));
              setAdded(product.name);
            })}>افزودن به سبد</button> : <Link className="px-3 py-2 text-center text-sm text-[#a33e3c] underline" href={'/product/' + encodeURIComponent(product.slug) + '/' + (product.collectionVariantId ? '?' + new URLSearchParams({ variantId: product.collectionVariantId }) : '')}>انتخاب تنوع</Link>}
          </div>)}
        </div>
      </section>;
    })}
    {added && <p role="status" className="text-sm text-green-700">{added} به سبد اضافه شد.</p>}
  </section>;
}
