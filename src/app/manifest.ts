import type { MetadataRoute } from 'next';
import { STORE_NAME } from '@/lib/brand';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return {
    id: base + '/',
    start_url: base + '/',
    scope: base + '/',
    name: STORE_NAME,
    short_name: 'لیو',
    description: 'فروشگاه آنلاین پوشاک زنانه و مردانه لیو',
    lang: 'fa',
    dir: 'rtl',
    display: 'standalone',
    background_color: '#f4f4f6',
    theme_color: '#f4f4f6',
    icons: [
      { src: base + '/pwa/icon-192.png?v=2', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: base + '/pwa/icon-512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: base + '/pwa/icon-512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
