export type StoreCategory = {
  id: string;
  parentId: string | null;
  slug: string;
  name: string;
  displayOrder: number;
};

export function categoryHref(slug?: string) {
  if (!slug) return '/category/';
  return process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1'
    ? '/category/?' + new URLSearchParams({ slug })
    : '/category/' + encodeURIComponent(slug) + '/';
}
