import { PRODUCTS } from '@/lib/catalog/preview';

export const dynamic = 'force-static';

export function GET() {
  if (process.env.GITHUB_PAGES !== '1') return new Response(null, { status: 404 });
  return Response.json({ mode: 'preview', products: PRODUCTS });
}
