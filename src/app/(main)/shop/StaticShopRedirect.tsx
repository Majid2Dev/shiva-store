'use client';

import { useEffect } from 'react';
import Link from 'next/link';

const destination = '/products/';

export function StaticShopRedirect() {
  useEffect(() => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    window.location.replace(basePath + destination + window.location.search + window.location.hash);
  }, []);

  return <Link href={destination} className="mx-auto block max-w-7xl px-4 py-8">مشاهده محصولات</Link>;
}
