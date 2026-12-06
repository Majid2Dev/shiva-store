import { listProducts } from '@/lib/catalog/live';

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const filters = new URLSearchParams({ pageSize: '6' });
  for (const key of ['page', 'categoryId', 'descendants', 'search', 'sort', 'minPrice', 'maxPrice', 'inStock', 'facets', 'brandIds', 'variantOptions', 'specOptions', 'booleans', 'numbers']) {
    const value = query.get(key);
    if (value) filters.set(key, value);
  }

  try {
    return Response.json(await listProducts(filters), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ message: 'دریافت محصولات ممکن نشد.' }, { status: 503 });
  }
}
