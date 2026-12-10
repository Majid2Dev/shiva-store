export type StoreCategory = {
  id: string;
  parentId: string | null;
  slug: string;
  name: string;
  displayOrder: number;
};

export function categoryHref(slug?: string, categories: StoreCategory[] = []) {
  if (!slug) return '/category/';
  const segments = [slug];
  const visited = new Set(segments);
  let parentId = categories.find(category => category.slug === slug)?.parentId;
  while (parentId) {
    const parent = categories.find(category => category.id === parentId);
    if (!parent || visited.has(parent.slug)) break;
    visited.add(parent.slug);
    segments.unshift(parent.slug);
    parentId = parent.parentId;
  }
  return process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1'
    ? '/category/?' + new URLSearchParams({ slug })
    : '/category/' + segments.map(encodeURIComponent).join('/') + '/';
}
