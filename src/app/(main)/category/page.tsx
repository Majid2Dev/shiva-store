import { permanentRedirect } from 'next/navigation';
import { categoryHref } from '@/lib/categories';
import Preview from './Preview';
import { CategoryContent } from './CategoryContent';

export default async function CategoryPage({ searchParams }: {
  searchParams: Promise<{ slug?: string | string[] }>;
}) {
  if (process.env.GITHUB_PAGES === '1') return <Preview />;
  const { slug } = await searchParams;
  if (typeof slug === 'string') permanentRedirect(categoryHref(slug));
  return <CategoryContent />;
}
