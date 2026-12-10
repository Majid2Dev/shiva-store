import 'server-only';
import { callLeeoApi } from '@/api/callLeeoApi';

export type Review = { text: string; rating: number };
export type QuestionPage = { items: { id: string; text: string; answer?: string }[]; page: number; total: number };

export async function readProductFeedback(id: number, slug: string) {
  const request = (path: string) => callLeeoApi(path, { signal: AbortSignal.timeout(2500) }).catch(() => null);
  const [detail, content] = await Promise.all([
    request('/v1/Product/ProductDetailsBySlug?' + new URLSearchParams({ slug })),
    request('/v1/catalog/products/' + id + '/content'),
  ]) as [
    { isSuccess?: boolean; data?: { comments?: { commentText: string; rate: number }[] } } | null,
    { faq?: { heading: string; body: string }[] } | null,
  ];
  return {
    reviews: detail?.isSuccess && Array.isArray(detail.data?.comments) ? detail.data.comments.flatMap(item =>
      typeof item?.commentText === 'string' && Number.isInteger(item.rate) && item.rate >= 1 && item.rate <= 5
        ? [{ text: item.commentText, rating: item.rate }] : []) : null,
    faq: Array.isArray(content?.faq) ? content.faq.flatMap(item =>
      typeof item?.heading === 'string' && item.heading.trim() && typeof item.body === 'string' && item.body.trim()
        ? [{ q: item.heading, a: item.body }] : []) : [],
  };
}
