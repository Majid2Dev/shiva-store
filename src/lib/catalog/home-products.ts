import 'server-only';

import { callLeeoApi } from '@/api/callLeeoApi';
import { listProducts, toProduct, type Row } from './live';

type HomeCard = Pick<Row, 'productId' | 'name' | 'slug' | 'mainImage' | 'retail'> & { priceIrr?: string };
type SpecialCard = {
  productId: Row['productId'];
  variantId: string | number;
  productName: string;
  slug: string;
  image?: string;
  unitPrice?: string;
  discount?: NonNullable<NonNullable<Row['representativeVariant']>['purchase']>['discount'];
};

async function readHomeData<T>(path: string): Promise<T | undefined> {
  const result = await callLeeoApi(path, { signal: AbortSignal.timeout(3000) }).catch(() => undefined);
  if (!result || typeof result !== 'object' || !('isSuccess' in result) || result.isSuccess !== true || !('data' in result)) return;
  return result.data as T;
}

function cards(items: HomeCard[] | undefined) {
  return Array.isArray(items) ? items.flatMap(row => {
    if (!row || typeof row !== 'object') return [];
    const product = toProduct({ ...row, categoryName: '', retail: row.retail && {
      ...row.retail, minPrice: row.priceIrr ?? row.retail.minPrice,
    } });
    return product ? [product] : [];
  }) : [];
}

export async function listHomeProductRows() {
  const [home, specials, latest] = await Promise.all([
    readHomeData<{ latest: HomeCard[]; bestSelling: HomeCard[] }>('/v1/Product/GetProductsHome'),
    readHomeData<SpecialCard[]>('/v1/catalog/special-offers'),
    listProducts(new URLSearchParams({ sort: 'newest', pageSize: '10' })).catch(() => undefined),
  ]);
  const offers = Array.isArray(specials) ? specials.slice(0, 20).flatMap(row => {
    if (!row || typeof row !== 'object') return [];
    const variantId = String(row.variantId);
    if (!/^[1-9][0-9]*$/.test(variantId)) return [];
    const product = toProduct({
      productId: row.productId, slug: row.slug, name: row.productName, categoryName: '', mainImage: row.image,
      representativeVariant: { id: variantId, sku: '', options: [], purchase: {
        currency: 'IRR', available: true, unitPrice: row.unitPrice ?? null, discount: row.discount,
      } },
    });
    return product && product.discount > 0 ? [{ ...product, collectionVariantId: variantId }] : [];
  }) : [];
  return [
    { slug: 'special-offers', title: 'شگفت‌انگیزها', products: offers },
    { slug: 'best-sellers', title: 'پرفروش‌ها', products: cards(home?.bestSelling) },
    { slug: 'newest', title: 'جدیدترین‌ها', products: latest?.products ?? cards(home?.latest) },
  ];
}
