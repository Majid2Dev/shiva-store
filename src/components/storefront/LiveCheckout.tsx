'use client';

import { productHref } from '@/lib/product-href';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGuestCart } from '@/components/cart/GuestCart';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Lock, Pin, Shield, Truck, Wallet } from '@/components/Icons';
import { CartSummarySkeleton, PendingLabel, Skeleton, SkeletonGroup } from '@/components/Skeleton';
import { commerce } from '@/lib/commerce-client';
import { formatRetailToman, toFa } from '@/lib/format';

type Line = { productId: string | number; variantId: string | number; productName?: string; quantity: number; issue?: string; lineAmount?: string };
export type Basket = { items: Line[]; totalAmount?: string; subtotal?: string; discount?: string; quoteToken?: string; issue?: string };
type Address = { id: string | number; fullAddress: string; fullName: string };
type Receipt = { orderId: string; orderReference?: string; paymentState: string };
const addressControl = 'w-full rounded-xl border border-gray-200 bg-[#f7f7f8] px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10 disabled:opacity-60';

const addressFields = [
  { name: 'fullName', label: 'نام و نام خانوادگی گیرنده', autoComplete: 'name' },
  { name: 'phoneNumber', label: 'شماره موبایل', autoComplete: 'tel-national', inputMode: 'tel', placeholder: '۰۹xxxxxxxxx' },
  { name: 'provice', label: 'استان', autoComplete: 'address-level1' },
  { name: 'city', label: 'شهر', autoComplete: 'address-level2' },
  { name: 'zipCode', label: 'کد پستی', autoComplete: 'postal-code', inputMode: 'numeric' },
] as const;

const price = (amount?: string) => amount && /^[0-9]+$/.test(amount) ? formatRetailToman(amount) + ' تومان' : '—';

export function AddressForm({ onSaved }: { onSaved: () => void }) {
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  return <form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={async event => {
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
    {addressFields.map(field => (
      <label key={field.name} className="grid gap-1.5 text-xs font-bold text-gray-700">
        <span>{field.label} <span aria-hidden="true" className="text-[#a33e3c]">*</span></span>
        <input required name={field.name} autoComplete={field.autoComplete} maxLength={100} disabled={pending}
          className={addressControl}
          {...('inputMode' in field ? { inputMode: field.inputMode, dir: 'ltr' } : {})}
          {...('placeholder' in field ? { placeholder: field.placeholder } : {})} />
      </label>
    ))}
    <label className="grid gap-1.5 text-xs font-bold text-gray-700 sm:col-span-2">
      <span>نشانی کامل <span aria-hidden="true" className="text-[#a33e3c]">*</span></span>
      <textarea required name="fullAddress" autoComplete="street-address" rows={3} maxLength={500}
        disabled={pending} className={addressControl + ' resize-y'} />
    </label>
    <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
      <button disabled={pending} aria-busy={pending} className={primary} type="submit"><PendingLabel pending={pending} label="در حال ثبت نشانی">ثبت نشانی</PendingLabel></button>
      <p role="status" className="text-xs text-gray-600">{message}</p>
    </div>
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

const choice = "flex w-full items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 text-right transition-colors";
const selectedChoice = "border-[#e06d69] bg-[#fbefef]";
const choiceIcon = "grid size-9 shrink-0 place-items-center rounded-lg bg-[#f1f1f4] text-gray-500";

const primary = "inline-block rounded-xl bg-[#e06d69] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50";

async function readAddresses() {
  const result = await commerce<{ isSuccess: boolean; data: Address[] }>("?resource=addresses");
  if (!result.isSuccess || !Array.isArray(result.data)) throw new Error("address");
  return result.data;
}

export function LiveCheckout({ initialBasket }: { initialBasket: Basket }) {
  const router = useRouter();
  const guestCart = useGuestCart();
  const [basket, setBasket] = useState<Basket>();
  const [addresses, setAddresses] = useState<Address[]>();
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState(1);
  const [step, setStep] = useState(2);
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(false);
  const lock = useRef(false);
  const [receipt, setReceipt] = useState<Receipt>();
  const [quote, setQuote] = useState<Basket>();
  const [login, setLogin] = useState(false);

  function fail(reason: unknown) {
    if (reason instanceof Error && ['401', '403'].includes(reason.message)) setLogin(true);
    else setError(reason instanceof Error && reason.message === '409'
      ? 'سبد یا برآورد تغییر کرده است. دوباره بررسی کنید.'
      : 'انجام درخواست ممکن نشد. دوباره تلاش کنید.');
  }

  const sync = useRef(guestCart.sync);
  useEffect(() => {
    let active = true;
    const currentBasket = retry === 0 ? Promise.resolve(initialBasket) : commerce<Basket>();
    currentBasket.then(value => sync.current(value)).then(value => { if (active) setBasket(value); }).catch(reason => { if (active) fail(reason); });
    readAddresses()
      .then(result => { if (active) setAddresses(result); })
      .catch(reason => { if (active) { setAddresses(current => current ?? []); fail(reason); } });
    return () => { active = false; };
  }, [initialBasket, retry]);

  useEffect(() => {
    if (login) router.replace('/authentication/?next=%2Fcheckout%2F');
  }, [login, router]);

  async function run(operation: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setLocked(true);
    setError('');
    try { await operation(); } catch (reason) { setQuote(undefined); fail(reason); }
    finally { lock.current = false; setLocked(false); }
  }

  if (login) return <div className="rounded-2xl bg-white p-8 text-center"><Link href="/authentication/?next=%2Fcheckout%2F" className="font-bold text-[#a33e3c] underline">برای خرید وارد حساب کاربری شوید.</Link></div>;
  if (receipt) {
    const reference = receipt.orderReference ?? 'LOS/' + receipt.orderId.padStart(7, '0');
    return <section role="status" className="mx-auto max-w-xl rounded-[28px] bg-white p-10 text-center">
      <CheckCircle className="mx-auto size-14 rounded-full bg-emerald-50 p-3 text-emerald-600" />
      <h2 className="mt-4 text-2xl font-black">سفارش شما ثبت شد!</h2>
      <p className="mt-3 text-sm text-gray-500">کد پیگیری سفارش <bdi className="font-bold text-[#a33e3c]">{reference}</bdi></p>
      <p className="mt-2 text-xs text-gray-600">{receipt.paymentState === 'Paid' ? 'پرداخت‌شده' : 'وضعیت پرداخت در سفارش قابل مشاهده است.'}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Link className={primary} href={'/dashboard/orders/?' + new URLSearchParams({ reference })}>پیگیری سفارش</Link>
        <Link className="rounded-xl border px-4 py-2 text-sm font-bold" href="/products">ادامه خرید</Link>
      </div>
    </section>;
  }
  if (!basket && error) return <div className="rounded-2xl bg-white p-8" role="alert">{error}
    <button className="ms-2 underline" onClick={() => { setError(''); setRetry(value => value + 1); }}>تلاش دوباره</button></div>;
  if (!basket) return <>
    <div aria-hidden="true" className="mx-auto mb-6 flex max-w-xl justify-around gap-3">
      {[0, 1, 2, 3].map(index => <div key={index} className="grid justify-items-center gap-2"><Skeleton className="size-9 !rounded-full" /><Skeleton className="h-2.5 w-12 sm:w-16" /></div>)}
    </div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <SkeletonGroup label="در حال آماده‌سازی اطلاعات سفارش" className="rounded-2xl bg-white p-5">
        <Skeleton className="mb-4 h-5 w-32" />
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1, 2, 3].map(index => <Skeleton key={index} className="h-10 w-full" />)}
        </div>
        <Skeleton className="mt-3 h-16 w-full" />
      </SkeletonGroup>
      <CartSummarySkeleton />
    </div>
  </>;
  if (!basket.items.length) return <div className="rounded-2xl bg-white p-8">سبد خرید خالی است. <Link className="underline" href="/cart">بازگشت به سبد</Link></div>;

  function advance() {
    if (step === 2) { setStep(3); return; }
    if (step === 3) void run(async () => {
      const result = await commerce<Basket>('?' + new URLSearchParams({ address, method: String(method) }));
      setBasket(result);
      if (!result.quoteToken || result.issue || result.items.some(item => item.issue)) {
        setError('برای این سبد و روش تحویل برآورد قابل ثبت صادر نشد.');
        return;
      }
      setQuote(result);
      setStep(4);
    });
    if (step === 4 && quote?.quoteToken && !quote.issue) void run(async () => {
      try {
        setReceipt(await commerce<Receipt>('', { action: 'submit', address, method, quoteToken: quote.quoteToken }));
        guestCart.markOrdered();
      } catch (reason) { setStep(3); throw reason; }
    });
  }

  return <>
    <ol aria-label="مراحل ثبت سفارش" className="mx-auto mb-6 flex max-w-xl justify-between gap-3">
      {['سبد خرید', 'اطلاعات ارسال', 'روش ارسال', 'پرداخت و ثبت'].map((label, index) => {
        const number = index + 1;
        return <li key={label} aria-current={number === step ? 'step' : undefined} className="flex flex-1 flex-col items-center gap-2 text-center text-[11px] font-bold">
          <span className={`grid size-9 place-items-center rounded-full border ${number < step ? 'border-emerald-500 bg-emerald-500 text-white' : number === step ? 'border-[#e06d69] bg-[#e06d69] text-white' : 'border-gray-200 bg-white text-gray-500'}`}>{number < step ? '✓' : toFa(number)}</span>{label}
        </li>;
      })}
    </ol>
    {error && <p role="alert" className="mb-3 rounded-xl bg-white p-3 text-sm text-[#a33e3c]">{error}</p>}
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-4 rounded-2xl bg-white p-5">
        {step === 2 && <>
          <h2 className="flex items-center gap-2 font-black"><Pin className="size-4 text-[#a33e3c]" /> اطلاعات ارسال</h2>
          {addresses === undefined && <SkeletonGroup label="در حال دریافت نشانی‌ها">
            {[0, 1].map(index => <div key={index} className={choice + ' mb-2'}>
              <Skeleton className="size-9" />
              <div className="flex-1 space-y-2"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-2.5 w-2/3" /></div>
              <Skeleton className="size-4 !rounded-full" />
            </div>)}
          </SkeletonGroup>}
          {addresses && addresses.length > 0 && <fieldset className="space-y-2" disabled={locked}>
            <legend className="mb-2 text-xs font-bold text-gray-600">نشانی تحویل</legend>
            {addresses.map(item => {
              const id = String(item.id);
              const active = address === id;
              return <label key={id} className={choice + ' cursor-pointer hover:border-[#e06d69]' + (active ? ' ' + selectedChoice : '')}>
                <span className={choiceIcon + (active ? ' !bg-[#e06d69] !text-white' : '')}><Pin className="size-4" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-gray-800">{item.fullName}</span>
                  <span className="mt-1 block break-words text-xs text-gray-600">{item.fullAddress}</span>
                </span>
                <input type="radio" name="delivery-address" value={id} checked={active}
                  onChange={() => { setAddress(id); setQuote(undefined); }} className="size-4 shrink-0 accent-[#e06d69]" />
              </label>;
            })}
          </fieldset>}
          {addresses && <details open={addresses.length === 0 || undefined}><summary className="cursor-pointer text-sm font-bold">افزودن نشانی</summary>
            <AddressForm onSaved={() => { void readAddresses().then(setAddresses).catch(fail); }} />
          </details>}
        </>}
        {step === 3 && <>
          <h2 className="flex items-center gap-2 font-black"><Truck className="size-4 text-[#a33e3c]" /> روش ارسال</h2>
          <div className="grid gap-2 sm:grid-cols-2">{[{ id: 1, title: 'ارسال', Icon: Truck }, { id: 2, title: 'دریافت حضوری', Icon: Pin }].map(({ id, title, Icon }) =>
            <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-bold ${method === id ? 'border-[#e06d69] bg-[#fbefef]' : 'border-gray-200'}`}>
              <input type="radio" name="delivery" checked={method === id} disabled={locked} className="accent-[#e06d69]" onChange={() => { setMethod(id); setQuote(undefined); }} />
              <Icon className="size-4 text-[#a33e3c]" />{title}
            </label>)}</div>
        </>}
        {step === 4 && <>
          <h2 className="flex items-center gap-2 font-black"><Lock className="size-4 text-[#a33e3c]" /> روش پرداخت</h2>
          <fieldset className="space-y-2" aria-label="روش پرداخت">
            <label className={choice + ' ' + selectedChoice}>
              <span className={choiceIcon + ' !bg-[#e06d69] !text-white'}><Lock className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">ثبت سفارش</span>
                <span className="mt-1 block text-xs text-gray-600">وضعیت پرداخت در صفحهٔ پیگیری سفارش نمایش داده می‌شود.</span>
              </span>
              <input type="radio" name="payment" value="register" defaultChecked className="size-4 shrink-0 accent-[#e06d69]" />
            </label>
            {[
              { label: 'پرداخت آنلاین با درگاه شاپرک', Icon: Lock },
              { label: 'پرداخت با کیف پول فروشگاه لیو', Icon: Wallet },
              { label: 'پرداخت در محل', Icon: Pin },
            ].map(({ label, Icon }) => <label key={label} className={choice + ' cursor-not-allowed text-gray-500'}>
              <span className={choiceIcon}><Icon className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{label}</span>
                <span className="mt-1 block text-xs">فعلاً در دسترس نیست</span>
              </span>
              <input type="radio" name="payment" disabled className="size-4 shrink-0" />
            </label>)}
          </fieldset>
          <Link href="/policies" className="inline-flex items-center gap-2 text-xs text-gray-600 underline"><Shield className="size-4 text-emerald-600" aria-hidden="true" /> شرایط مرجوعی کالا</Link>
        </>}
        <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
          {step > 2 ? <button className="text-xs text-gray-600 underline" type="button" disabled={locked} onClick={() => { setStep(step - 1); setQuote(undefined); }}>بازگشت</button>
            : <Link className="text-xs text-gray-600 underline" href="/cart">بازگشت به سبد</Link>}
          <button type="button" className={primary} aria-busy={locked} disabled={locked || !address || (step === 4 && !quote?.quoteToken)} onClick={advance}>
            <PendingLabel pending={locked} label={step === 3 ? 'در حال محاسبهٔ مبلغ نهایی' : 'در حال ثبت سفارش'}>{step === 2 ? 'ادامه به روش ارسال' : step === 3 ? 'محاسبهٔ مبلغ نهایی' : 'ثبت سفارش'}</PendingLabel>
          </button>
        </div>
      </section>
      <aside className="space-y-3 rounded-2xl bg-white p-4 lg:self-start" aria-label="خلاصهٔ سفارش">
        <div className="flex justify-between gap-2"><h2 className="text-sm font-black">سفارش شما</h2><Link href="/cart" className="text-xs text-[#a33e3c]">بازگشت به سبد</Link></div>
        {basket.items.map(item => {
          const image = guestCart.lines.find(line => line.variantId === String(item.variantId))?.image;
          return <div key={item.variantId} className="flex items-center gap-2 border-b border-gray-100 pb-2 text-xs">
            {image && <img src={image} alt="" className="size-12 rounded-lg object-cover" />}
            <div className="flex-1"><strong>{item.productName}</strong><p className="text-gray-500">تعداد {toFa(item.quantity)}{item.issue && ' · نیاز به بررسی'}</p></div><span>{price(item.lineAmount)}</span>
          </div>;
        })}
        <dl className="space-y-2 text-xs">
          <div className="flex justify-between"><dt>قیمت کالاها</dt><dd>{price(basket.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>تخفیف کالاها</dt><dd className="text-emerald-700">{price(basket.discount)}</dd></div>
          <div className="flex justify-between"><dt>هزینه ارسال</dt><dd>{quote ? 'در مبلغ نهایی لحاظ شده' : 'محاسبه در مرحله بعد'}</dd></div>
          <div className="flex justify-between border-t border-gray-100 pt-3 font-black"><dt>مبلغ قابل پرداخت</dt><dd className="text-[#a33e3c]">{quote ? price(quote.totalAmount) : 'پس از محاسبه'}</dd></div>
        </dl>
      </aside>
    </div>
  </>;
}
