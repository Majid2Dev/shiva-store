'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useOfferExpiry } from '@/lib/catalog/use-offer-expiry';
import type { Product } from '@/lib/catalog/preview';
import { PRODUCTS } from '@/lib/catalog/preview';
import { faNum, formatRetailToman, oldPrice, toFa } from '@/lib/format';
import { maxCartQuantity, useGuestCart } from '@/components/cart/GuestCart';
import { useShop } from '@/components/cart/ShopProvider';
import { Countdown, QtyStepper, Stars } from '@/components/ui';
import { ProductFeedback } from '@/components/storefront/ProductFeedback';
import type { Review } from '@/lib/catalog/product-feedback';
import { productHref } from '@/lib/product-href';
import { categoryHref } from '@/lib/categories';
import { matches, variantAxes, type DetailVariant, type VariantSelection } from '@/lib/catalog/variant-selection';
import { ProductCard } from '@/components/storefront/cards';
import {
  Alert,
  Bag,
  Check,
  ChevronLeft,
  Heart,
  HeartFill,
  Refresh,
  Search,
  Share,
  Shield,
  Star,
  Truck,
} from '@/components/Icons';

function DealClock({ end }: { end: number }) {
  const [seconds, setSeconds] = useState<number>();
  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    const timer = setInterval(update, 1000);
    update();
    return () => clearInterval(timer);
  }, [end]);

  return <div className="flex items-center gap-2">
    <div className="flex gap-2">
      {[
        { label: 'ثانیه', value: seconds === undefined ? undefined : seconds % 60 },
        { label: 'دقیقه', value: seconds === undefined ? undefined : Math.floor(seconds / 60) % 60 },
        { label: 'ساعت', value: seconds === undefined ? undefined : Math.floor(seconds / 3600) },
      ].map(({ label, value }) => (
        <div key={label} className="flex min-w-11 flex-col items-center rounded-lg border border-[#f6caca] bg-white px-2 py-1.5 shadow-sm">
          <span className="text-sm font-black tabular-nums text-[#e06d69]">{value === undefined ? '—' : toFa(String(value).padStart(2, '0'))}</span>
          <span className="text-[9px] text-gray-400">{label}</span>
        </div>
      ))}
    </div>
    <span className="text-[10px] text-gray-500">پایان تخفیف:</span>
  </div>;
}

type Catalog = { reviews?: Review[] | null; variants: DetailVariant[]; categorySlug?: string; categoryPath?: string; productReference?: string; datasheetUrl?: string; specifications: { label: string; value: string }[] };

export function ProductDetail({ p, catalog, initialVariantId }: { p: Product; catalog?: Catalog; initialVariantId?: string }) {
  const guestCart = useGuestCart();
  const { add, wishlist, toggleWish, notify } = useShop();
  const gallery = p.gallery ?? [p.img, PRODUCTS[0].img, PRODUCTS[3].img, PRODUCTS[6].img, PRODUCTS[8].img];
  const [img, setImg] = useState(0);
  const zoomDialog = useRef<HTMLDialogElement>(null);
  const purchaseButton = useRef<HTMLDivElement>(null);
  const [showDesktopPurchaseBar, setShowDesktopPurchaseBar] = useState(false);

  useEffect(() => {
    const button = purchaseButton.current;
    if (!button) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowDesktopPurchaseBar(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  const [color, setColor] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'reviews' | 'qa'>('desc');
  const [warn, setWarn] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(true);

  const axes = catalog ? variantAxes(catalog.variants) : [];
  const [manualSelection, setSelection] = useState<VariantSelection>();
  const cartVariant = guestCart.lines.find(line => line.productId === String(p.id));
  const initial = catalog?.variants.find(item => item.id === initialVariantId)
    ?? catalog?.variants.find(item => item.id === cartVariant?.variantId)
    ?? catalog?.variants.find(item => item.product.live?.available);
  const selection: VariantSelection = manualSelection ?? Object.fromEntries(
    (initial?.options ?? []).map(option => [String(option.attributeId), String(option.optionId)])
  );
  const nextAxis = axes.find(axis => selection[axis.id] === undefined);
  const selected = nextAxis ? undefined : manualSelection ? catalog?.variants.find(item => matches(item, selection)) : initial;
  const previewOffer = catalog?.variants.find(item => item.product.live?.available && matches(item, selection));
  const offer = (selected ?? previewOffer)?.product;
  const current = catalog ? offer ?? p : p;
  const router = useRouter();
  const expired = useOfferExpiry(current.live?.offerEnd);
  useEffect(() => {
    if (expired) router.refresh();
  }, [expired, router]);
  const discount = expired ? 0 : current.discount;
  const available = catalog?.variants.some(item => item.product.live?.available);
  const inCart = guestCart.lines.find(line => line.variantId === selected?.id)?.quantity ?? 0;
  const maxQty = catalog ? Math.min(selected?.product.stock || maxCartQuantity, maxCartQuantity) : 4;
  const quantity = inCart || Math.min(qty, maxQty);
  function changeQuantity(value: number) {
    if (!selected || !inCart) return setQty(value);
    try {
      guestCart.quantity(selected.id, value);
      setQty(1);
      if (!value) notify('از سبد خرید حذف شد');
    } catch {
      notify('ذخیرهٔ سبد خرید ممکن نشد.');
    }
  }
  const pickedColor = axes.find(axis => axis.color);
  const pickedSize = axes.find(axis => /size|سایز/i.test(axis.label));
  const colorLabel = pickedColor ? pickedColor.options.get(selection[pickedColor.id])?.optionLabel : undefined;
  const sizeLabel = pickedSize ? pickedSize.options.get(selection[pickedSize.id])?.optionLabel : undefined;
  const displayPrice = catalog ? expired || current.live?.priceIrr === undefined ? null : formatRetailToman(current.live.priceIrr) : faNum(p.price);
  const displayOld = catalog ? !expired && current.live?.originalIrr && formatRetailToman(current.live.originalIrr) : faNum(oldPrice(p.price, p.discount));
  const liked = wishlist.includes(p.id);

  const [adding, setAdding] = useState(false);
  const addToCart = async () => {
    if (catalog) {
      if (nextAxis) setWarn(true);
      else if (selected?.product.live?.available && !adding && !expired) {
        setAdding(true);
        try {
          guestCart.add({ productId: String(p.id), variantId: selected.id, quantity, name: p.name, slug: p.slug,
            image: p.img, price: selected.product.live.priceIrr, originalPrice: selected.product.live.originalIrr,
            detail: [selected.product.code, colorLabel, sizeLabel].filter(Boolean).join(' · ') });
          setQty(1);
          notify('به سبد اضافه شد');
        } catch {
          notify('ذخیرهٔ سبد خرید ممکن نشد.');
        } finally {
          setAdding(false);
        }
      }
      return;
    }
    if (!size) {
      setWarn(true);
      return;
    }
    add({
      id: p.id,
      name: p.name,
      brand: p.brand,
      code: `کد ${p.code}`,
      size: `سایز ${size}`,
      color: p.colors[color].name,
      colorHex: p.colors[color].hex,
      qty,
      price: p.price,
      img: p.img,
    });
    setWarn(false);
  };

  const unavailable = expired || Boolean(catalog && (!guestCart.ready || !available || (selected && !selected.product.live?.available)));
  const controls = (compact: boolean) => catalog && !guestCart.ready ? (
    <span role="status" className="p-3 text-xs text-gray-500">بررسی سبد خرید…</span>
  ) : (
    <>
      <QtyStepper small={compact} value={quantity} removable={inCart > 0}
        onChange={changeQuantity} max={unavailable ? quantity : maxQty} />
      {inCart ? (
        <Link href="/cart" className="flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-50 px-2 text-xs font-bold text-emerald-800 ring-1 ring-inset ring-emerald-200 hover:bg-emerald-100">
          <Check className="h-4 w-4" />
          <span role="status">{compact ? 'در سبد' : 'در سبد خرید'}</span>
          {!compact && <span className="text-[10px] underline">مشاهده سبد</span>}
        </Link>
      ) : (
        <button type="button" onClick={addToCart} disabled={adding || unavailable}
          className="flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#e06d69] px-3 text-xs font-bold text-white shadow-lg shadow-[#e06d69]/25 hover:bg-[#d45853] disabled:opacity-50">
          <Bag className="h-4 w-4" />
          {compact ? 'افزودن به سبد' : 'افزودن به سبد خرید'}
        </button>
      )}
    </>
  );

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pb-8 md:pt-3">
        <nav className="mb-3 flex items-center gap-1.5 text-[10px] text-gray-400">
          <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
          <ChevronLeft className="h-3 w-3" />
          {catalog ? <Link href={catalog.categoryPath ?? categoryHref(catalog.categorySlug)} className="hover:text-[#e06d69]">{p.cat}</Link> : <>
            <Link href="/category" className="hover:text-[#e06d69]">زنانه</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href="/category" className="hover:text-[#e06d69]">مانتو و پالتو</Link>
          </>}
          <ChevronLeft className="h-3 w-3" />
          <span className="text-gray-600">{p.name}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,40fr)_minmax(0,57fr)] lg:gap-10">
          {/* گالری */}
          <div className="order-1">
            <div className="flex gap-3">
              <div className="relative order-2 min-w-0 flex-1 self-start overflow-hidden rounded-2xl bg-white">
                <button type="button" onClick={() => zoomDialog.current?.showModal()} className="block w-full cursor-zoom-in" aria-label="بزرگ‌نمایی تصویر محصول">
                  <img src={gallery[img]} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                </button>
                <div className="absolute left-4 top-4 flex flex-col gap-2">
                  <button
                    onClick={() => toggleWish(p.id)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm ${liked ? 'text-[#e06d69]' : 'text-gray-500'}`}
                    aria-label="علاقه‌مندی"
                  >
                    {liked ? <HeartFill className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={async () => {
                      try { await navigator.clipboard.writeText(window.location.href); notify('لینک محصول کپی شد'); }
                      catch { notify('کپی لینک ممکن نشد'); }
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm"
                    aria-label="اشتراک‌گذاری"
                  >
                    <Share className="h-4 w-4" />
                  </button>
                </div>

                <div className="absolute right-4 top-4 flex flex-col gap-2">
                  {p.badge === 'new' && <span className="rounded-full bg-[#e06d69] px-3 py-1.5 text-[10px] font-bold text-white">جدید</span>}
                  {discount > 0 && (
                    <span className="rounded-full bg-[#c94459] px-3 py-1.5 text-[10px] font-bold text-white">٪{toFa(discount)} تخفیف</span>
                  )}
                </div>

              </div>

              <div className="order-1 flex w-16 shrink-0 flex-col gap-3 lg:w-20">
                {gallery.map((g, i) => (
                  <button
                    key={g + i}
                    onClick={() => setImg(i)}
                    className={`overflow-hidden rounded-xl border-2 transition-all ${
                      img === i ? 'border-[#e06d69]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={g} alt="" className="aspect-[4/5] w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* اطلاعات */}
          <div className="order-2">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-black leading-8 text-gray-800 md:text-2xl">{p.name}</h1>
                <p className="mt-2 flex items-center gap-2 text-[11px] text-gray-500">
                  {p.brand && <>برند: <span className="font-bold text-[#e06d69]">{p.brand}</span></>}
                  {catalog?.productReference && <>شناسهٔ محصول: <bdi className="font-bold text-gray-700">{catalog.productReference}</bdi> <span className="text-gray-300">|</span></>}
                  {p.brand && current.code && <span className="text-gray-300">|</span>}
                  {current.code && <>کد کالا: <span className="font-bold text-gray-700" dir="ltr">{current.code}</span></>}
                </p>
              </div>
              {(!catalog || p.reviews > 0) && <span className="flex shrink-0 items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1.5 text-[10px] font-bold text-amber-600">
                {toFa(p.rating.toFixed(1))}
                <Star className="h-3 w-3" />
                <span className="text-amber-500/70">({toFa(p.reviews)} نظر)</span>
              </span>}
            </div>

            {/* قیمت */}
            <div className="mt-4 rounded-2xl border border-[#f5d6d6] bg-gradient-to-l from-[#f7eeee] to-transparent p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap">
                <div>
                  {discount > 0 && (
                    <p className="flex items-center gap-2 text-[11px] text-gray-400">
                      <span className="line-through">{displayOld}</span>
                      <span className="rounded bg-[#e06d69] px-1.5 py-0.5 text-[9px] font-bold text-white">٪{toFa(discount)}</span>
                    </p>
                  )}
                  <p className="mt-1 text-2xl font-black text-[#e06d69] md:text-[32px]">
                    {displayPrice ?? 'قیمت در دسترس نیست'} {displayPrice && <span className="text-[11px] font-bold text-gray-500">تومان</span>}
                  </p>
                </div>

                {!expired && current.live?.offerEnd && <DealClock end={current.live.offerEnd} />}
                {!catalog && <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500">پایان تخفیف:</span>
                  <Countdown size="sm" hours={4} minutes={22} seconds={13} />
                </div>}
              </div>
            </div>

            {catalog ? (
              <div className="mt-6 space-y-4">
                {axes.map((axis, index) => {
                  const earlier = Object.fromEntries(axes.slice(0, index).flatMap(item =>
                    selection[item.id] === undefined ? [] : [[item.id, selection[item.id]]]));
                  const choices = [...axis.options.entries()].map(([id, option]) => ({
                    id, option, enabled: catalog.variants.some(item => item.product.live?.available && matches(item, { ...earlier, [axis.id]: id })),
                  }));
                  const selectedOption = axis.options.get(selection[axis.id]);
                  return (
                    <div key={axis.id} role="group" aria-label={axis.label}>
                      <p className="mb-3 flex items-center justify-between text-[13px] font-bold text-gray-800">
                        <span>{axis.label}: {axis.color && selectedOption && <span className="font-medium">{selectedOption.optionLabel}</span>}</span>
                        {axis.color ? <span className="text-[10px] font-normal text-gray-400">{toFa(choices.filter(choice => choice.enabled).length)} رنگ موجود</span>
                          : /size|سایز/i.test(axis.label) && catalog.datasheetUrl && <a href={catalog.datasheetUrl} className="text-[10px] text-[#e06d69]">راهنمای سایز (PDF)</a>}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {choices.map(({ id, option, enabled }) => (
                          <button key={id} type="button" disabled={!enabled}
                            aria-label={option.optionLabel} aria-pressed={selection[axis.id] === id}
                            onClick={() => { setSelection({ ...earlier, [axis.id]: id }); setQty(1); setWarn(false); }}
                            className={axis.color && option.hex
                              ? 'flex h-11 w-11 items-center justify-center rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200 aria-pressed:ring-2 aria-pressed:ring-coral aria-pressed:ring-offset-2 disabled:opacity-40'
                              : 'h-11 min-w-[50px] rounded-xl border-2 border-[#e1e4e9] bg-white px-3 text-sm font-bold text-gray-800 aria-pressed:border-coral aria-pressed:text-coral disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[#f8f8f9] disabled:text-gray-300'}
                            style={axis.color && option.hex ? { backgroundColor: option.hex } : undefined}>
                            {axis.color && option.hex
                              ? selection[axis.id] === id && <Check className="h-4 w-4 text-coral" />
                              : option.optionLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
                {available && nextAxis && <p role={warn ? 'alert' : 'status'} className="flex items-center gap-1 text-[10px] text-orange-600">
                  <Alert className="h-3.5 w-3.5" /> لطفاً {nextAxis.label} را انتخاب کنید
                </p>}
              </div>
            ) : <>
            {/* رنگ */}
            <div className="mt-5">
              <p className="mb-2 flex items-center justify-between text-[11px] font-bold text-gray-700">
                <span>
                  رنگ: <span className="text-gray-500">{p.colors[color].name}</span>
                </span>
                <span className="text-[10px] font-normal text-gray-400">{toFa(p.colors.length)} رنگ موجود</span>
              </p>
              <div className="flex items-center gap-2">
                {p.colors.map((c, i) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                      color === i ? 'ring-2 ring-[#e06d69] ring-offset-2' : 'ring-1 ring-gray-200'
                    }`}
                    style={{ background: c.hex }}
                  >
                    {color === i && <Check className="h-4 w-4 text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            {/* سایز */}
            <div className="mt-5">
              <p className="mb-2 flex items-center justify-between text-[11px] font-bold text-gray-700">
                <span>سایز:</span>
                <Link href="/policies" className="text-[10px] font-normal text-[#e06d69]">
                  راهنمای سایز ↗
                </Link>
              </p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s, i) => {
                  const disabled = p.sizes.length > 3 && i === 3;
                  return (
                    <button
                      key={s}
                      disabled={disabled}
                      onClick={() => {
                        setSize(s);
                        setWarn(false);
                      }}
                      className={`flex h-10 min-w-[46px] items-center justify-center rounded-[14px] px-3 text-[11px] font-bold transition-all ${
                        size === s
                          ? 'bg-[#1d2d4f] text-white'
                          : disabled
                            ? 'cursor-not-allowed bg-gray-50 text-gray-300 line-through'
                            : 'bg-[#f1f1f4] text-gray-700 hover:bg-[#e06d69]/10 hover:text-[#e06d69]'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              {warn && (
                <p className="mt-2 flex items-center gap-1 text-[10px] font-bold text-amber-600">
                  <Alert className="h-3.5 w-3.5" /> لطفا یک سایز انتخاب کنید
                </p>
              )}
            </div>

            </>}

            {catalog?.datasheetUrl && !pickedSize && <a href={catalog.datasheetUrl} className="mt-3 inline-block text-xs text-[#a33e3c]">دیتاشیت محصول (PDF)</a>}

            {/* خرید */}
            <div ref={purchaseButton} className="mt-6 flex flex-wrap items-center gap-2">
              {controls(false)}
            </div>

            {/* مزیت‌ها */}
            <div className="mt-6 grid grid-cols-4 gap-3">
              {[
                { i: Truck, t: 'ارسال سریع', d: '۲ تا ۵ روز کاری' },
                { i: Refresh, t: 'ضمانت بازگشت', d: 'طبق شرایط مرجوعی' },
                { i: Shield, t: 'ضمانت اصالت', d: 'تضمین اصل بودن کالا' },
                { i: Star, t: 'پرداخت امن', d: 'درگاه معتبر شاپرک' },
              ].map((t) => (
                <div key={t.t} className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-white py-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fbefef]"><t.i className="h-4 w-4 text-[#e06d69]" /></span>
                  <span className="text-[9px] font-bold text-gray-600">{t.t}</span>
                  <span className="text-center text-[9px] text-gray-400">{t.d}</span>
                </div>
              ))}
            </div>
            {catalog && (selected?.product.stock || !available) && (
              <p className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-3 text-[11px] text-orange-700" aria-live="polite">
                {selected?.product.stock ? 'فقط ' + toFa(selected.product.stock) + ' عدد از این کالا باقی مانده — برای خرید عجله کنید!' : 'این کالا فعلاً ناموجود است.'}
              </p>
            )}
          </div>
        </div>

        <dialog ref={zoomDialog} aria-label="تصویر بزرگ‌شدهٔ محصول" onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }} className="m-auto max-h-[92vh] max-w-[92vw] overflow-hidden rounded-2xl bg-white p-3 backdrop:bg-black/70">
          <form method="dialog" className="mb-2"><button className="rounded-lg bg-gray-100 px-3 py-1 text-xs">بستن</button></form>
          <img src={gallery[img]} alt={p.name} loading="lazy" className="max-h-[78vh] max-w-full object-contain" />
        </dialog>

        {/* تب‌ها */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center gap-1 border-b border-gray-100">
            {[
              { k: 'desc' as const, t: 'توضیحات و مشخصات' },
              { k: 'reviews' as const, t: `نظرات کاربران ${toFa(p.reviews)}` },
              { k: 'qa' as const, t: catalog ? 'پرسش و پاسخ' : 'پرسش و پاسخ ۱۴' },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => setTab(t.k)}
                className={`relative px-4 py-3.5 text-[11px] font-bold transition-colors ${
                  tab === t.k ? 'bg-[#fdf6f6] text-[#e06d69]' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.t}
                {tab === t.k && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#e06d69]" />}
              </button>
            ))}
          </div>

          <div className="p-5 md:p-7">
            {tab === 'desc' && (
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-sm font-extrabold text-gray-800">توضیحات محصول</h3>
                  <p className="text-[12px] leading-7 text-gray-600">{catalog ? p.desc.replace(/<[^>]*>/g, '') : p.desc}</p>
                  {!catalog && <>
                  <p className="mt-3 text-[12px] leading-7 text-gray-600">
                    طراحی مینیمال و برش مدرن این محصول باعث می‌شود به‌راحتی با انواع شومیز، شلوار و شال ست شود. آستر داخلی
                    نرم، جیب‌های کاربردی و دکمه‌های مخفی از دیگر جزئیات این محصول هستند.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {[
                      'پارچه کرپ درجه یک با ایستایی عالی',
                      'آستر داخلی نرم و ضدحساسیت',
                      'دوخت تمیز با دکمه‌های مخفی',
                      'قابل شست‌وشو با آب سرد',
                      'تولید ایران با کنترل کیفیت سه‌مرحله‌ای',
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[11px] text-gray-600">
                        <Check className="h-3.5 w-3.5 text-[#e06d69]" /> {f}
                      </li>
                    ))}
                  </ul>
                  </>}
                </div>

                <div>
                  <button onClick={() => setSpecsOpen((v) => !v)} className="mb-3 flex w-full items-center justify-between">
                    <h3 className="text-sm font-extrabold text-gray-800">مشخصات</h3>
                    <ChevronLeft className={`h-4 w-4 text-gray-400 transition-transform ${specsOpen ? '-rotate-90' : 'rotate-0'}`} />
                  </button>
                  {specsOpen && (
                    <dl className="overflow-hidden rounded-xl border border-gray-100 text-[11px]">
                      {(catalog ? [...catalog.specifications.map(spec => [spec.label, spec.value]), ...(current.code ? [['کد کالا', current.code]] : [])] : [
                        ['جنس', p.material],
                        ['آستر', 'دارد (ویسکوز)'],
                        ['قد لباس', '۹۵ سانتی‌متر'],
                        ['نوع یقه', 'یقه انگلیسی'],
                        ['فصل', p.season],
                        ['کشور تولید', 'ایران'],
                        ['کد کالا', p.code],
                      ]).map(([k, v], i) => (
                        <div key={k} className={`flex items-center justify-between px-4 py-2.5 ${i % 2 ? 'bg-white' : 'bg-[#f7f7f8]'}`}>
                          <dt className="text-gray-500">{k}</dt>
                          <dd className="font-bold text-gray-700">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
            )}

            {tab === 'reviews' && (catalog ? <ProductFeedback key="review" kind="review" product={String(p.id)} slug={p.slug} href={productHref(p, initialVariantId)} reviews={catalog.reviews ?? null} /> : (
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-6 rounded-2xl bg-[#f7f7f8] p-4">
                  <div className="text-center">
                    <p className="text-2xl font-black text-gray-800">{toFa(p.rating.toFixed(1))}</p>
                    <Stars value={p.rating} className="mt-1 h-3 w-3" />
                    <p className="mt-1 text-[9px] text-gray-400">از {toFa(p.reviews)} نظر</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <span className="w-3 text-[9px] text-gray-400">{toFa(s)}</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                          <div className="h-full rounded-full bg-amber-400" style={{ width: `${s === 5 ? 78 : s === 4 ? 15 : s === 3 ? 5 : 1}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { n: 'نگار م.', d: '۲ روز پیش', t: 'پارچه‌اش خیلی خوش‌دست و باکلاسه، دقیقاً همون کرمی که تو عکس بود. سایز M برای قد ۱۶۸ کاملاً اندازه بود.' },
                    { n: 'سمیرا ک.', d: '۵ روز پیش', t: 'دوختش تمیزه و آستر داره که خیلی مهمه. فقط کمی بلندتر از تصورم بود که با کفش پاشنه‌دار عالی شد.' },
                    { n: 'الهام ر.', d: '۱ هفته پیش', t: 'بسته‌بندی خیلی شیک بود، انگار هدیه گرفته باشی. ارسال هم دو روزه رسید.' },
                  ].map((r) => (
                    <div key={r.n} className="rounded-xl border border-gray-100 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[11px] font-bold text-gray-800">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e06d69]/10 text-[9px] text-[#e06d69]">
                            {r.n[0]}
                          </span>
                          {r.n}
                        </span>
                        <Stars value={5} className="h-2.5 w-2.5" />
                      </div>
                      <p className="text-[11px] leading-6 text-gray-600">{r.t}</p>
                      <p className="mt-2 text-[9px] text-gray-400">{r.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {tab === 'qa' && (catalog ? <ProductFeedback key="question" kind="question" product={String(p.id)} slug={p.slug} href={productHref(p, initialVariantId)} reviews={null} /> : (
              <div className="space-y-3">
                {[
                  { q: 'این مدل آستر دارد؟', a: 'بله، آستر ویسکوز دارد و کاملاً ضدحساسیت است.' },
                  { q: 'برای قد ۱۷۰ سایز L مناسبه؟', a: 'بله، قد لباس ۹۵ سانتی‌متر است و برای قد ۱۶۵ تا ۱۷۲ سایز L مناسب است.' },
                  { q: 'امکان تعویض سایز هست؟', a: 'تا ۷ روز بدون قید و شرط تعویض سایز انجام می‌شود.' },
                ].map((x) => (
                  <div key={x.q} className="rounded-xl border border-gray-100 p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold text-gray-800">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-[#e06d69]/10 text-[9px] text-[#e06d69]">پ</span>
                      {x.q}
                    </p>
                    <p className="mt-2 border-t border-gray-100 pt-2 text-[11px] leading-6 text-gray-600">{x.a}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* محصولات مرتبط */}
        {!catalog && <div className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-lg font-black text-gray-800">محصولات مرتبط</h2>
            <Link href="/products" className="flex items-center gap-1 text-[11px] font-bold text-[#e06d69]">
              مشاهده همه <ChevronLeft className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).map((x) => (
              <ProductCard key={x.id} p={x} />
            ))}
          </div>
        </div>}
      </div>

      {/* نوار چسبان پایین */}
      <div className={`fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 md:bottom-4 mx-auto max-w-[560px] overflow-hidden rounded-2xl border border-gray-100 bg-white/95 shadow-xl backdrop-blur ${showDesktopPurchaseBar ? '' : 'lg:hidden'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <img src={p.img} alt="" className="hidden h-9 w-8 rounded-lg object-cover min-[360px]:block" />
            <div>
              <p className="line-clamp-1 text-[11px] font-bold text-gray-800">{p.name}</p>
              <p className="text-[9px] text-gray-400">
                رنگ: {catalog ? colorLabel ?? '—' : p.colors[color].name} • سایز: {(catalog ? sizeLabel : size) ?? '—'}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-[13px] font-extrabold text-[#e06d69] sm:block">{displayPrice && displayPrice + ' تومان'}</span>
            {controls(true)}
          </div>
        </div>
      </div>
    </>
  );
}
