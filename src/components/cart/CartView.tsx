'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bag, ChevronLeft, Clock, Lock, Phone, Refresh, Trash, Truck } from '@/components/Icons';
import { CartLinesSkeleton, CartSummarySkeleton, Skeleton } from '@/components/Skeleton';
import { formatRetailToman, toFa } from '@/lib/format';
import { productHref } from '@/lib/product-href';
import type { Collection } from '@/lib/catalog/collections';
import { maxCartQuantity, useGuestCart, type GuestLine } from './GuestCart';

const amount = (value?: string) => value && /^[0-9]+$/.test(value) ? BigInt(value) : BigInt(0);
const format = (value: bigint) => formatRetailToman(value.toString()) + ' تومان';
const total = (lines: GuestLine[]) => lines.reduce((sum, line) => sum + amount(line.price) * BigInt(line.quantity), BigInt(0));
const panel = 'rounded-2xl border border-gray-100 bg-white p-4';
const checkoutClass = 'mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#e06d69] px-4 py-3 text-xs font-bold text-white hover:bg-[#a33e3c]';

function CartLine({ line, compact = false, onNavigate }: { line: GuestLine; compact?: boolean; onNavigate?: () => void }) {
  const cart = useGuestCart();
  const href = productHref({ id: line.productId, slug: line.slug, live: true }, line.variantId);
  const old = amount(line.originalPrice);
  const current = amount(line.price);
  return <article className={`flex gap-3 ${compact ? 'border-b border-gray-100 p-3' : panel}`}>
    {!compact && <input type="checkbox" aria-label={'انتخاب ' + line.name} checked={!line.excluded}
      onChange={event => cart.select(line.variantId, event.target.checked)} className="mt-1 size-4 shrink-0 accent-[#e06d69]" />}
    <Link href={href} onClick={onNavigate} className="shrink-0">
      <img src={line.image} alt="" className={`rounded-lg object-cover ${compact ? 'h-20 w-16' : 'h-20 w-14 sm:h-28 sm:w-24'}`} loading="lazy" />
    </Link>
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-2">
        <div><Link href={href} onClick={onNavigate} className="text-sm font-bold text-gray-800">{line.name}</Link>
          {line.detail && <p className="mt-1 text-[10px] text-gray-500">{line.detail}</p>}</div>
        <button type="button" onClick={() => cart.quantity(line.variantId, 0)} aria-label={'حذف ' + line.name} className="p-1 text-gray-500 hover:text-red-600"><Trash className="size-4" /></button>
      </div>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-[#f1f1f4] text-xs font-bold">
            <button type="button" aria-label="کاهش تعداد" disabled={line.quantity <= 1} className="size-8 disabled:opacity-40" onClick={() => cart.quantity(line.variantId, line.quantity - 1)}>−</button>
            <span className="min-w-5 text-center" aria-label="تعداد">{toFa(line.quantity)}</span>
            <button type="button" aria-label="افزایش تعداد" disabled={line.quantity >= maxCartQuantity} className="size-8 disabled:opacity-40" onClick={() => cart.quantity(line.variantId, line.quantity + 1)}>+</button>
          </div>
          {!compact && <button type="button" className="text-[10px] text-gray-500 underline" onClick={() => cart.save(line)}>ذخیره برای بعد</button>}
        </div>
        <div className="text-left">
          {old > current && <p className="text-[10px] text-gray-500 line-through">{format(old * BigInt(line.quantity))}</p>}
          <p className="text-xs font-black text-[#a33e3c]">{line.price === undefined ? 'قیمت در تسویه' : format(current * BigInt(line.quantity))}</p>
        </div>
      </div>
    </div>
  </article>;
}

export function CartContents({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const { ready, lines } = useGuestCart();
  if (!ready) return <CartLinesSkeleton compact={compact} />;
  if (lines.length) return <div className={compact ? 'max-h-80 overflow-y-auto' : 'space-y-3'}>{lines.map(line => <CartLine key={line.variantId} line={line} compact={compact} onNavigate={onNavigate} />)}</div>;
  return <div className={`${compact ? 'py-9' : panel + ' py-16'} text-center`}>
    <Bag className="mx-auto size-9 text-gray-300" />
    <p className="mt-3 text-sm font-bold text-gray-700">سبد خرید شما خالی است</p>
    {!compact && <Link href="/products" className="mt-3 inline-block rounded-xl bg-[#e06d69] px-5 py-2.5 text-xs font-bold text-white">رفتن به فروشگاه</Link>}
  </div>;
}

export function CartSummary({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const { ready, lines: allLines } = useGuestCart();
  const [couponMessage, setCouponMessage] = useState('');
  if (!ready) return <CartSummarySkeleton />;
  const lines = allLines.filter(line => !line.excluded);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const payable = total(lines);
  const discount = lines.reduce((sum, line) => {
    const difference = amount(line.originalPrice) - amount(line.price);
    return difference > 0 ? sum + difference * BigInt(line.quantity) : sum;
  }, BigInt(0));
  return <div className={compact ? 'bg-gray-50 p-4' : panel}>
    <dl className="space-y-2 text-xs">
      <div className="flex justify-between gap-2"><dt className="text-gray-500">{compact ? 'جمع سبد' : 'قیمت کالاها (' + toFa(count) + ')'}</dt><dd className="font-bold">{format(payable + discount)}</dd></div>
      {!compact && <div className="flex justify-between gap-2"><dt className="text-gray-500">تخفیف کالاها</dt><dd className="text-emerald-700">{format(discount)}</dd></div>}
      <div className="flex justify-between gap-2"><dt className="text-gray-500">هزینه ارسال</dt><dd className="text-emerald-700">محاسبه در مرحله بعد</dd></div>
    </dl>
    {!compact && <>
      <form className="mt-3 flex gap-2 border-t border-gray-100 pt-3" onSubmit={event => {
        event.preventDefault();
        setCouponMessage('اعمال کد تخفیف در خرید آنلاین فعلاً در دسترس نیست.');
      }}>
        <input aria-label="کد تخفیف" placeholder="کد تخفیف" required maxLength={64}
          onChange={() => setCouponMessage('')} className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs" />
        <button className="rounded-lg bg-[#1d2f4d] px-3 py-2 text-xs font-bold text-white">اعمال</button>
      </form>
      {couponMessage && <p role="status" className="mt-2 text-xs text-gray-600">{couponMessage}</p>}
    </>}
    {!compact && <p className="mt-3 flex justify-between border-t border-gray-100 pt-3 text-sm font-bold"><span>جمع فعلی</span><span className="text-[#a33e3c]">{format(payable)}</span></p>}
    {allLines.length > 0 && !lines.length ? <button type="button" disabled className={checkoutClass + ' opacity-50'}>ادامهٔ فرایند خرید</button>
      : <Link href="/checkout" onClick={onNavigate} className={checkoutClass}>ادامهٔ فرایند خرید <ChevronLeft className="size-4" /></Link>}
    {compact && <Link href="/cart" onClick={onNavigate} className="mt-2 block text-center text-xs text-gray-600">مشاهدهٔ سبد خرید کامل</Link>}
  </div>;
}

export function CartView({ recommendations }: { recommendations: Collection[] }) {
  const cart = useGuestCart();
  const { lines, saved } = cart;
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  return <div className="mx-auto max-w-7xl px-4 pb-10">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-black">سبد خرید {cart.ready && <span className="text-xs font-normal text-gray-500">ـ {toFa(count)} کالا</span>}</h1>
      <div className="flex items-center gap-3 text-xs"><Link href="/products" className="font-bold text-[#a33e3c]">ادامه خرید</Link>
        {count > 0 && <button type="button" className="text-gray-500 hover:text-red-600" onClick={cart.clear}>خالی کردن سبد</button>}
      </div>
    </div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-3">
        <div className="rounded-2xl bg-white px-4 py-3 text-xs font-bold">
          {!cart.ready ? <Skeleton className="h-4 w-28" /> : <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 accent-[#e06d69]" disabled={!lines.length}
              checked={lines.length > 0 && lines.every(line => !line.excluded)}
              ref={element => { if (element) element.indeterminate = lines.some(line => line.excluded) && lines.some(line => !line.excluded); }}
              onChange={event => cart.select(null, event.target.checked)} />
            انتخاب همه ({toFa(count)} کالا)
          </label>}
        </div>
        <CartContents />
        {saved.length > 0 && <section className={panel}>
          <h2 className="mb-3 text-sm font-bold">ذخیره برای بعد ({toFa(saved.length)})</h2>
          {saved.map(line => <div key={line.variantId} className="mb-2 flex items-center gap-2 rounded-xl bg-gray-50 p-2 text-xs">
            <img src={line.image} alt="" className="size-12 rounded-lg object-cover" /><span className="flex-1 font-bold">{line.name}</span>
            <button type="button" onClick={() => cart.restore(line)} className="rounded-lg bg-white px-3 py-2 font-bold">انتقال به سبد</button>
          </div>)}
        </section>}
        {recommendations.map(collection => <section key={collection.slug} className={panel}>
          <h2 className="mb-3 text-sm font-bold">{collection.title}</h2>
          <div className="grid gap-2 sm:grid-cols-2">{collection.products.filter(product => product.live?.available).map(product => (
            <article key={product.id} className="flex items-center gap-3 rounded-xl border border-gray-100 p-2 text-xs">
              <Link href={productHref(product, product.collectionVariantId)}><img src={product.img} alt="" loading="lazy" className="size-14 rounded-lg object-cover" /></Link>
              <div className="min-w-0 flex-1"><Link href={productHref(product, product.collectionVariantId)} className="block truncate font-bold">{product.name}</Link>
                {product.live?.priceIrr && <p className="mt-1 font-bold text-[#a33e3c]">{format(amount(product.live.priceIrr))}</p>}
                {product.simpleCartVariantId && <button type="button" className="mt-1 underline" onClick={() => cart.add({
                  productId: String(product.id), variantId: product.simpleCartVariantId!, name: product.name, slug: product.slug,
                  image: product.img, quantity: 1, price: product.live?.priceIrr, originalPrice: product.live?.originalIrr,
                })}>افزودن به سبد</button>}
              </div>
            </article>
          ))}</div>
        </section>)}
      </div>
      <aside className="space-y-3 lg:self-start">
        <CartSummary />
        <section className={panel}><h2 className="flex items-center gap-2 text-sm font-bold"><Phone className="size-4 text-[#a33e3c]" /> سوالی درباره سفارش داری؟</h2>
          <Link href="/contact" className="mt-3 block rounded-lg bg-[#fbefef] p-2 text-center text-xs font-bold text-[#a33e3c]">تماس با پشتیبانی</Link></section>
      </aside>
    </div>
    <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {[{ Icon: Truck, label: 'ارسال سفارش' }, { Icon: Refresh, label: 'شرایط بازگشت' }, { Icon: Lock, label: 'پرداخت امن' }, { Icon: Clock, label: 'پشتیبانی' }].map(({ Icon, label }) => <div key={label} className="flex items-center gap-2 rounded-xl bg-white p-3 text-xs font-bold"><Icon className="size-4 text-[#a33e3c]" />{label}</div>)}
    </div>
  </div>;
}
