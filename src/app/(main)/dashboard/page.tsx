import Link from 'next/link';
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import { Bag, Bell, ChevronLeft, Phone, Pin, User, Wallet } from '@/components/Icons';
import { CustomerAddresses } from '@/components/storefront/LiveCheckout';
import { ProductCard } from '@/components/storefront/cards';
import { ProductGridSkeleton, Skeleton } from '@/components/Skeleton';
import { listHomeProductRows } from '@/lib/catalog/home-products';
import { customerOrderHref, isOrder, orderReference } from '@/lib/customer-orders';
import { formatRetailToman, toFa } from '@/lib/format';
import { publicUrl } from '@/lib/seo';
import { DashboardButton, DashboardTabs } from './DashboardTabs';
import { AccountWishlist, ProfileForm } from './AccountTools';

export const metadata = { title: 'داشبورد مشتری', robots: { index: false, follow: true } };

type Address = { id: string | number; fullName: string; fullAddress: string };
const box = 'scroll-mt-44 rounded-2xl border border-gray-100 bg-white p-4';
const amount = (order: { totalAmount: string; currency?: string }) => order.currency === 'IRR' && /^[0-9]+$/.test(order.totalAmount)
  ? formatRetailToman(order.totalAmount) + ' تومان' : '—';

async function Recommendations() {
  const rows = await listHomeProductRows();
  const products = rows.find(row => row.slug === 'best-sellers' && row.products.length)?.products ?? rows.find(row => row.slug === 'newest')?.products ?? [];
  if (!products.length) return null;
  return <section className={box}>
    <div className="mb-3 flex justify-between gap-2"><h2 className="font-bold">پیشنهاد فروشگاه</h2><Link href="/products" className="text-xs font-bold text-[#a33e3c]">مشاهدهٔ همه</Link></div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{products.slice(0, 3).map(product => <ProductCard key={product.id} p={product} />)}</div>
  </section>;
}

export default async function DashboardPage() {
  if (process.env.GITHUB_PAGES === '1') return <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center">
    <a href={publicUrl('/dashboard/')} className="font-bold text-[#a33e3c] underline">مشاهدهٔ پروفایل در فروشگاه آنلاین</a>
  </div>;

  const token = (await cookies()).get('leeo_access')?.value;
  const login = '/authentication/?next=%2Fdashboard%2F';
  if (!token) redirect(login);

  const get = (path: string) => callLeeoApi(path, {
    headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
  });
  const [profile, orderResult, addressResult] = await Promise.allSettled([
    get('/v1/Authentication/GetProfile'), get('/v1/checkout/orders'), get('/v1/UserAddress/GetMyAddress'),
  ]);
  if (profile.status === 'rejected') {
    if (profile.reason instanceof LeeoApiError && [401, 403].includes(profile.reason.status)) redirect(login);
    return <p role="alert" className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center">بررسی حساب کاربری ممکن نشد. کمی بعد دوباره تلاش کنید.</p>;
  }
  const envelope = profile.value as { isSuccess?: boolean; data?: Record<string, unknown> } | null;
  if (!envelope?.isSuccess || !envelope.data) redirect(login);
  const { data } = envelope;
  const field = (key: string) => typeof data[key] === 'string' ? data[key] : '';
  const name = [field('firstName'), field('lastName')].filter(Boolean).join(' ');
  const orders = orderResult.status === 'fulfilled' && Array.isArray(orderResult.value) ? orderResult.value.filter(isOrder) : null;
  const addressData = (addressResult.status === 'fulfilled' ? addressResult.value : null) as { isSuccess?: boolean; data?: Address[] } | null;
  const addresses = addressData?.isSuccess && Array.isArray(addressData.data) ? addressData.data : null;
  const paid = orders?.filter(order => /^(paid|پرداخت[\s\u200c]*شده|پرداخت موفق|موفق)$/i.test(order.paymentStatus.trim())) ?? [];
  const recent = orders?.slice(0, 3) ?? [];
  const profileFields = { firstName: field('firstName'), lastName: field('lastName'), email: field('email'), nationalCode: field('nationalCode'), phoneNumber: field('phoneNumber') };

  const ordersPanel = (summary: boolean) => {
    const rows = summary ? recent : orders ?? [];
    return <section className={box}>
      <div className="mb-3 flex justify-between gap-2">
        <h2 className="font-bold">{summary ? 'آخرین سفارش‌ها' : 'سفارش‌های من'}</h2>
        {summary ? <DashboardButton section="orders" className="text-xs font-bold text-[#a33e3c]">مشاهدهٔ همه</DashboardButton>
          : <Link href="/dashboard/orders" className="text-xs font-bold text-[#a33e3c]">جست‌وجو با کد رهگیری</Link>}
      </div>
      {!rows.length && <p className="text-xs text-gray-600">{orders ? 'هنوز سفارشی ثبت نشده است.' : 'دریافت سفارش‌ها ممکن نشد.'}</p>}
      {rows.map(order => <Link key={order.orderId} href={customerOrderHref(order)} className="flex items-center gap-2 border-t border-gray-100 py-2 text-xs">
        <Bag className="size-7 shrink-0 rounded-lg bg-[#fbefef] p-1.5 text-[#a33e3c]" />
        <span className="flex-1"><bdi className="font-bold">{orderReference(order)}</bdi><span className="block text-gray-600">{order.createdAt}</span></span>
        <span className="text-left"><span className="block font-bold text-[#a33e3c]">{order.status}</span>{amount(order)}</span>
      </Link>)}
    </section>;
  };

  const transactionsPanel = (summary: boolean) => <section className={box}>
    <div className="mb-3 flex justify-between gap-2">
      <h2 className="font-bold">{summary ? 'پرداخت‌های اخیر' : 'تراکنش‌های سفارش'}</h2>
      {summary && <DashboardButton section="transactions" className="text-xs font-bold text-[#a33e3c]">مشاهدهٔ همه</DashboardButton>}
    </div>
    {!paid.length && <p className="text-xs text-gray-600">{orders ? 'هنوز پرداخت تأییدشده‌ای ثبت نشده است.' : 'دریافت وضعیت پرداخت ممکن نشد.'}</p>}
    {(summary ? paid.slice(0, 3) : paid).map(order => <Link key={order.orderId} href={customerOrderHref(order)} className="flex justify-between gap-2 border-t border-gray-100 py-3 text-xs">
      <bdi>{orderReference(order)}</bdi><strong className="text-emerald-700">{amount(order)}</strong>
    </Link>)}
  </section>;

  const updatesPanel = (summary: boolean) => {
    const rows = summary ? recent : orders ?? [];
    return <section className={box}>
      <div className="mb-3 flex justify-between gap-2"><h2 className="font-bold">آخرین وضعیت سفارش‌ها</h2>
        {summary && <DashboardButton section="updates" className="text-xs font-bold text-[#a33e3c]">مشاهدهٔ همه</DashboardButton>}</div>
      {!rows.length && <p className="text-xs text-gray-600">به‌روزرسانی‌ای برای نمایش وجود ندارد.</p>}
      {rows.map(order => <Link key={order.orderId} href={customerOrderHref(order)} className="flex items-center gap-2 border-t border-gray-100 py-3 text-xs">
        <Bell className="size-4 text-[#a33e3c]" /><bdi className="font-bold">{orderReference(order)}</bdi><span>{order.status} · {order.paymentStatus}</span>
      </Link>)}
    </section>;
  };

  return <div className="mx-auto max-w-7xl space-y-4 px-4 pb-10">
    <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-gray-500"><Link href="/">خانه</Link><ChevronLeft className="size-3" /> داشبورد کاربری</nav>
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-l from-[#e06d69] to-[#bc3953] p-5 text-white md:p-7">
      <div><h1 className="text-xl font-black">{name ? 'سلام ' + name + ' جان' : 'سلام، به فروشگاه لیو خوش آمدید'}</h1>
        <p className="mt-2 text-xs text-white/90">سفارش‌ها، نشانی‌ها و اطلاعات حسابت اینجا در دسترس‌اند.</p></div>
      <Link href="/products" className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#a33e3c]">مشاهدهٔ فروشگاه</Link>
    </div>

    <DashboardTabs identity={<div className={box}>
          <div className="flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#a33e3c] text-lg font-black text-white">{name ? Array.from(name)[0] : <User className="size-5" />}</span>
            <div className="min-w-0"><p className="truncate text-sm font-bold">{name || 'حساب من'}</p><p className="mt-1 text-xs text-gray-600"><bdi>{field('phoneNumber') || field('userName')}</bdi></p></div></div>
          <div className="mt-3 flex justify-around border-t border-gray-100 pt-3 text-center text-xs">
            <DashboardButton section="orders"><strong className="block">{orders ? toFa(orders.length) : '—'}</strong>سفارش</DashboardButton>
            <DashboardButton section="addresses"><strong className="block">{addresses ? toFa(addresses.length) : '—'}</strong>نشانی</DashboardButton>
          </div>
        </div>} panels={{
      overview: <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[
            { Icon: Pin, label: 'نشانی‌های ثبت‌شده', value: addresses?.length, section: 'addresses' as const },
            { Icon: Bag, label: 'سفارش‌های من', value: orders?.length, section: 'orders' as const },
            { Icon: Wallet, label: 'سفارش‌های پرداخت‌شده', value: orders ? paid.length : undefined, section: 'transactions' as const },
            { Icon: User, label: 'اطلاعات حساب', value: name ? 'مشاهده و ویرایش' : 'تکمیل پروفایل', section: 'profile' as const },
          ].map(({ Icon, label, value, section }) => <DashboardButton key={label} section={section} className={box + ' block text-right hover:border-[#e06d69]'}>
            <Icon className="mb-2 size-7 rounded-lg bg-[#fbefef] p-1.5 text-[#a33e3c]" />
            <strong className="block text-sm">{typeof value === 'number' ? toFa(value) : value ?? '—'}</strong><span className="text-xs text-gray-600">{label}</span>
          </DashboardButton>)}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {ordersPanel(true)}
          {transactionsPanel(true)}
        </div>
        {updatesPanel(true)}
        <Suspense fallback={<div className={box}>
          <Skeleton className="mb-3 h-4 w-32" />
          <ProductGridSkeleton label="در حال دریافت پیشنهادهای فروشگاه" columns="grid-cols-2 md:grid-cols-3" count={3} />
        </div>}><Recommendations /></Suspense>
      </div>,
      orders: ordersPanel(false),
      transactions: transactionsPanel(false),
      updates: updatesPanel(false),
      addresses: <section className={box}>
          {!addresses && <p role="alert" className="mb-2 text-xs text-[#a33e3c]">دریافت نشانی‌ها ممکن نشد.</p>}
          <CustomerAddresses initial={addresses ?? []} />
        </section>,
      wishlist: <section className={box}><h2 className="mb-3 font-bold">علاقه‌مندی‌ها</h2><AccountWishlist /></section>,
      profile: <section className={box}><h2 className="mb-3 font-bold">اطلاعات پروفایل</h2><ProfileForm {...profileFields} /></section>,
      support: <section className={box}><h2 className="mb-3 flex items-center gap-2 font-bold"><Phone className="size-4 text-[#a33e3c]" />پشتیبانی</h2><p className="text-sm text-gray-600">برای سوال‌های مربوط به خرید و سفارش با پشتیبانی فروشگاه در تماس باشید.</p><div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#a33e3c]"><Link href="/contact">تماس با ما</Link><Link href="/faq">سوالات متداول</Link></div></section>,
    }} />
  </div>;
}
