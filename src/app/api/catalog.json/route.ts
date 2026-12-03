import { PRODUCTS } from '@/lib/catalog/preview';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({ mode: 'preview', products: PRODUCTS });
}
