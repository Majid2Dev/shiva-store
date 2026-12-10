import { Accordion } from '@/components/ui';
import { FAQ } from '@/lib/data';
import { faqSchema } from '@/lib/faq-schema';

export const metadata = { title: 'سوالات متداول', alternates: { canonical: '/faq/' } };

export default function FaqPage() {
  return <section className="mx-auto max-w-3xl space-y-4 px-4 pb-10">
    <h1 className="text-2xl font-black">سوالات متداول فروشگاه لیو</h1>
    <Accordion items={FAQ} numbered />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema(FAQ) }} />
  </section>;
}
