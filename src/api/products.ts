import { productHref } from '@/lib/product-href';
import { listProducts, readProduct } from '@/lib/catalog/live';

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const filters = new URLSearchParams({ pageSize: '6' });
  for (const key of ['page', 'onSale', 'categoryId', 'descendants', 'search', 'sort', 'minPrice', 'maxPrice', 'inStock', 'facets', 'brandIds', 'variantOptions', 'specOptions', 'booleans', 'numbers']) {
    const value = query.get(key);
    if (value) filters.set(key, value);
  }

  try {
    const id = query.get('id');
    if (id !== null) {
      const detail = await readProduct(id);
      if (!detail) return Response.json(null, { status: 404 });
      const { product } = detail;
      return Response.json({
        name: product.name, image: product.gallery[0], price: product.live?.priceIrr,
        href: productHref(product, product.live?.variantId),
      }, { headers: { 'Cache-Control': 'no-store' } });
    }
    return Response.json(await listProducts(filters), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ message: 'دریافت محصولات ممکن نشد.' }, { status: 503 });
  }
}
