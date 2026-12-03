import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import Dashboard from './Dashboard';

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
  return <Dashboard />;
}
