const isPages = process.env.GITHUB_PAGES === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // روی گیت‌هاب پیجز خروجی استاتیک ساخته می‌شود؛ در داکر همان standalone.
  ...(isPages ? { output: 'export' } : { output: 'standalone' }),
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: false },
  images: { unoptimized: true },
};

export default nextConfig;
