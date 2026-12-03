export type StoreCategory = {
  id: string;
  parentId: string | null;
  slug: string;
  name: string;
  displayOrder: number;
};

export function categoryHref(slug?: string) {
  return slug ? '/category/?' + new URLSearchParams({ slug }) : '/category/';
}
