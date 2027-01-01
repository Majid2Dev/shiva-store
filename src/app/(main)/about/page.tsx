import Link from 'next/link';
import { CONTACT } from '@/lib/brand';

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" /> درباره Leeo
      </span>
      <h1 className="text-2xl font-black leading-[1.5] text-gray-800 md:text-4xl md:leading-[1.4]">
        درباره <span className="text-[#e06d69]">Leeo</span>
      </h1>
      <p className="mt-5 text-[13px] leading-8 text-gray-600">
        Leeo فروشگاه آنلاین پوشاک زنانه و مردانه است. کالکشن‌های جدید Leeo به‌زودی از طریق همین سایت عرضه می‌شوند.
        برای اطلاع از زمان افتتاحیه و مشاهده تازه‌ترین کالکشن‌ها، Leeo را در اینستاگرام، بله و روبیکا دنبال کنید.
      </p>
      <p className="mt-3 text-[13px] leading-8 text-gray-600">{CONTACT.address}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="rounded-xl bg-[#e06d69] px-5 py-3 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
          اینستاگرام {CONTACT.instagramId}
        </a>
        <a href={CONTACT.bale} target="_blank" rel="noreferrer" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-[11px] font-bold text-gray-700">
          بله
        </a>
        <a href={CONTACT.rubika} target="_blank" rel="noreferrer" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-[11px] font-bold text-gray-700">
          روبیکا
        </a>
        <Link href="/contact" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-[11px] font-bold text-gray-700">
          تماس با ما
        </Link>
      </div>
    </section>
  );
}
