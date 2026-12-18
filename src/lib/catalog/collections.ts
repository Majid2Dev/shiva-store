import 'server-only';

import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import { imageUrl, toProduct, type Row } from './live';
import type { Product } from './preview';

type Placement = 'HomeTop' | 'HomeMiddle' | 'HomeBottom' | 'CategoryPage' | 'Checkout' | 'Cart';
type Style = {
  backgroundColor: string;
  backgroundImageUrl?: string | null;
  titleColor: string;
  textColor: string;
  accentColor: string;
  layoutType: 'Carousel' | 'Grid';
  showViewAll: boolean;
  viewAllLabel: string;
};

export type Collection = {
  slug: string;
  title: string;
  description?: string;
  badgeText?: string;
  style: Style;
  countdownEndsAtUtc?: string;
  totalProducts: number;
  totalPages: number;
  products: Product[];
};

function readCollection(value: unknown): Collection {
  const row = value as Omit<Collection, 'products'> & { products: Row[] };
  if (!row || typeof row.title !== 'string' || typeof row.slug !== 'string' ||
      !Array.isArray(row.products) || !Number.isSafeInteger(row.totalPages) || !row.style ||
      ![row.style.backgroundColor, row.style.titleColor, row.style.textColor, row.style.accentColor].every(
        color => typeof color === 'string' && /^#[\da-f]{6}$/i.test(color))) {
    throw new Error('Invalid collection response');
  }
  return {
    ...row,
    style: { ...row.style, backgroundImageUrl: imageUrl(row.style.backgroundImageUrl) },
    products: row.products.flatMap(card => {
      const product = toProduct(card);
      if (!product) return [];
      const variantId = String(card.representativeVariant?.id ?? '');
      const simpleCartVariant = card.representativeVariant?.options?.length === 0 && product.live?.available && /^[1-9]\d*$/.test(variantId);
      return [{ ...product, ...(simpleCartVariant && { simpleCartVariantId: variantId }), collectionVariantId: /^[1-9]\d*$/.test(variantId) ? variantId : undefined }];
    }),
  };
}

const endpoint = '/v1/storefront/collections';

export async function listCollections(placement: Placement, targetId?: string) {
  const query = new URLSearchParams({ placement });
  if (targetId) query.set('targetId', targetId);
  const result = await callLeeoApi(endpoint + '?' + query);
  if (!Array.isArray(result)) throw new Error('Invalid collections response');
  return result.map(readCollection);
}

export async function getCollection(slug: string, page: number) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  try {
    return readCollection(await callLeeoApi(endpoint + '/' + slug + '/products?page=' + page));
  } catch (error) {
    if (error instanceof LeeoApiError && error.status === 404) return null;
    throw error;
  }
}

export async function purchaseSuggestions(placement: 'Cart' | 'Checkout') {
  const collections = await listCollections(placement);
  if (collections.some(row => row.products.length)) return collections;
  return listCollections(placement === 'Cart' ? 'Checkout' : 'Cart');
}
