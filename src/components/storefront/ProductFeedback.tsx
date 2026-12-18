'use client';

import { useFormValidation } from '@/components/useFormValidation';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Stars } from '@/components/ui';
import { PendingLabel, Skeleton, SkeletonGroup } from '@/components/Skeleton';
import { toFa } from '@/lib/format';
import type { Review, QuestionPage } from '@/lib/catalog/product-feedback';

const endpoint = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/product-feedback/';
const emptyMessage = { review: 'هنوز نظری منتشر نشده.', question: 'هنوز پرسشی منتشر نشده.' };

export function ProductFeedback({ kind, product, slug, href, reviews }: {
  kind: 'review' | 'question'; product: string; slug: string; href: string; reviews: Review[] | null;
}) {
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const [questions, setQuestions] = useState<QuestionPage | null>();
  const validation = useFormValidation();
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [login, setLogin] = useState(false);
  const busy = useRef(false);
  const requestId = useRef('');

  useEffect(() => {
    if (kind !== 'question') return;
    const controller = new AbortController();
    fetch(endpoint + '?' + new URLSearchParams({ product, page: String(page) }), { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('questions');
      const data = await response.json() as QuestionPage;
      if (!Array.isArray(data.items)) throw new Error('questions');
      if (!controller.signal.aborted) setQuestions(data);
    }).catch(() => { if (!controller.signal.aborted) setQuestions(null); });
    return () => controller.abort();
  }, [kind, page, product, retry]);

  return <section className="space-y-4">
    {kind === 'review' ? (
      reviews === null ? <p role="status">دریافت نظرات ممکن نشد.</p> :
      !reviews.length ? <p>{emptyMessage.review}</p> :
      reviews.map((item, index) => <article key={index} className="space-y-2 rounded-xl border border-gray-100 p-4">
        <div className="flex items-center gap-2" aria-label={toFa(item.rating) + ' از ۵'}>
          <Stars value={item.rating} className="size-4" /><span>{toFa(item.rating)} از ۵</span>
        </div>
        <p className="whitespace-pre-wrap break-words text-sm text-gray-700">{item.text}</p>
      </article>)
    ) : questions === undefined ? <SkeletonGroup label="در حال دریافت پرسش‌ها">
      <div className="space-y-2 rounded-xl border border-gray-100 p-4">
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-8 w-full" />
      </div>
    </SkeletonGroup>
      : questions === null ? <p role="status">دریافت پرسش‌ها ممکن نشد. <button className="underline" onClick={() => { setQuestions(undefined); setRetry(value => value + 1); }}>تلاش دوباره</button></p>
      : <>
        {!questions.items.length && <p>{emptyMessage.question}</p>}
        {questions.items.map(item => <article key={item.id} className="space-y-2 rounded-xl border border-gray-100 p-4 text-sm">
          <h3 className="whitespace-pre-wrap break-words font-bold">{item.text}</h3>
          {item.answer ? <p className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-3 text-gray-700">پاسخ فروشگاه: {item.answer}</p>
            : <p className="text-xs text-gray-500">در انتظار پاسخ فروشگاه</p>}
        </article>)}
        {(page > 1 || questions.total > page * 20) && <div className="flex gap-4 text-sm">
          <button disabled={page <= 1} className="underline disabled:opacity-50" onClick={() => { setQuestions(undefined); setPage(value => value - 1); }}>صفحه قبل</button>
          <button disabled={questions.total <= page * 20} className="underline disabled:opacity-50" onClick={() => { setQuestions(undefined); setPage(value => value + 1); }}>صفحه بعد</button>
        </div>}
      </>}
    <form noValidate className="space-y-3 rounded-xl border border-gray-200 p-4" onSubmit={async event => {
      event.preventDefault();
      if (!validation.validate(event)) return;
      if (busy.current || !text.trim()) return;
      busy.current = true;
      setPending(true);
      setMessage('');
      setLogin(false);
      if (kind === 'question' && !requestId.current) requestId.current = crypto.randomUUID();
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind, product, slug, text, rating, requestId: requestId.current }) });
        if (response.status === 401) { setLogin(true); return; }
        if (response.status === 429) { setMessage('تعداد ارسال‌ها زیاد است. کمی بعد دوباره تلاش کنید.'); return; }
        const data = await response.json();
        if (!response.ok || (kind === 'review' ? data.isSuccess !== true : typeof data.id !== 'string')) throw new Error('feedback');
        setText('');
        requestId.current = '';
        setMessage(kind === 'review' ? 'نظر ثبت شد و در انتظار تأیید است.' : 'پرسش ثبت شد و پس از بررسی منتشر می‌شود.');
      } catch { setMessage('ثبت انجام نشد. متن را بررسی کنید و دوباره تلاش کنید.'); }
      finally { busy.current = false; setPending(false); }
    }}>
      {kind === 'review' && <label className="flex items-center gap-2 text-sm font-bold">امتیاز
        <select value={rating} onChange={event => setRating(Number(event.target.value))} className="rounded border px-2 py-1">
          {[5, 4, 3, 2, 1].map(score => <option key={score} value={score}>{toFa(score)} از ۵</option>)}
        </select>
      </label>}
      <label className="block text-sm font-bold">{kind === 'review' ? 'نظر شما' : 'پرسش شما'}
        <textarea {...validation.field('feedback', kind === 'review' ? 'نظر خود' : 'پرسش خود')} required maxLength={1000} rows={4} value={text} onChange={event => { setText(event.target.value); requestId.current = ''; }}
          className="mt-2 block w-full rounded-xl border border-gray-200 p-3 font-normal" disabled={pending} />
        {validation.error('feedback')}
      </label>
      <button disabled={pending} aria-busy={pending} className="rounded-xl bg-[#a33e3c] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">
        <PendingLabel pending={pending} label="در حال ارسال">{kind === 'review' ? 'ثبت نظر' : 'ثبت پرسش'}</PendingLabel>
      </button>
      {login && <p role="status"><Link className="text-[#a33e3c] underline" href={'/authentication/?' + new URLSearchParams({ next: href })}>برای ثبت وارد حساب شوید.</Link></p>}
      {message && <p role="status" className="text-sm">{message}</p>}
    </form>
  </section>;
}
