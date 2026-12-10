import { CategoryContent } from '../CategoryContent';
import { categoryHref } from '@/lib/categories';
import { getCategories } from '@/lib/categories-server';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategories().then(categories => categories.find(item => item.slug === slug)).catch(() => undefined);
  if (!category) return { title: 'دسته‌بندی محصولات', robots: { index: false, follow: true } };
  return { title: category.name, description: 'مشاهدهٔ محصولات و مشخصات ' + category.name + ' در فروشگاه لیو.',
    alternates: { canonical: categoryHref(category.slug) } };
}

export default async function CategorySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  return <CategoryContent slug={(await params).slug} />;
}
