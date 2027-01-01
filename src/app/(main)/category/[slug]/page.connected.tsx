import { notFound, permanentRedirect } from 'next/navigation';
import { CategoryContent } from '../CategoryContent';
import { apiCategorySlug, categoryHref } from '@/lib/categories';
import { getCategories } from '@/lib/categories-server';

type CategoryParams = Promise<{ slug: string; children?: string[] }>;

export async function generateMetadata({ params }: { params: CategoryParams }) {
  const { slug, children } = await params;
  const categories = await getCategories().catch(() => []);
  const category = categories.find(item => item.slug === apiCategorySlug(children?.at(-1) ?? slug));
  if (!category) return { title: 'دسته‌بندی محصولات', robots: { index: false, follow: true } };
  return { title: category.name, description: 'مشاهدهٔ محصولات و مشخصات ' + category.name + ' در فروشگاه لیو.',
    alternates: { canonical: categoryHref(category.slug, categories) } };
}

export default async function CategorySlugPage({ params }: { params: CategoryParams }) {
  const { slug, children = [] } = await params;
  const leaf = apiCategorySlug(children.at(-1) ?? slug);
  const categories = await getCategories().catch(() => null);
  if (categories) {
    if (!categories.some(item => item.slug === leaf)) notFound();
    const requested = '/category/' + [slug, ...children].map(encodeURIComponent).join('/') + '/';
    const canonical = categoryHref(leaf, categories);
    if (canonical !== requested) permanentRedirect(canonical);
  }
  return <CategoryContent slug={leaf} />;
}
