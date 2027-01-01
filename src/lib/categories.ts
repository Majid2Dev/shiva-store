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
