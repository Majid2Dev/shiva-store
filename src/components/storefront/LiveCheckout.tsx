'use client';

import { useFormValidation } from '@/components/useFormValidation';
import { normalizeDigits } from '@/lib/normalize-digits';

import { DeliveryMap, type Location } from './DeliveryMap';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCustomerSession } from '@/components/account/CustomerSession';
import { useGuestCart } from '@/components/cart/GuestCart';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Lock, Pin, Plus, Shield, Truck, Wallet } from '@/components/Icons';
import { CartSummarySkeleton, PendingLabel, Skeleton, SkeletonGroup } from '@/components/Skeleton';
import { commerce } from '@/lib/commerce-client';
import { formatRetailToman, toFa } from '@/lib/format';

type Line = { productId: string | number; variantId: string | number; productName?: string; quantity: number; issue?: string; lineAmount?: string };
export type Basket = { deliveryFee?: string; freeFromIrr?: string; items: Line[]; totalAmount?: string; subtotal?: string; discount?: string; quoteToken?: string; issue?: string };
type Details = { latitude: number; longitude: number; street?: string; label: string; plaque: string; floor: string; unit: string; emergencyPhone: string };
type Address = { id: string | number; fullName: string; fullAddress: string; phoneNumber?: string; zipCode?: string;
  isMain?: boolean; provice?: string; city?: string; details?: Details | null };
type Receipt = { trackingNumber?: string; orderId: string; orderReference?: string; paymentState: string };
const addressControl = 'w-full rounded-xl border border-gray-200 bg-[#f7f7f8] px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10 disabled:opacity-60';

const addressFields = [
  { name: 'fullName', label: 'نام و نام خانوادگی گیرنده', autoComplete: 'name' },
  { name: 'phoneNumber', label: 'شماره موبایل', autoComplete: 'tel-national', inputMode: 'tel', placeholder: '۰۹xxxxxxxxx' },
  { name: 'zipCode', label: 'کد پستی', autoComplete: 'postal-code', inputMode: 'numeric' },
  { name: 'plaque', label: 'پلاک', autoComplete: 'off' },
  { name: 'floor', label: 'طبقه', autoComplete: 'off', placeholder: 'مثلاً همکف' },
  { name: 'unit', label: 'واحد', autoComplete: 'off' },
  { name: 'emergencyPhone', label: 'تلفن اضطراری', autoComplete: 'off', inputMode: 'tel' },
] as const;

const price = (amount?: string) => amount && /^[0-9]+$/.test(amount) ? formatRetailToman(amount) + ' تومان' : '—';

function AddressForm({ initial, onSaved, onCancel }: { initial?: Address; onSaved: () => void; onCancel?: () => void }) {
  const details = initial?.details;
  const [savedLocation] = useState<Location | undefined>(() => {
    if (!initial || !details) return;
    const prefix = details.label ? details.label + '، ' : '';
    const street = details.street || initial.fullAddress.slice(initial.fullAddress.startsWith(prefix) ? prefix.length : 0).split('، پلاک ')[0];
    return { latitude: details.latitude, longitude: details.longitude, city: initial.city || '',
      provice: initial.provice || '', fullAddress: street };
  });
  const validation = useFormValidation();
  const { fullName, phoneNumber } = useCustomerSession();
  const [location, setLocation] = useState<Location | undefined>(savedLocation);
  const [title, setTitle] = useState(details?.label || '');
  const defaults = { ...details, fullName: initial?.fullName ?? fullName, phoneNumber: initial?.phoneNumber ?? phoneNumber, zipCode: initial?.zipCode };
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  return <form noValidate className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={async event => {
    event.preventDefault();
    setMessage('');
    if (!validation.validate(event)) return;
    if (!location) { setMessage('ابتدا محل تحویل را روی نقشه تأیید کنید.'); return; }
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    try {
      const data = new FormData(form);
      for (const key of ['phoneNumber', 'zipCode', 'emergencyPhone']) data.set(key, normalizeDigits(String(data.get(key)).trim()));
      const result = await commerce<{ isSuccess: boolean }>('', { action: 'address', userAddressId: initial && String(initial.id), ...location, ...Object.fromEntries(data) });
      if (!result.isSuccess) throw new Error('address');
      form.reset();
      const container = form.closest('details');
      if (container) container.open = false;
      setLocation(undefined);
      setTitle('');
      setMessage('نشانی ثبت شد.');
      onSaved();
    } catch { setMessage('ذخیرهٔ نشانی ممکن نشد. مشخصات را بررسی کنید.'); }
    finally { setPending(false); }
  }}>
    {initial && !details && <p className="rounded-xl bg-amber-50 p-3 text-xs leading-6 sm:col-span-2">
      برای ویرایش، محل نشانی قبلی را روی نقشه مشخص کنید. <bdi>{initial.fullAddress}</bdi>
    </p>}
    <DeliveryMap initial={savedLocation} onChange={setLocation} />
    <fieldset hidden={!location} disabled={!location || pending} className="min-w-0 sm:col-span-2">
      <legend className="mb-3 text-sm font-bold">اطلاعات تکمیلی نشانی</legend>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        {location && <div key={JSON.stringify(location)} className="grid grid-cols-2 gap-3 rounded-xl bg-emerald-50 p-3 sm:col-span-2">
          {(['provice', 'city', 'fullAddress'] as const).map((key, index) => {
            const label = ['استان', 'شهر', 'نشانی دقیق تا نام کوچه یا خیابان'][index];
            return <label key={key} className={'min-w-0 text-xs font-bold ' + (index === 2 ? 'col-span-2' : '')}>
              {label}
              <input required {...validation.field(key, label)} className={addressControl + ' mt-1'}
                maxLength={index === 2 ? 300 : 80} defaultValue={location[key] || (key === 'fullAddress' ? savedLocation?.fullAddress ?? initial?.fullAddress : initial?.[key])} />
              {validation.error(key)}
            </label>;
          })}
        </div>}
        <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <span className="text-xs font-bold">عنوان نشانی</span>
          {['خانه', 'محل کار'].map(name => <button key={name} type="button" aria-pressed={title === name}
            onClick={() => setTitle(name)} className="rounded-full border px-3 py-1.5 text-xs aria-pressed:border-coral aria-pressed:bg-[#fff1f0] aria-pressed:text-[#a33e3c]">{name}</button>)}
          <input name="label" aria-label="عنوان دلخواه نشانی" value={title} onChange={event => setTitle(event.target.value)}
            maxLength={50} placeholder="عنوان دلخواه (اختیاری)" className={addressControl + ' min-w-36 flex-1'} />
        </div>
        {addressFields.map((field, index) => {
          const optional = field.name === 'emergencyPhone';
          return <label key={field.name} className="grid min-w-0 content-start gap-1.5 text-xs font-bold text-gray-700">
            <span>{field.label} {optional ? <small> (اختیاری)</small> : <span aria-hidden="true" className="text-[#a33e3c]">*</span>}</span>
            <input required={!optional} {...validation.field(field.name, field.label)} defaultValue={defaults[field.name]}
              autoComplete={field.autoComplete} maxLength={index < 2 ? 100 : 30} className={addressControl}
              {...('inputMode' in field ? { inputMode: field.inputMode, dir: 'ltr' } : {})}
              {...('placeholder' in field ? { placeholder: field.placeholder } : {})} />
            {validation.error(field.name)}
          </label>;
        })}
      </div>
    </fieldset>
    <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
      <button disabled={pending || !location} aria-busy={pending} className={primary} type="submit"><PendingLabel pending={pending} label="در حال ثبت نشانی">{initial ? 'ذخیره تغییرات' : 'ثبت نشانی'}</PendingLabel></button>
      {onCancel && <button type="button" disabled={pending} onClick={onCancel} className="px-3 py-2 text-xs font-bold text-gray-600">انصراف</button>}
      <p role="status" className="text-xs text-gray-600">{message}</p>
    </div>
  </form>;
}

export function CustomerAddresses({ initial }: { initial: Address[] }) {
  const [addresses, setAddresses] = useState(initial);
  const [editing, setEditing] = useState<Address | 'new'>();
  const [message, setMessage] = useState('');
  function open(value?: Address | 'new') {
    setMessage('');
    setEditing(value);
  }
  async function saved() {
    setEditing(undefined);
    try {
      setAddresses(await readAddresses());
      setMessage(editing === 'new' ? 'نشانی ثبت شد.' : 'تغییرات نشانی ذخیره شد.');
    } catch { setMessage('نشانی ذخیره شد. برای دیدن تغییرات صفحه را دوباره بارگذاری کنید.'); }
  }
  return <section className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-bold">{editing ? editing === 'new' ? 'افزودن نشانی' : 'ویرایش نشانی' : 'نشانی‌های من'}</h2>
      {!editing && <button type="button" onClick={() => open('new')} className="inline-flex items-center gap-1.5 rounded-xl bg-[#a33e3c] px-3 py-2.5 text-xs font-bold text-white">
        <Plus className="size-4" /> افزودن نشانی
      </button>}
    </div>
    {message && <p role="status" className="text-xs text-emerald-800">{message}</p>}
    {editing ? <AddressForm initial={editing === 'new' ? undefined : editing} onSaved={saved} onCancel={() => open()} /> :
      <ul className="grid gap-3 sm:grid-cols-2">
        {!addresses.length && <li className="text-sm text-gray-500">هنوز نشانی ثبت نکرده‌اید.</li>}
        {addresses.map((item, index) => <li key={item.id} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className={choiceIcon}><Pin className="size-5 text-[#a33e3c]" /></span>
            <strong className="min-w-0 flex-1 break-words text-sm">{item.details?.label || 'نشانی ' + toFa(index + 1)}</strong>
            {item.isMain && <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800">اصلی</span>}
          </div>
          {item.city && <span className="text-xs text-gray-500">{[item.provice, item.city].filter(Boolean).join('، ')}</span>}
          <p className="flex-1 break-words text-sm leading-7 text-gray-700"><bdi>{item.details?.street || item.fullAddress}</bdi></p>
          {item.details?.street && <p className="text-xs text-gray-600">پلاک {toFa(item.details.plaque)} · طبقه {toFa(item.details.floor)} · واحد {toFa(item.details.unit)}</p>}
          {item.zipCode && <p className="text-xs text-gray-500">کد پستی <bdi>{toFa(item.zipCode)}</bdi></p>}
          <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
            <div className="min-w-0 break-words text-xs font-bold"><bdi>{item.fullName}</bdi>
              {item.phoneNumber && <bdi className="mt-1 block font-normal text-gray-500">{toFa(item.phoneNumber)}</bdi>}
            </div>
            <button type="button" className="rounded-lg bg-[#fff1f0] px-3 py-2 text-xs font-bold text-[#a33e3c]" onClick={() => open(item)}>ویرایش</button>
          </div>
        </li>)}
      </ul>}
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
  const heading = useRef<HTMLOListElement>(null);
  useEffect(() => { if (step > 2) heading.current?.scrollIntoView({ block: 'start' }); }, [step]);
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(false);
  const lock = useRef(false);
  const [receipt, setReceipt] = useState<Receipt>();
  const [quotes, setQuotes] = useState<Record<number, Basket>>({});
  const quote = quotes[method];
  const [login, setLogin] = useState(false);
  function selectAddress(list: Address[]) {
    setAddresses(list);
    const preferred = list.find(item => item.isMain) ?? list[0];
    setAddress(preferred ? String(preferred.id) : '');
  }

  useEffect(() => { if (receipt) window.scrollTo(0, 0); }, [receipt]);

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
      .then(result => { if (active) selectAddress(result); })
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
    try { await operation(); } catch (reason) { fail(reason); }
    finally { lock.current = false; setLocked(false); }
  }

  if (login) return <div className="rounded-2xl bg-white p-8 text-center"><Link href="/authentication/?next=%2Fcheckout%2F" className="font-bold text-[#a33e3c] underline">برای خرید وارد حساب کاربری شوید.</Link></div>;
  if (receipt) {
    const reference = receipt.orderReference ?? 'LOS/' + receipt.orderId.padStart(7, '0');
    return <section role="status" className="mx-auto max-w-xl rounded-[28px] bg-white p-10 text-center">
      <CheckCircle className="mx-auto size-14 rounded-full bg-emerald-50 p-3 text-emerald-600" />
      <h2 className="mt-4 text-2xl font-black">سفارش شما ثبت شد!</h2>
      <p className="mt-3 text-sm text-gray-500">شماره سفارش <bdi className="font-bold text-[#a33e3c]">{receipt.trackingNumber || reference}</bdi></p>
      <p className="mt-2 text-sm">کد پیگیری <bdi>{reference}</bdi> · {method === 1 ? 'ارسال' : 'دریافت حضوری'}</p>
      <p className="mt-2 text-xs text-gray-600">{receipt.paymentState === 'no_payment_required' ? 'نیازی به پرداخت نیست.' : receipt.paymentState?.toLowerCase() === 'paid' ? 'پرداخت تأیید شد.' : 'پرداخت انجام نشده است. وضعیت سفارش را از بخش پیگیری بررسی کنید.'}</p>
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
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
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
    if (step === 2) {
      void run(async () => {
        const [shipping, pickup] = await Promise.all(['1', '2'].map(value =>
          commerce<Basket>('?' + new URLSearchParams({ address, method: value }))));
        if ([shipping, pickup].some(result => !result.quoteToken || result.issue || result.items.some(item => item.issue)
          || !result.totalAmount || !result.deliveryFee)) {
          setError('هزینهٔ ارسال محاسبه نشد. موجودی سبد و نشانی را بررسی کنید و دوباره تلاش کنید.');
          return;
        }
        setQuotes({ 1: shipping, 2: pickup });
        setStep(3);
      });
      return;
    }
    if (step === 3 && quote?.quoteToken) { setStep(4); return; }
    if (step === 4 && quote?.quoteToken && !quote.issue) void run(async () => {
      try {
        setReceipt(await commerce<Receipt>('', { action: 'submit', address, method, quoteToken: quote.quoteToken }));
        guestCart.markOrdered();
      } catch (reason) { setQuotes({}); setStep(2); throw reason; }
    });
  }

  return <>
    <ol ref={heading} aria-label="مراحل ثبت سفارش" className="scroll-mt-32 mx-auto mb-6 flex max-w-xl justify-between gap-3">
      {['سبد خرید', 'اطلاعات ارسال', 'روش ارسال', 'پرداخت و ثبت'].map((label, index) => {
        const number = index + 1;
        return <li key={label} aria-current={number === step ? 'step' : undefined} className="flex flex-1 flex-col items-center gap-2 text-center text-[11px] font-bold">
          <span className={`grid size-9 place-items-center rounded-full border ${number < step ? 'border-emerald-500 bg-emerald-500 text-white' : number === step ? 'border-[#e06d69] bg-[#e06d69] text-white' : 'border-gray-200 bg-white text-gray-500'}`}>{number < step ? '✓' : toFa(number)}</span>{label}
        </li>;
      })}
    </ol>
    {error && <p role="alert" className="mb-3 rounded-xl bg-white p-3 text-sm text-[#a33e3c]">{error}</p>}
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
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
                  <span className="block text-sm font-bold text-gray-800">{item.details?.label && item.details.label + ' · '}{item.fullName}</span>
                  <span className="mt-1 block break-words text-xs text-gray-600">{item.details?.label && item.fullAddress.startsWith(item.details.label + '، ') ? item.fullAddress.slice(item.details.label.length + 2) : item.fullAddress}</span>
                </span>
                <input type="radio" name="delivery-address" value={id} checked={active}
                  onChange={() => { setAddress(id); setQuotes({}); }} className="size-4 shrink-0 accent-[#e06d69]" />
              </label>;
            })}
          </fieldset>}
          {addresses && <details open={addresses.length === 0 || undefined}><summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-[#a33e3c] [&::-webkit-details-marker]:hidden"><Plus className="size-4" />افزودن نشانی</summary>
            <AddressForm onSaved={() => { void readAddresses().then(list => {
              const created = list.find(item => !addresses.some(prev => String(prev.id) === String(item.id)));
              selectAddress(list);
              if (created) setAddress(String(created.id));
              setQuotes({});
            }).catch(fail); }} />
          </details>}
        </>}
        {step === 3 && <>
          <h2 className="flex items-center gap-2 font-black"><Truck className="size-4 text-[#a33e3c]" /> روش ارسال</h2>
          <div className="grid gap-2 sm:grid-cols-2">{[{ id: 1, title: 'ارسال', Icon: Truck }, { id: 2, title: 'دریافت حضوری', Icon: Pin }].map(({ id, title, Icon }) =>
            <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-bold ${method === id ? 'border-[#e06d69] bg-[#fbefef]' : 'border-gray-200'}`}>
              <input type="radio" name="delivery" value={id} checked={method === id} disabled={locked} className="accent-[#e06d69]" onChange={() => setMethod(id)} />
              <Icon className="size-4 text-[#a33e3c]" />{title}
              <span className="mr-auto text-xs text-emerald-700">{quotes[id]?.deliveryFee === '0' ? 'رایگان' : price(quotes[id]?.deliveryFee)}</span>
            </label>)}</div>
        </>}
        {step === 3 && quotes[1]?.freeFromIrr && <p className="text-xs leading-6 text-gray-600">
          ارسال از {price(quotes[1].freeFromIrr)} خرید پس از تخفیف رایگان است.
        </p>}
        {step === 4 && <>
          <h2 className="flex items-center gap-2 font-black"><Lock className="size-4 text-[#a33e3c]" /> روش پرداخت</h2>
          <fieldset className="space-y-2" aria-label="روش پرداخت">
            <label className={choice + ' ' + selectedChoice}>
              <span className={choiceIcon + ' !bg-[#e06d69] !text-white'}><Lock className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">ثبت سفارش</span>
                <span className="mt-1 block text-xs text-gray-600">درگاه پرداخت فعلاً فعال نیست. با ثبت سفارش مبلغی از شما دریافت نمی‌شود.</span>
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
          {step > 2 ? <button className="text-xs text-gray-600 underline" type="button" disabled={locked} onClick={() => { setStep(step - 1); if (step === 3) setQuotes({}); }}>بازگشت</button>
            : <Link className="text-xs text-gray-600 underline" href="/cart">بازگشت به سبد</Link>}
          <button type="button" className={primary} aria-busy={locked} disabled={locked || !address || (step === 4 && !quote?.quoteToken)} onClick={advance}>
            <PendingLabel pending={locked} label={step === 2 ? 'در حال محاسبهٔ هزینه ارسال' : 'در حال ثبت سفارش'}>{step === 2 ? 'ادامه به روش ارسال' : step === 3 ? 'تأیید و ادامه به ثبت سفارش' : 'ثبت سفارش'}</PendingLabel>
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
          <div className="flex justify-between"><dt>قیمت کالاها</dt><dd>{price((quote ?? basket).subtotal)}</dd></div>
          <div className="flex justify-between"><dt>تخفیف کالاها</dt><dd className="text-emerald-700">{price((quote ?? basket).discount)}</dd></div>
          <div className="flex justify-between"><dt>هزینه ارسال</dt><dd>{quote ? quote.deliveryFee === '0' ? 'رایگان' : price(quote.deliveryFee) : 'محاسبه در مرحله بعد'}</dd></div>
          <div className="flex justify-between border-t border-gray-100 pt-3 font-black"><dt>مبلغ قابل پرداخت</dt><dd className="text-[#a33e3c]">{quote ? price(quote.totalAmount) : 'پس از محاسبه'}</dd></div>
        </dl>
      </aside>
    </div>
  </>;
}
