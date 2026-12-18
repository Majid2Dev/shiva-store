import 'server-only';

import { callLeeoApi, leeoApiOrigin, LeeoApiError } from '@/api/callLeeoApi';
import type { CatalogFacet } from './facets';
import type { Product } from './preview';
import { readOfferEnd } from './offer-end';

type Option = { attributeId: string | number; optionId: string | number; attributeCode: string; attributeLabel: string; optionCode: string; optionLabel: string };
type Purchase = {
  currency: string; unitPrice: string | null; available: boolean; lowStockQuantity?: number | null;
  discount?: { originalUnitPrice: string; percentage: number; expiresAtUtc: string } | null;
};
type Variant = { id: string | number; sku: string; options: Option[]; purchase?: Purchase | null };
export type Row = {
  productId: string | number; slug: string; name: string; categoryName: string; brandName?: string;
  mainImage?: string | null; shortDescription?: string | null; representativeVariant?: Variant | null;
  colors?: { name: string; hex: string }[];
  badges?: string[];
  rating?: number | null;
  reviewCount?: number;
  retail?: { currency: string; minPrice: string | null; inStock: boolean };
};
type Detail = Omit<Row, 'mainImage'> & {
  mainImage?: { imageUrl: string } | null;
  images: { imageUrl: string }[];
  description?: string | null;
  variants: Variant[];
  categorySlug?: string;
  specifications?: { displayName: string; unit?: string; textValue?: string; decimalValue?: string | number; boolValue?: boolean; optionLabel?: string }[];
  productReference?: string;
  datasheet?: { downloadUrl?: string } | null;
  hasMore: boolean;
  nextAfterVariantId: string | number | null;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function imageUrl(value?: string | null) {
  if (!value || !URL.canParse(value, leeoApiOrigin())) return;
  const url = new URL(value, leeoApiOrigin());
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return;
  if (new URL(leeoApiOrigin()).protocol === 'https:') url.protocol = 'https:';
  return url.href;
}

function amount(value: unknown) {
  return typeof value === 'string' && /^[0-9]{1,18}$/.test(value) ? value : undefined;
}

function options(variant?: Variant | null) {
  return variant?.options ?? [];
}

function swatch(option: Option) {
  const match = /^hex[-_]?([\da-f]{6})$/i.exec(option.optionCode);
  return match ? { name: option.optionLabel, hex: '#' + match[1] } : null;
}

export function toProduct(row: Row): Product | null {
  const id = Number(row.productId);
  if (!Number.isSafeInteger(id) || id < 1 || typeof row.name !== 'string' || typeof row.slug !== 'string') return null;
  const variant = row.representativeVariant;
  const offer = variant?.purchase;
  const priceIrr = offer?.currency === 'IRR' ? amount(offer.unitPrice) : row.retail?.currency === 'IRR' ? amount(row.retail.minPrice) : undefined;
  const discount = offer?.discount;
  const originalIrr = priceIrr && discount && offer?.currency === 'IRR' && discount.percentage > 0 ? amount(discount.originalUnitPrice) : undefined;
  const offerEnd = discount?.expiresAtUtc ? readOfferEnd(discount.expiresAtUtc) : undefined;
  const hasDiscount = Boolean(originalIrr && priceIrr && BigInt(originalIrr) > BigInt(priceIrr) &&
    Number.isInteger(discount?.percentage) && discount!.percentage <= 100);
  const expired = hasDiscount && offerEnd !== undefined && offerEnd <= Date.now();
  const discounted = hasDiscount && !expired;
  const available = offer?.available ?? row.retail?.inStock ?? false;
  const colors = row.colors?.filter(color => /^#[0-9a-f]{6}$/i.test(color.hex)) ?? options(variant).flatMap(option => {
    const color = swatch(option);
    return color ? [color] : [];
  });
  return {
    id, slug: row.slug, name: row.name, brand: row.brandName ?? '',
    code: variant?.sku ?? '', cat: row.categoryName, group: row.categoryName,
    collectionVariantId: discounted && /^[1-9][0-9]*$/.test(String(variant?.id)) ? String(variant?.id) : undefined,
    price: 0, discount: discounted ? discount!.percentage : 0,
    stock: available ? offer?.lowStockQuantity ?? 0 : 0,
    rating: typeof row.rating === 'number' && row.rating >= 1 && row.rating <= 5 ? row.rating : 0,
    reviews: Number.isSafeInteger(row.reviewCount) && row.reviewCount! > 0 ? row.reviewCount! : 0,
    badges: row.badges?.filter(code => code === 'new' || code === 'best'),
    img: imageUrl(row.mainImage) ?? basePath + '/product-placeholder.svg',
    colors, sizes: [], material: '', season: '', desc: row.shortDescription ?? '',
    live: { available,
      variantId: offer?.currency === 'IRR' && /^[1-9]\d*$/.test(String(variant?.id)) ? String(variant?.id) : undefined,
      selection: options(variant).map(o => o.optionLabel).filter(Boolean).join(' · '),
      priceIrr: expired ? undefined : priceIrr, originalIrr: discounted ? originalIrr : undefined,
      offerEnd: discounted ? offerEnd : undefined },
  };
}

export async function listProducts(query: URLSearchParams, includeLegacyColors = false) {
  const payload = await callLeeoApi('/v1/catalog/products?' + query, {
    headers: { Accept: 'application/json' },
  }) as { items?: Row[]; totalItems?: number; totalPages?: number; facets?: CatalogFacet[] } | null;
  if (!Array.isArray(payload?.items) || !Number.isSafeInteger(payload.totalItems) || !Number.isSafeInteger(payload.totalPages)) {
    throw new Error('Invalid product catalog response');
  }
  const rows = payload.items;
  const products: Product[] = [];
  for (let index = 0; index < rows.length; index += 4) {
    const batch = await Promise.all(rows.slice(index, index + 4).map(async row => {
      const product = toProduct(row);
      if (!product || !includeLegacyColors || Array.isArray(row.colors)) return product;

      // Older API deployments expose colors and purchase details only on the SKU response.
      const detail = await readProduct(String(product.id)).catch(() => null);
      if (!detail) return product;
      const variants = detail.variants.map(item => item.product);
      const colors = [...new Map(variants.flatMap(item => item.colors).map(color => [color.hex.toLowerCase(), color])).values()];
      const representative = variants.reduce<Product | undefined>((best, item) => {
        if (!best) return item;
        if (item.live?.available !== best.live?.available) return item.live?.available ? item : best;
        const candidate = item.live?.priceIrr;
        const current = best.live?.priceIrr;
        return candidate !== undefined && (current === undefined || BigInt(candidate) < BigInt(current)) ? item : best;
      }, undefined);
      return {
        ...product, colors,
        ...(representative && { code: representative.code, live: representative.live,
          stock: representative.stock, discount: representative.discount, collectionVariantId: representative.collectionVariantId }),
      };
    }));
    for (const product of batch) if (product) products.push(product);
  }
  return { products, totalItems: payload.totalItems!, totalPages: payload.totalPages!, ...(query.get('facets') === 'true' && { facets: payload.facets ?? [] }) };
}

export async function readProductBySlug(slug: string) {
  const result = await callLeeoApi('/v1/Product/ProductDetailsBySlug?' + new URLSearchParams({ slug })) as {
    isSuccess?: boolean; data?: { id?: number | string };
  };
  if (!result?.isSuccess || !result.data?.id) return null;
  if (typeof result.data.id === 'number' && !Number.isSafeInteger(result.data.id)) throw new Error('Invalid product ID');
  return readProduct(String(result.data.id));
}

export async function readProduct(id: string) {
  if (!/^[1-9][0-9]*$/.test(id)) return null;
  const path = '/v1/catalog/products/' + id + '/details?limit=50&afterVariantId=';
  const variants: Variant[] = [];
  let cursor = '0';
  let detail: Detail | undefined;
  const signal = AbortSignal.timeout(8000);
  try {
    while (true) {
      const current = await callLeeoApi(path + cursor, { signal }) as Detail;
      if (!current || !Array.isArray(current.images) || !Array.isArray(current.variants)) throw new Error('Invalid product details');
      detail ??= current;
      variants.push(...current.variants);
      if (!current.hasMore) break;
      const next = String(current.nextAfterVariantId);
      if (!/^[1-9][0-9]*$/.test(next) || BigInt(next) <= BigInt(cursor)) throw new Error('Invalid variant cursor');
      cursor = next;
    }
  } catch (error) {
    if (error instanceof LeeoApiError && error.status === 404) return null;
    throw error;
  }

  const row = { ...detail, mainImage: detail.mainImage?.imageUrl, shortDescription: detail.description };
  const product = toProduct(row);
  if (!product) return null;
  const photos = detail.images.flatMap(item => {
    const image = imageUrl(item.imageUrl);
    return image ? [image] : [];
  });
  return { product: { ...product, gallery: [...new Set([product.img, ...photos])] },
    categorySlug: detail.categorySlug,
    productReference: typeof detail.productReference === 'string' && /^LOC\/[0-9]{6,}$/.test(detail.productReference) ? detail.productReference : 'LOC/' + id.padStart(6, '0'),
    datasheetUrl: imageUrl(detail.datasheet?.downloadUrl),
    specifications: (detail.specifications ?? []).flatMap(spec => {
      const value = spec.optionLabel ?? spec.textValue ?? spec.decimalValue ??
        (typeof spec.boolValue === 'boolean' ? spec.boolValue ? 'بله' : 'خیر' : null);
      return value !== null && value !== '' ? [{ label: spec.displayName, value: String(value) + (spec.unit ? ' ' + spec.unit : '') }] : [];
    }),
    variants: variants.flatMap(variant => {
      const card = toProduct({ ...row, representativeVariant: variant });
      return card ? [{ id: String(variant.id), product: card, options: options(variant).map(option => ({ ...option, hex: swatch(option)?.hex })) }] : [];
    }) };
}
