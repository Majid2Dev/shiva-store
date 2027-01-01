import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'مجله مد | Leeo', robots: { index: false, follow: false } };

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-black text-gray-800">مجله مد Leeo</h1>
      <p className="mt-3 text-sm leading-7 text-gray-500">به‌زودی</p>
    </section>
  );
}
