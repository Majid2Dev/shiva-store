import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import { categoryHref } from '@/lib/categories';
import { productHref } from '@/lib/product-href';
import { getCategories } from '@/lib/categories-server';
import { listProducts } from '@/lib/catalog/live';
import { publicUrl } from '@/lib/seo';

export const revalidate = false;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ['/', '/products/', '/category/', '/about/', '/contact/', '/policies/', '/faq/', '/order-process/', '/returns/'];
  if (process.env.GITHUB_PAGES !== '1') {
    await connection();
    const [categories, firstPage] = await Promise.all([
      getCategories(),
      listProducts(new URLSearchParams({ pageSize: '50' })),
    ]);
    paths.push(...categories.map(category => categoryHref(category.slug, categories)));
    const addProducts = (result: typeof firstPage) => {
      paths.push(...result.products.map(product => productHref(product)));
    };
    addProducts(firstPage);
    const pageLimit = Math.min(firstPage.totalPages, Math.floor((50000 - paths.length) / 50) + 1);
    for (let page = 2; page <= pageLimit; page += 4) {
      const remaining = Math.min(4, pageLimit - page + 1);
      const pages = await Promise.all(Array.from({ length: remaining }, (_, index) =>
        listProducts(new URLSearchParams({ page: String(page + index), pageSize: '50' }))));
      pages.forEach(addProducts);
    }
  }

  return [...new Set(paths)].slice(0, 50000).map(path => ({ url: publicUrl(path) }));
}
