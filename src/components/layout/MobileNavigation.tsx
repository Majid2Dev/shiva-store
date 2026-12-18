'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bag, Grid, Home, User } from '@/components/Icons';
import { useAccountLink } from '@/components/account/CustomerSession';
import { Skeleton, SkeletonGroup } from '@/components/Skeleton';

const items = [
  { href: '/', label: 'خانه', icon: Home, routes: [] },
  { href: '/category', label: 'دسته‌بندی', icon: Grid, routes: ['/category', '/products', '/product', '/shop', '/collections'] },
  { href: '/cart', label: 'سبد خرید', icon: Bag, routes: ['/cart', '/checkout'] },
];

export default function MobileNavigation() {
  const pathname = (usePathname() ?? '').replace(/\/$/, '') || '/';
  const account = useAccountLink();
  const links = [...items, { ...account, icon: User, routes: ['/dashboard', '/authentication'] }];

  return (
    <nav aria-label="ناوبری موبایل" className="fixed inset-x-0 bottom-0 z-[35] rounded-t-2xl border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.07)] md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {links.map(({ href, label, icon: Icon, routes }) => {
          const active = pathname === href || routes.some(route => pathname === route || pathname.startsWith(route + '/'));

          if (Icon === User && account.loading) return <li key={href}>
            <SkeletonGroup label="در حال بررسی وضعیت ورود">
              <div className="flex h-16 flex-col items-center justify-center gap-1">
                <Skeleton className="size-6" /><Skeleton className="h-2.5 w-12" />
              </div>
            </SkeletonGroup>
          </li>;
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? 'location' : undefined}
                className={`relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#a33e3c] ${active ? 'text-[#a33e3c]' : 'text-gray-700'}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
                <span className="max-w-full truncate px-1" title={label}>{label}</span>
                {active && <span aria-hidden="true" className="absolute inset-x-0 bottom-1 mx-auto h-0.5 w-6 rounded-full bg-current" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
