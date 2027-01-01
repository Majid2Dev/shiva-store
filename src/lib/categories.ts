export type StoreCategory = {
  id: string;
  parentId: string | null;
  slug: string;
  name: string;
  displayOrder: number;
};

/* Leeo فقط پوشاک زنانه و مردانه دارد؛ دسته‌های دیگر پنل و زیرمجموعه‌هایشان نمایش داده نمی‌شوند. */
const HIDDEN_CATEGORY = /بچگانه|اکسسوری|کفش|کتانی|صندل/;

export function visibleCategories(categories: StoreCategory[]): StoreCategory[] {
  const byId = new Map(categories.map(category => [category.id, category]));
  return categories.filter(category => {
    const chain: StoreCategory[] = [];
    let current: StoreCategory | undefined = category;
    while (current && chain.length <= categories.length) {
      chain.push(current);
      current = current.parentId ? byId.get(current.parentId) : undefined;
    }
    const root = chain[chain.length - 1];
    if (!root || root.parentId !== null) return false;
    if (!/(زنانه|مردانه)/.test(root.name)) return false;
    return !chain.some(item => HIDDEN_CATEGORY.test(item.name));
  });
}

/* اسلاگ‌های پنل نمونه‌اند؛ آدرس عمومی سایت اسلاگ خوانا دارد و نگاشت در فرانت انجام می‌شود. */
const PUBLIC_SLUG: Record<string, string> = {
  'leeo-sample-category-1': 'women',
  'leeo-sample-category-2': 'men',
  'leeo-sample-category-3': 'winter',
  'leeo-sample-category-4': 'spring-eid',
};
const API_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(PUBLIC_SLUG).map(([api, pub]) => [pub, api]),
);

export function publicCategorySlug(slug: string): string {
  return PUBLIC_SLUG[slug] ?? slug;
}

export function apiCategorySlug(slug: string): string {
  return API_SLUG[slug] ?? slug;
}

export function categoryHref(slug?: string, categories: StoreCategory[] = []) {
  if (!slug) return '/category/';
  const apiSlug = apiCategorySlug(slug);
  const segments = [publicCategorySlug(apiSlug)];
  const visited = new Set([apiSlug]);
  let parentId = categories.find(category => category.slug === apiSlug)?.parentId;
  while (parentId) {
    const parent = categories.find(category => category.id === parentId);
    if (!parent || visited.has(parent.slug)) break;
    visited.add(parent.slug);
    segments.unshift(publicCategorySlug(parent.slug));
    parentId = parent.parentId;
  }
  return process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1'
    ? '/category/?' + new URLSearchParams({ slug: segments[segments.length - 1] })
    : '/category/' + segments.map(encodeURIComponent).join('/') + '/';
}
