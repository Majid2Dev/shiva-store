import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import Dashboard from './Dashboard';
import { CustomerAddresses } from '@/components/storefront/LiveCheckout';

export default async function DashboardPage() {
  if (process.env.GITHUB_PAGES === '1') return <Dashboard />;

  const token = (await cookies()).get('leeo_access')?.value;
  if (!token) redirect('/authentication');

  let profile: unknown;
  try {
    profile = await callLeeoApi('/v1/Authentication/GetProfile', {
      headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
    });
  } catch (error) {
    if (error instanceof LeeoApiError && (error.status === 401 || error.status === 403)) redirect('/authentication');
    return <p role="alert" className="mx-auto max-w-xl p-8 text-center text-sm">بررسی حساب کاربری ممکن نشد. کمی بعد دوباره تلاش کنید.</p>;
  }

  if (!profile || typeof profile !== 'object' || !('isSuccess' in profile) || profile.isSuccess !== true ||
      !('data' in profile) || !profile.data) redirect('/authentication');
  const data = profile.data as Record<string, unknown>;
  const addresses = await callLeeoApi('/v1/UserAddress/GetMyAddress', { headers: { Authorization: 'Bearer ' + token } }).catch(() => null) as { isSuccess?: boolean; data?: { id: string | number; fullAddress: string; fullName: string }[] } | null;
  return <>
    <div className="mx-auto max-w-7xl px-4 pb-3">
      <h1 className="mb-4 text-xl font-black">حساب کاربری</h1>
      <dl className="mb-4 grid gap-2 text-sm">
        {([['نام', [data.firstName, data.lastName].filter(item => typeof item === 'string').join(' ')],
          ['موبایل', data.phoneNumber], ['ایمیل', data.email]] as const).map(([label, value]) => (
          <div key={label} className="flex gap-2"><dt>{label}</dt><dd><bdi>{typeof value === 'string' && value ? value : '—'}</bdi></dd></div>
        ))}
      </dl>
      <Link href="/dashboard/orders" className="text-sm font-bold text-[#a33e3c] underline">مشاهده و پیگیری سفارش‌ها</Link>
    </div>
    <div className="mx-auto max-w-7xl space-y-4 px-4 pb-8"><Link href="/cart" className="text-sm underline">سبد خرید</Link>
      {!addresses?.isSuccess && <p role="alert">دریافت نشانی‌ها ممکن نشد.</p>}
      <CustomerAddresses initial={addresses?.isSuccess && Array.isArray(addresses.data) ? addresses.data : []} />
    </div>
  </>;
}
