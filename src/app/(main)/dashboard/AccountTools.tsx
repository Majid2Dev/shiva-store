'use client';

import { useFormValidation } from '@/components/useFormValidation';
import { normalizeDigits } from '@/lib/normalize-digits';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useShop } from '@/components/cart/ShopProvider';
import Image from 'next/image';
import { PendingLabel } from '@/components/Skeleton';
import { useCustomerSession } from '@/components/account/CustomerSession';
import { formatRetailToman, toFa } from '@/lib/format';

const primary = 'rounded-xl bg-[#a33e3c] px-4 py-2 text-sm font-bold text-white disabled:opacity-50';
async function submit(input: object) {
  const response = await fetch((process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/customer-profile/', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  });
  return response.ok && (await response.json()).isSuccess === true;
}

export function ProfileForm({ firstName, lastName, email, nationalCode, phoneNumber }: {
  firstName: string; lastName: string; email: string; nationalCode: string; phoneNumber: string;
}) {
  const validation = useFormValidation();
  const router = useRouter();
  const { setSignedIn } = useCustomerSession();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  return <form noValidate className="grid gap-3 sm:grid-cols-2" onSubmit={async event => {
    event.preventDefault();
    setMessage('');
    if (!validation.validate(event)) return;
    if (pending) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    values.nationalCode = normalizeDigits(String(values.nationalCode).trim());
    setPending(true);
    try {
      if (!await submit(values)) throw new Error('profile');
      setSignedIn(true);
      setMessage('اطلاعات ذخیره شد.');
      router.refresh();
    } catch { setMessage('ذخیرهٔ اطلاعات ممکن نشد.'); }
    finally { setPending(false); }
  }}>
    {[
      ['name', 'نام', firstName, 'text'],
      ['family', 'نام خانوادگی', lastName, 'text'],
      ['email', 'ایمیل', email, 'email'],
      ['nationalCode', 'کد ملی', nationalCode, 'text'],
    ].map(([name, label, value, type]) => <label key={name} className="grid content-start gap-1 text-xs font-bold">{label}
      <input {...validation.field(name, label)} type={type} required={name === 'name' || name === 'family'} defaultValue={value} maxLength={254}
        disabled={pending} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-normal focus:border-[#a33e3c] focus:outline-none focus:ring-2 focus:ring-[#e06d69]/20" />
      {validation.error(name)}
    </label>)}
    <label className="grid content-start gap-1 text-xs font-bold">شماره موبایل
      <input type="tel" readOnly dir="ltr" value={toFa(phoneNumber || '')}
        className="min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-right text-sm font-normal focus:border-[#a33e3c] focus:outline-none focus:ring-2 focus:ring-[#e06d69]/20" />
    </label>
    <div className="flex items-center gap-2 sm:col-span-2"><button className={primary} disabled={pending} aria-busy={pending}><PendingLabel pending={pending} label="در حال ذخیره">ذخیرهٔ اطلاعات</PendingLabel></button>
      <p role="status" className="text-xs">{message}</p></div>
  </form>;
}

export function AccountLogout() {
  const router = useRouter();
  const { setSignedIn } = useCustomerSession();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  return <div><button type="button" disabled={pending} aria-busy={pending} className="px-3 py-2 text-xs font-bold text-[#a33e3c]" onClick={async () => {
    setPending(true);
    try {
      if (!await submit({ action: 'logout' })) throw new Error('logout');
      setSignedIn(false);
      router.replace('/');
      router.refresh();
    } catch { setError(true); }
    finally { setPending(false); }
  }}><PendingLabel pending={pending} label="در حال خروج">خروج از حساب</PendingLabel></button>{error && <p role="alert" className="text-xs">خروج از حساب ممکن نشد.</p>}</div>;
}

type Favorite = { name: string; image: string; href: string; price?: string };

function FavoriteProduct({ id }: { id: number }) {
  const [item, setItem] = useState<Favorite | 'missing' | 'error'>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    fetch(prefix + '/api/products/?id=' + id, { signal: controller.signal, cache: 'no-store' })
      .then(async response => {
        if (response.status === 404) return 'missing';
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(value => { if (!controller.signal.aborted) setItem(value); })
      .catch(() => { if (!controller.signal.aborted) setItem('error'); });
    return () => controller.abort();
  }, [id, attempt]);

  if (!item) return <span role="status" className="text-xs text-gray-500">در حال دریافت اطلاعات محصول…</span>;
  if (item === 'missing') return <span>این محصول دیگر در فروشگاه موجود نیست.</span>;
  if (item === 'error') return <button onClick={() => { setItem(undefined); retry(n => n + 1); }}
    className="text-xs text-[#a33e3c]">دریافت محصول ممکن نشد. تلاش دوباره</button>;
  return <Link href={item.href} className="flex min-w-0 flex-1 items-center gap-3 hover:text-[#a33e3c]">
    <Image unoptimized src={item.image} alt="" width={60} height={72} className="h-[72px] w-[60px] shrink-0 rounded-xl bg-gray-50 object-cover" />
    <span className="min-w-0 space-y-1">
      <strong className="block break-words">{item.name}</strong>
      <span className="block text-xs font-semibold text-[#a33e3c]">{item.price ? formatRetailToman(item.price) + ' تومان' : 'قیمت در دسترس نیست'}</span>
    </span>
  </Link>;
}

export function AccountWishlist() {
  const { wishlist, toggleWish } = useShop();
  if (!wishlist.length) return <p className="text-xs text-gray-600">هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>;
  return <ul className="divide-y divide-gray-100">{wishlist.map(id => <li key={id} className="flex min-h-24 items-center justify-between gap-2 py-3 text-sm">
    <FavoriteProduct id={id} />
    <button className="p-2 text-xs text-[#a33e3c] underline" onClick={() => toggleWish(id)}>حذف</button>
  </li>)}</ul>;
}
