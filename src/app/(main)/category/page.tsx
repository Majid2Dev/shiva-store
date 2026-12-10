import { permanentRedirect } from 'next/navigation';
import { getCategories } from '@/lib/categories-server';
import { categoryHref } from '@/lib/categories';
import Preview from './Preview';
import { CategoryContent } from './CategoryContent';

export const metadata = { title: 'دسته‌بندی محصولات', alternates: { canonical: '/category/' } };

export default async function CategoryPage({ searchParams }: {
  searchParams: Promise<{ slug?: string | string[] }>;
}) {
  if (process.env.GITHUB_PAGES === '1') return <Preview />;
  const { slug } = await searchParams;
  if (typeof slug === 'string') permanentRedirect(categoryHref(slug, await getCategories().catch(() => [])));
  return <CategoryContent />;
}
