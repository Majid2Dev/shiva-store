'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useShop } from '@/components/cart/ShopProvider';
import { Heart } from '@/components/Icons';
import { PendingLabel } from '@/components/Skeleton';
import { useCustomerSession } from '@/components/account/CustomerSession';
import { toFa } from '@/lib/format';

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
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  return <form className="grid gap-3 sm:grid-cols-2" onSubmit={async event => {
    event.preventDefault();
    if (pending) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setMessage('');
    try {
      if (!await submit(values)) throw new Error('profile');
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
    ].map(([name, label, value, type]) => <label key={name} className="grid gap-1 text-xs font-bold">{label}
      <input name={name} type={type} required={name === 'name' || name === 'family'} defaultValue={value} maxLength={254}
        disabled={pending} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-normal focus:border-[#a33e3c] focus:outline-none focus:ring-2 focus:ring-[#e06d69]/20" />
    </label>)}
    {phoneNumber && <p className="self-center text-xs text-gray-600">موبایل <bdi>{phoneNumber}</bdi></p>}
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

export function AccountWishlist() {
  const { wishlist, toggleWish } = useShop();
  if (!wishlist.length) return <p className="text-xs text-gray-600">هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>;
  return <ul className="divide-y divide-gray-100">{wishlist.map(id => <li key={id} className="flex items-center justify-between gap-2 py-2 text-sm">
    <Link href={'/product/' + id + '/'} className="flex items-center gap-2 font-bold"><Heart className="size-4 text-[#a33e3c]" /> مشاهدهٔ محصول {toFa(id)}</Link>
    <button className="text-xs text-[#a33e3c] underline" onClick={() => toggleWish(id)}>حذف</button>
  </li>)}</ul>;
}
