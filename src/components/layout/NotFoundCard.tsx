import Link from 'next/link';
import { ChevronLeft, Phone, Search } from '@/components/Icons';

export function NotFoundCard() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <div className="rounded-[36px] border border-gray-100 bg-white p-6 text-center md:p-12">
        <div className="flex items-center justify-center gap-2">
          <span className="text-6xl font-black tracking-tight text-gray-800 md:text-8xl">۴۰۴</span>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e06d69]/10 text-3xl font-black text-[#e06d69] md:h-20 md:w-20 md:text-5xl">
            ؟
          </span>
        </div>

        <h1 className="mt-4 text-xl font-black text-gray-800 md:text-2xl">خطای ۴۰۴ — صفحه پیدا نشد</h1>
        <p className="mt-2 text-[12px] font-bold text-[#e06d69]">این صفحه مثل یک سایز ناموجود، از قفسه‌ها جمع شده!</p>
        <p className="mx-auto mt-3 max-w-md text-[11px] leading-7 text-gray-500">
          آدرسی که وارد کردی وجود ندارد یا محصول مورد نظر از فروشگاه حذف شده است. اما نگران نباش، می‌توانی از همین‌جا
          جستجو کنی یا به فروشگاه برگردی.
        </p>

        <div className="relative mx-auto mt-6 max-w-md">
          <input
            placeholder="دنبال چه محصولی می‌گردی؟"
            className="w-full rounded-full border border-gray-200 bg-[#f7f7f8] py-3 pl-11 pr-4 text-[11px] outline-none focus:border-[#e06d69] focus:bg-white"
          />
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Link href="/" className="rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white shadow-lg shadow-[#e06d69]/25">
            بازگشت به فروشگاه
          </Link>
          <Link href="/products" className="rounded-xl border border-gray-200 px-5 py-2.5 text-[11px] font-bold text-gray-600">
            صفحه قبلی
          </Link>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-[11px] font-bold text-gray-600">شاید دنبال این‌ها بودید:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { t: 'مانتو و پالتو', h: '/category' },
              { t: 'کت جین', h: '/products' },
              { t: 'ست بافت', h: '/products' },
              { t: 'کفش ورزشی', h: '/products' },
              { t: 'تخفیفات امروز', h: '/products?onSale=true' },
              { t: 'کالکشن پاییزه', h: '/home-editorial' },
            ].map((c) => (
              <Link
                key={c.t}
                href={c.h}
                className="rounded-full bg-[#f1f1f4] px-3.5 py-2 text-[10px] font-bold text-gray-600 transition-colors hover:bg-[#e06d69] hover:text-white"
              >
                {c.t}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-gray-100 pt-4 text-[10px] text-gray-400">
          <span>فکر می‌کنید این یک خطاست؟</span>
          <Link href="/contact" className="flex items-center gap-1 font-bold text-[#e06d69]">
            <Phone className="h-3 w-3" /> به پشتیبانی خبر دهید
            <ChevronLeft className="h-2.5 w-2.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
