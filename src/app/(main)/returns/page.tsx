import Link from 'next/link';

export const metadata = { title: 'رویه مرجوعی', alternates: { canonical: '/returns/' } };

export default function ReturnsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e06d69]" /> راهنمای خرید
      </span>
      <h1 className="text-2xl font-black leading-[1.5] text-gray-800 md:text-4xl md:leading-[1.4]">
        رویه مرجوعی در <span className="text-[#e06d69]">Leeo</span>
      </h1>
      <p className="mt-5 text-[13px] leading-8 text-gray-600">
        شرایط و روند مرجوعی به‌زودی اعلام می‌شود. برای پرسش درباره سفارش، با پشتیبانی Leeo در تماس باشید.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/contact" className="rounded-xl bg-[#e06d69] px-5 py-3 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
          تماس با ما
        </Link>
      </div>
    </section>
  );
}
