import { getCategories } from '@/lib/categories-server';

export async function GET() {
  const headers = { 'Cache-Control': 'no-store' };
  try {
    return Response.json({ items: await getCategories() }, { headers });
  } catch {
    return Response.json({ message: 'دریافت دسته‌بندی‌ها ممکن نشد.' }, { status: 503, headers });
  }
}
