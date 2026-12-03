'use client';

import { useState } from 'react';
import Link from 'next/link';
import { POSTS } from '@/lib/data';
import { toFa } from '@/lib/format';
import { ChevronLeft, Clock, Mail, Search, Star } from '@/components/Icons';

const CATS = ['همه', 'مد و استایل', 'راهنمای خرید', 'پارچه‌شناسی', 'آموزش', 'پشت صحنه', 'اخبار'];

export default function BlogPage() {
  const [cat, setCat] = useState('همه');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(6);

  const list = POSTS.filter((p) => (cat === 'همه' || p.category === cat) && (!q || p.title.includes(q) || p.excerpt.includes(q)));
  const popular = [...POSTS].sort((a, b) => b.views - a.views).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <nav className="mb-3 flex items-center gap-1.5 text-[10px] text-gray-400">
            <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-gray-600">مجله مد فروشگاه لیو</span>
          </nav>
          <h1 className="text-2xl font-black text-gray-800 md:text-3xl">
            مجله مد <span className="text-[#e06d69]">فروشگاه لیو</span>
          </h1>
          <p className="mt-2 max-w-lg text-[12px] leading-7 text-gray-500">
            هر هفته درباره استایل، پارچه، سایزبندی و نگهداری لباس می‌نویسیم؛ بدون کلیشه، با تجربه واقعی.
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در مقالات…"
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
          />
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* دسته‌ها */}
      <div className="mb-5 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCat(c);
              setShown(6);
            }}
            className={`rounded-full px-3.5 py-2 text-[11px] font-bold transition-colors ${
              cat === c ? 'bg-[#1d2d4f] text-white' : 'bg-white text-gray-600 hover:text-[#e06d69]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* لیست */}
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            {list.slice(0, shown).map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/60"
              >
                <div className="relative overflow-hidden">
                  <img src={p.img} alt={p.title} className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold text-[#e06d69] shadow-sm">
                    {p.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 text-[13px] font-bold leading-6 text-gray-800 group-hover:text-[#e06d69]">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[10px] leading-5 text-gray-500">{p.excerpt}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-gray-50 pt-3 text-[9px] text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold text-white"
                        style={{ background: p.avatarTone }}
                      >
                        {p.initial}
                      </span>
                      {p.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <span>{toFa((p.views / 1000).toFixed(1))}k</span>
                      <span className="flex items-center gap-0.5">
                        <Clock className="h-2.5 w-2.5" /> {toFa(p.readTime)}
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {list.length === 0 && (
            <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
              <p className="text-sm font-bold text-gray-700">مقاله‌ای با این عبارت پیدا نشد</p>
            </div>
          )}

          {shown < list.length && (
            <div className="mt-6 flex flex-col items-center gap-2">
              <button
                onClick={() => setShown((v) => v + 4)}
                className="rounded-full bg-white px-5 py-2.5 text-[11px] font-bold text-gray-600 shadow-sm"
              >
                نمایش مطالب بیشتر
              </button>
              <p className="text-[9px] text-gray-400">نمایش {toFa(Math.min(shown, list.length))} از {toFa(list.length)} مطلب</p>
            </div>
          )}
        </div>

        {/* سایدبار */}
        <aside className="space-y-3">
          <div className="rounded-2xl bg-gradient-to-l from-[#e06d69] to-[#c94459] p-5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
              <Mail className="h-4 w-4" />
            </span>
            <h3 className="mt-3 text-[13px] font-black">خبرنامه مجله مد</h3>
            <p className="mt-1.5 text-[10px] leading-5 text-white/80">هر هفته یک مقاله تازه در ایمیلت؛ به‌علاوه کد تخفیف‌های ویژه.</p>
            <input
              placeholder="ایمیل شما"
              className="mt-3 w-full rounded-lg border-0 px-3 py-2 text-[10px] text-gray-700 outline-none"
            />
            <button className="mt-2 w-full rounded-lg bg-white py-2 text-[10px] font-bold text-[#e06d69]">عضویت</button>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center gap-1.5 text-[12px] font-extrabold text-gray-800">
              <Star className="h-3.5 w-3.5 text-[#e06d69]" /> پرمخاطب‌ترین‌ها
            </h3>
            <ul className="space-y-3">
              {popular.map((p, i) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group flex items-center gap-2.5">
                    <span className="w-3 text-[10px] font-black text-gray-300">{toFa(i + 1)}</span>
                    <img src={p.img} alt="" className="h-12 w-11 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[10px] font-bold leading-5 text-gray-700 group-hover:text-[#e06d69]">{p.title}</p>
                      <p className="mt-0.5 text-[8px] text-gray-400">{p.date}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="text-[12px] font-extrabold text-gray-800">دسته‌بندی‌ها</h3>
            <ul className="mt-2 space-y-1">
              {['مد و استایل', 'راهنمای خرید', 'پارچه‌شناسی', 'آموزش', 'پشت صحنه', 'اخبار'].map((c) => (
                <li key={c}>
                  <button
                    onClick={() => setCat(c)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-[10px] text-gray-600 hover:bg-[#e06d69]/5 hover:text-[#e06d69]"
                  >
                    {c}
                    <span className="text-[9px] text-gray-300">{toFa(POSTS.filter((p) => p.category === c).length)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
