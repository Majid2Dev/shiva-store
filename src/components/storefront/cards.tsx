'use client';

import Link from 'next/link';
import { type Product } from '@/lib/catalog/preview';
import { IMG, type Post } from '@/lib/data';
import { faNum, oldPrice, toFa } from '@/lib/format';
import { useShop } from '@/components/cart/ShopProvider';
import { Badge, Price, Progress, Stars } from '@/components/ui';
import { Bag, ChevronLeft, Heart, HeartFill, Star } from '@/components/Icons';

/* ---------- کارت تازه‌ترین‌ها (خانه کلاسیک) ---------- */
export function ProductCard({ p, showPrice = true }: { p: Product; showPrice?: boolean }) {
  const { wishlist, toggleWish } = useShop();
  const liked = wishlist.includes(p.id);
  const old = oldPrice(p.price, p.discount);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/60">
      <div className="relative">
        <Link href={`/product/${p.slug}`} className="block overflow-hidden">
          <img
            src={p.img}
            alt={p.name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          onClick={() => toggleWish(p.id)}
          aria-label="علاقه‌مندی"
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors ${
            liked ? 'text-[#e06d69]' : 'text-gray-500 hover:text-[#e06d69]'
          }`}
        >
          {liked ? <HeartFill className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
        </button>
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {p.badge && <Badge kind={p.badge} />}
          {p.discount > 0 && (
            <span className="rounded-full bg-[#c94459] px-2.5 py-1 text-[10px] font-bold text-white">
              ٪{toFa(p.discount)} تخفیف
            </span>
          )}
        </div>
        {p.stock <= 4 && p.stock > 0 && (
          <div className="absolute inset-x-0 bottom-0 bg-gray-900/75 py-1.5 text-center text-[10px] font-bold text-white backdrop-blur-sm">
            فقط {toFa(p.stock)} عدد باقی مانده
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3">
        <div className="mb-1.5 flex items-center justify-end gap-1 text-[10px] text-gray-400">
          <span>({toFa(p.reviews)})</span>
          <Stars value={p.rating} className="h-2.5 w-2.5" />
        </div>
        <Link href={`/product/${p.slug}`} className="line-clamp-1 text-[13px] font-bold text-gray-800 transition-colors hover:text-[#e06d69]">
          {p.name}
        </Link>
        <span className="mt-0.5 text-[10px] text-gray-400">کد {p.code}</span>

        {showPrice && (
          <div className="mt-auto flex items-end justify-between pt-2">
            <div className="flex items-center gap-1">
              {p.colors.slice(0, 3).map((c) => (
                <span key={c.hex} className="h-3.5 w-3.5 rounded-full ring-1 ring-gray-200" style={{ background: c.hex }} />
              ))}
              {p.colors.length > 3 && <span className="text-[9px] text-gray-400">+{toFa(p.colors.length - 3)}</span>}
            </div>
            <Price value={p.price} old={old} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- کارت فروشگاه ---------- */
export function ShopCard({ p, view = 'grid' }: { p: Product; view?: 'grid' | 'list' }) {
  const { add, wishlist, toggleWish } = useShop();
  const liked = wishlist.includes(p.id);
  const old = oldPrice(p.price, p.discount);
  const out = p.stock === 0;

  const onAdd = () =>
    add({
      id: p.id,
      name: p.name,
      brand: p.brand,
      code: `کد ${p.code}`,
      size: p.sizes[0],
      color: p.colors[0].name,
      colorHex: p.colors[0].hex,
      price: p.price,
      img: p.img,
    });

  if (view === 'list') {
    return (
      <div className="flex gap-4 overflow-hidden rounded-2xl border border-gray-100 bg-white p-3">
        <Link href={`/product/${p.slug}`} className="relative block w-32 shrink-0 overflow-hidden rounded-xl">
          <img src={p.img} alt={p.name} className="h-40 w-full object-cover" />
          {out && <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-xs font-bold text-gray-600">ناموجود</span>}
        </Link>
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#e06d69]">{p.brand}</span>
            <div className="flex items-center gap-1 text-[10px] text-gray-400">
              <span>({toFa(p.reviews)})</span>
              <Stars value={p.rating} className="h-2.5 w-2.5" />
            </div>
          </div>
          <Link href={`/product/${p.slug}`} className="mt-1 text-sm font-bold text-gray-800 hover:text-[#e06d69]">
            {p.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-gray-400">{p.desc}</p>
          <div className="mt-auto flex items-center justify-between pt-2">
            <button
              onClick={onAdd}
              disabled={out}
              className="rounded-xl bg-[#e06d69] px-4 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#d45853] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
            >
              افزودن به سبد
            </button>
            <Price value={p.price} old={old} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-lg hover:shadow-gray-200/60">
      <div className="relative overflow-hidden">
        <Link href={`/product/${p.slug}`}>
          <img src={p.img} alt={p.name} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {out && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[1px]">
            <span className="rounded-full bg-gray-800 px-4 py-1.5 text-[11px] font-bold text-white">ناموجود</span>
          </div>
        )}
        <button
          onClick={() => toggleWish(p.id)}
          aria-label="علاقه‌مندی"
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm ${
            liked ? 'text-[#e06d69]' : 'text-gray-500 hover:text-[#e06d69]'
          }`}
        >
          {liked ? <HeartFill className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
        </button>
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {p.badge && <Badge kind={p.badge} />}
          {p.discount > 0 && (
            <span className="rounded-full bg-[#c94459] px-2.5 py-1 text-[10px] font-bold text-white">٪{toFa(p.discount)} تخفیف</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {p.colors.slice(0, 3).map((c) => (
              <span key={c.hex} className="h-3.5 w-3.5 rounded-full ring-1 ring-gray-200" style={{ background: c.hex }} />
            ))}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <span>({toFa(p.reviews)})</span>
            <Stars value={p.rating} className="h-2.5 w-2.5" />
          </div>
        </div>
        <Link href={`/product/${p.slug}`} className="line-clamp-1 text-[13px] font-bold text-gray-800 hover:text-[#e06d69]">
          {p.name}
        </Link>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] text-gray-400">{p.brand}</span>
          <Price value={p.price} old={old} size="sm" />
        </div>
        <button
          onClick={onAdd}
          disabled={out}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#e06d69] py-2.5 text-[11px] font-bold text-white transition-all hover:bg-[#d45853] hover:shadow-lg hover:shadow-[#e06d69]/20 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          <Bag className="h-3.5 w-3.5" />
          {out ? 'ناموجود' : 'افزودن به سبد'}
        </button>
      </div>
    </div>
  );
}

/* ---------- کارت بازار (مگامارکت) ---------- */
export function MarketCard({ p }: { p: Product }) {
  const { add } = useShop();
  const old = oldPrice(p.price, p.discount);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-lg hover:shadow-gray-200/60">
      <div className="relative overflow-hidden">
        <Link href={`/product/${p.slug}`}>
          <img src={p.img} alt={p.name} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {p.discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-[#c94459] px-2 py-1 text-[10px] font-bold text-white">٪{toFa(p.discount)}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wide text-[#e06d69]">{p.brand}</span>
          <span className="flex items-center gap-1 text-[10px] font-bold text-gray-500">
            {toFa(p.rating.toFixed(1))}
            <Star className="h-2.5 w-2.5 text-amber-400" />
          </span>
        </div>
        <Link href={`/product/${p.slug}`} className="mt-1.5 line-clamp-1 text-[13px] font-bold text-gray-800 hover:text-[#e06d69]">
          {p.name}
        </Link>
        <div className="mt-1.5 flex items-center gap-2 text-[9px]">
          {p.stock <= 5 ? (
            <span className="rounded bg-amber-50 px-1.5 py-0.5 font-bold text-amber-600">تنها {toFa(p.stock)} عدد</span>
          ) : (
            <span className="font-bold text-emerald-600">ارسال رایگان</span>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between pt-3">
          <Price value={p.price} old={old} />
          <button
            onClick={() =>
              add({
                id: p.id,
                name: p.name,
                brand: p.brand,
                code: `کد ${p.code}`,
                size: p.sizes[0],
                color: p.colors[0].name,
                colorHex: p.colors[0].hex,
                price: p.price,
                img: p.img,
              })
            }
            className="rounded-lg bg-[#e06d69] px-3 py-1.5 text-[10px] font-bold text-white transition-colors hover:bg-[#d45853]"
          >
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- کارت ادیتوریال (خانه دوم) ---------- */
export function EditorialCard({ p }: { p: Product }) {
  const { add } = useShop();
  const old = oldPrice(p.price, p.discount);
  const sold = Math.min(95, 40 + p.reviews % 50);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl bg-white p-3 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60">
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={`/product/${p.slug}`}>
          <img src={p.img} alt={p.name} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {p.discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-[#e06d69] px-2 py-1 text-[10px] font-bold text-white">٪{toFa(p.discount)}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pt-3">
        <div className="flex items-center justify-between text-[10px] text-gray-400">
          <span>{p.group}</span>
          <span className="flex items-center gap-1 font-bold text-gray-500">
            {toFa(p.rating.toFixed(1))}
            <Star className="h-2.5 w-2.5 text-amber-400" />
          </span>
        </div>
        <Link href={`/product/${p.slug}`} className="mt-1.5 line-clamp-1 text-sm font-bold text-gray-800 hover:text-[#e06d69]">
          {p.name}
        </Link>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {p.colors.slice(0, 3).map((c) => (
              <span key={c.hex} className="h-3 w-3 rounded-full ring-1 ring-gray-200" style={{ background: c.hex }} />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">{p.sizes.length} سایز</span>
        </div>

        <div className="mt-2">
          <p className="mb-1 text-[9px] font-bold text-amber-600">فقط {toFa(Math.max(2, p.stock))} عدد باقی مانده</p>
          <Progress value={sold} tone="amber" />
        </div>

        <div className="mt-3 flex items-end justify-between">
          <button
            onClick={() =>
              add({
                id: p.id,
                name: p.name,
                brand: p.brand,
                code: `کد ${p.code}`,
                size: p.sizes[0],
                color: p.colors[0].name,
                colorHex: p.colors[0].hex,
                price: p.price,
                img: p.img,
              })
            }
            aria-label="افزودن به سبد"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e06d69] text-white transition-all hover:bg-[#d45853] hover:shadow-lg hover:shadow-[#e06d69]/30"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
          <Price value={p.price} old={old} />
        </div>
      </div>
    </div>
  );
}

/* ---------- کارت کوچک افقی ---------- */
export function MiniCard({ p, note }: { p: Product; note?: string }) {
  return (
    <Link
      href={`/product/${p.slug}`}
      className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-2.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <img src={p.img} alt={p.name} className="h-16 w-14 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-[12px] font-bold text-gray-800">{p.name}</p>
        <p className="mt-0.5 text-[10px] text-gray-400">{note ?? `کد ${p.code}`}</p>
        <p className="mt-1 text-[11px] font-extrabold text-[#e06d69]">{faNum(p.price)} تومان</p>
      </div>
    </Link>
  );
}

/* ---------- کارت وبلاگ ---------- */
export function BlogCard({ post, big = false }: { post: Post; big?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/60 ${
        big ? 'md:flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${big ? 'md:w-1/2' : ''}`}>
        <img
          src={post.img}
          alt={post.title}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${big ? 'h-64 md:h-full' : 'h-44'}`}
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#e06d69] shadow-sm">
          {post.category}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-4 ${big ? 'md:justify-center md:p-6' : ''}`}>
        <h3 className={`font-bold text-gray-800 transition-colors group-hover:text-[#e06d69] ${big ? 'text-lg leading-8' : 'line-clamp-2 text-[13px] leading-6'}`}>
          {post.title}
        </h3>
        {big && <p className="mt-2 line-clamp-2 text-[12px] leading-6 text-gray-500">{post.excerpt}</p>}
        <div className="mt-auto flex items-center justify-between pt-3 text-[10px] text-gray-400">
          <span className="flex items-center gap-1.5">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white"
              style={{ background: post.avatarTone }}
            >
              {post.initial}
            </span>
            {post.author}
          </span>
          <span className="flex items-center gap-2">
            <span>{post.date}</span>
            <span>•</span>
            <span>{toFa(post.readTime)} دقیقه</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ---------- بنر برند/اینستاگرام ---------- */
export function InstagramStrip() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { img: IMG.ig1, l: '۲,۳۴۰', c: '۴۸' },
        { img: IMG.ig2, l: '۱,۸۷۵', c: '۳۲' },
        { img: IMG.ig3, l: '۳,۱۲۰', c: '۶۷' },
        { img: IMG.ig4, l: '۹۸۰', c: '۲۱' },
      ].map((i) => (
        <div key={i.img} className="group relative overflow-hidden rounded-2xl">
          <img src={i.img} alt="" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 text-[11px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
            <span>♥ {i.l}</span>
            <span>💬 {i.c}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-xs font-bold text-[#e06d69]">
      {children}
      <ChevronLeft className="h-3 w-3" />
    </Link>
  );
}
