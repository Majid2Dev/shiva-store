'use client';

import { maxCartQuantity, useGuestCart } from '@/components/cart/GuestCart';
import Link from 'next/link';
import { productHref } from '@/lib/product-href';
import { useOfferExpiry } from '@/lib/catalog/use-offer-expiry';
import { type Product } from '@/lib/catalog/preview';
import { IMG, type Post } from '@/lib/data';
import { faNum, formatRetailToman, oldPrice, toFa } from '@/lib/format';
import { useShop } from '@/components/cart/ShopProvider';
import { Badge, Price, Progress, Stars } from '@/components/ui';
import { Bag, ChevronLeft, Heart, HeartFill, Plus, Star } from '@/components/Icons';

export function QuickBuy({ p }: { p: Product }) {
  const cart = useGuestCart();
  const { notify } = useShop();
  const live = p.live;
  const expired = useOfferExpiry(live?.offerEnd);
  const id = live?.variantId;
  const lines = cart.lines.filter(line => line.productId === String(p.id));
  const limit = Math.min(maxCartQuantity, p.stock || maxCartQuantity);
  const disabled = !cart.ready || !live?.available || !id || !live.priceIrr || expired;

  function updateQuantity(variantId: string, value: number) {
    try {
      cart.quantity(variantId, value);
    } catch {
      notify('ذخیرهٔ سبد خرید ممکن نشد.');
    }
  }

  if (lines.length) return <div className="mt-2 w-full space-y-1">
    {lines.length > 1 && <p className="text-xs font-bold text-gray-700">
      مجموع در سبد: {toFa(lines.reduce((sum, line) => sum + line.quantity, 0))}
    </p>}
    {lines.map(({ variantId, detail, quantity }) => {
      const current = variantId === id;
      const label = (current && live?.selection) || detail || 'گزینهٔ ' + toFa(variantId);
      const canIncrease = current ? !disabled && quantity < limit : quantity < maxCartQuantity;
      return <div key={variantId} role="group" aria-label={label}>
        <Link href={productHref(p, variantId)} title={label}
          className="block h-6 truncate text-[11px] text-gray-600 hover:text-coral">
          {label}
        </Link>
        <div className="flex h-10 items-center justify-between rounded-xl border border-coral font-bold text-coral">
          <button type="button" className="h-full w-10 disabled:opacity-40" aria-label="افزایش تعداد"
            disabled={!canIncrease} onClick={() => updateQuantity(variantId, quantity + 1)}>+</button>
          <span aria-live="polite">{toFa(quantity)}</span>
          <button type="button" className="h-full w-10" aria-label={quantity === 1 ? 'حذف از سبد' : 'کاهش تعداد'}
            onClick={() => updateQuantity(variantId, quantity - 1)}>−</button>
        </div>
      </div>;
    })}
  </div>;

  function add() {
    if (disabled || !id || !live) return;
    try {
      cart.add({ productId: String(p.id), variantId: id, quantity: 1, name: p.name,
        image: p.img, slug: p.slug, price: live.priceIrr, originalPrice: live.originalIrr,
        detail: [p.code, live.selection].filter(Boolean).join(' · ') });
      notify('به سبد اضافه شد');
    } catch {
      notify('ذخیرهٔ سبد خرید ممکن نشد.');
    }
  }

  return <div className="mt-2 w-full">
    <Link href={productHref(p, id)} className="block h-6 truncate text-[11px] text-gray-600 hover:text-coral" title={live?.selection}>
      {live?.selection}
    </Link>
    <button type="button" disabled={disabled} onClick={add}
      className="h-10 w-full rounded-xl bg-[#e06d69] text-[11px] font-bold text-white hover:bg-[#d45853] disabled:bg-gray-200 disabled:text-gray-500">
      {expired ? 'پایان تخفیف' : !live?.available || !id || !live.priceIrr ? 'ناموجود' : 'افزودن به سبد خرید'}
    </button>
  </div>;
}

export function ProductPrice({ product, size = 'md', showOriginal = true }: {
  product: Product; size?: 'sm' | 'md' | 'lg'; showOriginal?: boolean;
}) {
  const expired = useOfferExpiry(product.live?.offerEnd);
  if (expired) return <span className="text-xs text-gray-600">پیشنهاد پایان یافت</span>;
  if (!product.live) return <Price value={product.price} old={showOriginal ? oldPrice(product.price, product.discount) : undefined} size={size} />;
  const { priceIrr, originalIrr } = product.live;
  const font = size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-xs' : 'text-sm';
  return <span className="flex flex-col items-end leading-tight">
    {showOriginal && originalIrr && <span className="text-[10px] text-gray-400 line-through decoration-[#e06d69]/60">{formatRetailToman(originalIrr)}</span>}
    <span className={font + ' font-extrabold text-[#e06d69]'}>
      {priceIrr === undefined ? 'قیمت در دسترس نیست' : <>{formatRetailToman(priceIrr)} <span className="text-[10px] font-bold text-gray-500">تومان</span></>}
    </span>
  </span>;
}

/* ---------- کارت تازه‌ترین‌ها (خانه کلاسیک) ---------- */
export function ProductCard({ p, showPrice = true }: { p: Product; showPrice?: boolean }) {
  const { wishlist, toggleWish } = useShop();
  const cart = useGuestCart();
  const inCart = p.live && cart.lines.some(line => line.productId === String(p.id));
  const liked = wishlist.includes(p.id);
  const expired = useOfferExpiry(p.live?.offerEnd);
  const href = productHref(p, p.collectionVariantId ?? p.live?.variantId);
  const badges = p.badges ?? (p.badge ? [p.badge] : []);
  const colors = [...new Map(p.colors.map(color => [color.hex.toLowerCase(), color])).values()];
  const overflow = colors.length > 4 ? colors.length - 3 : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white">
      <div className="relative">
        <Link href={href} className="block overflow-hidden">
          <img src={p.img} alt={p.name} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        <button type="button" onClick={() => toggleWish(p.id)} aria-label="علاقه‌مندی" aria-pressed={liked}
          className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm aria-pressed:text-coral">
          {liked ? <HeartFill className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
        </button>
        <div className="absolute right-3 top-3 flex flex-col items-start gap-1">
          {badges.map(badge => <Badge key={badge} kind={badge} />)}
          {!expired && p.discount > 0 && !badges.includes('sale') && (
            <span className="rounded-full bg-[#c94459] px-2.5 py-1 text-[10px] font-bold text-white">٪{toFa(p.discount)} تخفیف</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <div className="mb-1.5 flex min-h-4 items-center gap-1 text-[10px] text-gray-400">
          {p.reviews > 0 && p.rating > 0 && <><Stars value={p.rating} className="h-2.5 w-2.5" /><span>({toFa(p.reviews)})</span></>}
        </div>
        <Link href={href} className="line-clamp-1 text-sm font-black text-gray-800 transition-colors hover:text-coral">
          {p.name}
        </Link>
        <p className="mt-1 min-h-4 text-[10px] text-gray-400">{p.code ? 'کد ' + toFa(p.code) : ''}</p>
        <div className="mb-6 mt-3 flex min-h-5 items-center gap-1.5">
          {colors.slice(0, overflow ? 3 : 4).map(color => (
            <span key={color.hex} role="img" aria-label={color.name} title={color.name}
              className="h-5 w-5 shrink-0 rounded-full ring-1 ring-gray-200" style={{ backgroundColor: color.hex }} />
          ))}
          {overflow > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-50 px-1 text-[9px] text-gray-500 ring-1 ring-gray-200">+{toFa(overflow)}</span>}
        </div>
        {showPrice && (p.live?.variantId || inCart) ? (
          <div className="mt-auto border-t border-gray-100 pt-3">
            <div className="flex min-h-9 items-end"><ProductPrice product={p} /></div>
            <QuickBuy p={p} />
          </div>
        ) : showPrice && (
          <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
            <ProductPrice product={p} />
            <Link href={href} aria-label={'انتخاب محصول ' + p.name}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e06d69] text-white shadow-md shadow-[#e06d69]/30 hover:bg-[#d45853]">
              <Plus className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- کارت فروشگاه ---------- */
export function ShopCard({ p, view = 'grid' }: { p: Product; view?: 'grid' | 'list' }) {
  const { add, wishlist, toggleWish } = useShop();
  const liked = wishlist.includes(p.id);
  const out = p.live ? !p.live.available : p.stock === 0;
  const expired = useOfferExpiry(p.live?.offerEnd);
  const href = productHref(p, p.collectionVariantId ?? p.live?.variantId);
  const discountBadge = !expired && p.discount > 0 ? (
    <span className="rounded-full bg-[#a33e3c] px-2.5 py-1 text-[10px] font-bold text-white">٪{toFa(p.discount)} تخفیف</span>
  ) : null;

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
        <Link href={href} className="relative block w-32 shrink-0 overflow-hidden rounded-xl">
          <img src={p.img} alt={p.name} className="h-40 w-full object-cover" />
          {discountBadge && <span className="absolute right-2 top-2 z-10">{discountBadge}</span>}
          {out && <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-xs font-bold text-gray-600">ناموجود</span>}
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#e06d69]">{p.brand}</span>
            <div className="flex items-center gap-1 text-[10px] text-gray-400">
              {(!p.live || p.reviews > 0) && <><span>({toFa(p.reviews)})</span><Stars value={p.rating} className="h-2.5 w-2.5" /></>}
            </div>
          </div>
          <Link href={href} className="mt-1 text-sm font-bold text-gray-800 hover:text-[#e06d69]">
            {p.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-gray-400">{p.desc}</p>
          <div className="mt-auto flex flex-col-reverse items-end pt-2">
            {p.live ? (
              <QuickBuy p={p} />
            ) : <button
              onClick={onAdd}
              disabled={out}
              className="rounded-xl bg-[#e06d69] px-4 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#d45853] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
            >
              افزودن به سبد
            </button>}
            <ProductPrice product={p} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-lg hover:shadow-gray-200/60">
      <div className="relative overflow-hidden">
        <Link href={href}>
          <img src={p.img} alt={p.name} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {!out && p.live && p.stock > 0 && (
          <p className="absolute inset-x-0 bottom-0 bg-gray-900/75 py-1.5 text-center text-[10px] font-bold text-white">
            فقط {toFa(p.stock)} عدد باقی مانده
          </p>
        )}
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
          {discountBadge}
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
            {(!p.live || p.reviews > 0) && <><span>({toFa(p.reviews)})</span><Stars value={p.rating} className="h-2.5 w-2.5" /></>}
          </div>
        </div>
        <Link href={href} className="line-clamp-1 text-[13px] font-bold text-gray-800 hover:text-[#e06d69]">
          {p.name}
        </Link>
        <div className="mt-auto flex min-h-11 items-end justify-between gap-1 pt-2">
          <span className="truncate text-[10px] text-gray-400">{p.brand}</span>
          <ProductPrice product={p} size="sm" />
        </div>
        {p.live ? (
          <QuickBuy p={p} />
        ) : <button
          onClick={onAdd}
          disabled={out}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#e06d69] py-2.5 text-[11px] font-bold text-white transition-all hover:bg-[#d45853] hover:shadow-lg hover:shadow-[#e06d69]/20 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          <Bag className="h-3.5 w-3.5" />
          {out ? 'ناموجود' : 'افزودن به سبد'}
        </button>}
      </div>
    </div>
  );
}

/* ---------- کارت بازار (مگامارکت) ---------- */
export function MarketCard({ p }: { p: Product }) {
  const { add } = useShop();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-lg hover:shadow-gray-200/60">
      <div className="relative overflow-hidden">
        <Link href={productHref(p)}>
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
        <Link href={productHref(p)} className="mt-1.5 line-clamp-1 text-[13px] font-bold text-gray-800 hover:text-[#e06d69]">
          {p.name}
        </Link>
        <div className="mt-1.5 flex items-center gap-2 text-[9px]">
          {p.stock > 0 && p.stock <= 5 ? (
            <span className="rounded bg-amber-50 px-1.5 py-0.5 font-bold text-amber-600">تنها {toFa(p.stock)} عدد</span>
          ) : (
            <span className="font-bold text-emerald-600">امکان دریافت حضوری</span>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between pt-3">
          <ProductPrice product={p} />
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
  const sold = p.live ? undefined : Math.min(95, 40 + p.reviews % 50);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl bg-white p-3 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60">
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={productHref(p)}>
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
        <Link href={productHref(p)} className="mt-1.5 line-clamp-1 text-sm font-bold text-gray-800 hover:text-[#e06d69]">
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
          <p className="mb-1 text-[9px] font-bold text-amber-600">{p.stock > 0 ? 'فقط ' + toFa(p.stock) + ' عدد باقی مانده' : p.live?.available ? 'موجود' : 'ناموجود'}</p>
          {sold !== undefined && <Progress value={sold} tone="amber" />}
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
          <ProductPrice product={p} />
        </div>
      </div>
    </div>
  );
}

/* ---------- کارت کوچک افقی ---------- */
export function MiniCard({ p, note }: { p: Product; note?: string }) {
  return (
    <Link
      href={productHref(p)}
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
