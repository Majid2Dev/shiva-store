import { CategoryContent } from '../CategoryContent';
export default async function CategorySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  return <CategoryContent slug={(await params).slug} />;
}
