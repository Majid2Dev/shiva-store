import { cookies } from 'next/headers';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';

const id = value => typeof value === 'string' && /^[1-9][0-9]{0,18}$/.test(value) && BigInt(value) <= BigInt('9223372036854775807');
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
async function forward(path, init) {
  try { return reply(await callLeeoApi(path, init)); }
  catch (error) { return reply({}, error instanceof LeeoApiError ? error.status : 503); }
}
export async function GET(request) {
  const query = new URL(request.url).searchParams;
  const product = query.get('product');
  const page = query.get('page') ?? '1';
  if (!id(product) || !/^[1-9][0-9]{0,3}$/.test(page)) return reply({}, 400);
  return forward('/v1/catalog/products/' + product + '/questions?page=' + page + '&pageSize=20');
}
export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json') || request.headers.get('sec-fetch-site') === 'cross-site') return reply({}, 400);
  const token = (await cookies()).get('leeo_access')?.value;
  if (!token) return reply({}, 401);
  const input = await request.json().catch(() => null);
  const value = typeof input?.text === 'string' ? input.text.trim() : '';
  if (!value || value.length > 1000) return reply({}, 400);
  const init = { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } };
  if (input.kind === 'review' && typeof input.slug === 'string' && input.slug.length <= 200 &&
      Number.isInteger(input.rating) && input.rating >= 1 && input.rating <= 5) {
    return forward('/v1/Comment/CreateUserComment?' + new URLSearchParams({ text: value, productSlug: input.slug, rating: String(input.rating) }), init);
  }
  if (input.kind === 'question' && id(input.product) && typeof input.requestId === 'string' &&
      /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(input.requestId)) {
    return forward('/v1/catalog/products/' + input.product + '/questions', { ...init, body: JSON.stringify({ requestId: input.requestId, text: value }) });
  }
  return reply({}, 400);
}
