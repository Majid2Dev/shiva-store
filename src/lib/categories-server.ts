import 'server-only';
import type {} from 'react/canary';
import { cache } from 'react';

import { imageUrl } from '@/lib/catalog/live';
import { callLeeoApi } from '@/api/callLeeoApi';
import { visibleCategories, type StoreCategory } from '@/lib/categories';

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function categoryId(value: unknown): string | null {
  if (typeof value === 'number' && !Number.isSafeInteger(value)) return null;
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  return /^[1-9][0-9]*$/.test(String(value)) ? String(value) : null;
}

export type CategoryPictures = { desktop?: string; mobile?: string };

export async function getCategoryPictures() {
  const result = await callLeeoApi('/v1/Category/GetCategoryHome', { signal: AbortSignal.timeout(1500) }).catch(() => null);
  const pictures = new Map<string, CategoryPictures>();
  if (!record(result) || result.isSuccess !== true || !Array.isArray(result.data)) return pictures;

  for (const row of result.data) {
    if (!record(row) || typeof row.slug !== 'string') continue;
    const desktop = typeof row.desktopPicture === 'string' ? imageUrl(row.desktopPicture) : undefined;
    const mobile = typeof row.mobilePicture === 'string' ? imageUrl(row.mobilePicture) : undefined;
    if (desktop || mobile) pictures.set(row.slug, { desktop, mobile });
  }
  return pictures;
}

export const getCategories = cache(async (): Promise<StoreCategory[]> => {
  const signal = AbortSignal.timeout(6000);
  const items = new Map<string, StoreCategory>();
  let afterId = '0';

  while (true) {
    const payload = await callLeeoApi('/v1/catalog/categories?limit=100&afterId=' + afterId, {
      headers: { Accept: 'application/json' },
      signal,
    });
    if (!record(payload) || !Array.isArray(payload.items) || typeof payload.hasMore !== 'boolean') {
      throw new Error('Invalid category list');
    }

    for (const row of payload.items) {
      if (!record(row)) throw new Error('Invalid category');
      const id = categoryId(row.id);
      const parentId = row.parentId == null ? null : categoryId(row.parentId);
      if (!id || (row.parentId != null && !parentId) || typeof row.name !== 'string' || !row.name.trim() ||
          typeof row.slug !== 'string' || !row.slug.trim() || typeof row.displayOrder !== 'number' ||
          !Number.isSafeInteger(row.displayOrder)) {
        throw new Error('Invalid category');
      }
      items.set(id, { id, parentId, name: row.name.trim(), slug: row.slug, displayOrder: row.displayOrder });
    }

    if (!payload.hasMore) break;
    const cursor = categoryId(payload.nextAfterId);
    if (!cursor || BigInt(cursor) <= BigInt(afterId)) throw new Error('Invalid category cursor');
    afterId = cursor;
  }

  return visibleCategories([...items.values()].sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name, 'fa')));
});
