const isPages = process.env.GITHUB_PAGES === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // روی گیت‌هاب پیجز خروجی استاتیک ساخته می‌شود؛ در داکر همان standalone.
  ...(isPages ? { output: 'export' } : { output: 'standalone' }),
  ...(!isPages && {
    async headers() {
      return [{ source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }];
    },
  }),
  pageExtensions: isPages ? ['preview.tsx', 'ts', 'tsx'] : ['connected.tsx', 'ts', 'tsx', 'js'],
  env: { NEXT_PUBLIC_STATIC_PREVIEW: isPages ? '1' : '0' },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,

  typescript: { ignoreBuildErrors: false },
  images: { unoptimized: true },
};

export default nextConfig;
