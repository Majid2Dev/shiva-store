import Link from 'next/link';
import { imageUrl } from '@/lib/catalog/live';
import type { OrderSummary } from '@/lib/customer-orders';
import { formatRetailToman, toFa } from '@/lib/format';
import { productHref } from '@/lib/product-href';

function exactId(value?: number | string | null) {
  if (typeof value === 'number' && !Number.isSafeInteger(value)) return;
  if (value && /^[1-9]\d*$/.test(String(value))) return String(value);
}

function amount(value?: string | null) {
  return typeof value === 'string' && /^\d+$/.test(value) ? BigInt(value) : undefined;
}

export function OrderItems({ order }: { order: OrderSummary }) {
  const items = order.items;
  if (!Array.isArray(items) || !items.length) {
    return <p className="py-3 text-xs text-gray-500">جزئیات کالاهای این سفارش در دسترس نیست.</p>;
  }
  const irr = order.currency === 'IRR';
  const money = (value: bigint) => irr ? formatRetailToman(String(value)) + ' تومان' : toFa(String(value));
  return <div className="mt-2 rounded-xl bg-gray-50 px-3 text-xs">
    <h3 className="pt-3 font-bold">کالاها و قیمت‌های زمان ثبت سفارش</h3>
    {!irr && <p className="mt-2 text-gray-600">واحد پول این سفارش قدیمی مشخص نیست.</p>}
    <ul className="divide-y divide-gray-200">
      {items.map((item, index) => {
        const id = exactId(item.productId);
        const variant = exactId(item.variantId);
        const slug = item.productSlug?.trim();
        const href = id && slug ? productHref({ id, slug, live: true }, variant) : undefined;
        const name = item.productName || item.sku || 'کالای سفارش';
        const image = imageUrl(item.productImage);
        const quantity = item.numberOfRequest;
        const original = amount(item.staticPrice);
        const unit = amount(item.payableUnitPrice) ?? original;
        const total = amount(item.lineAmount) ?? (unit !== undefined && Number.isSafeInteger(quantity) && quantity > 0
          ? unit * BigInt(quantity) : undefined);
        const discounted = original !== undefined && unit !== undefined && original > unit;
        const percent = item.appliedDiscountPercentage;
        const title = <>
          <img src={image || (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/product-placeholder.svg'}
            width={40} height={40} loading="lazy" alt="" className="size-10 shrink-0 rounded-lg bg-white object-cover" />
          <span className="min-w-0 break-words font-bold leading-5">{name}</span>
        </>;
        return <li key={index} className="grid gap-2 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0">
            {href ? <Link href={href} className="inline-flex max-w-full items-center gap-2 text-[#a33e3c] underline-offset-4 hover:underline">{title}</Link>
              : <div className="flex items-center gap-2">{title}</div>}
            <p className="mt-1 flex flex-wrap gap-x-3 leading-6 text-gray-600">
              <span>{toFa(quantity)} عدد</span>
              {item.options?.map(option => <span key={option.attributeId}>{option.attributeLabel} {option.optionLabel}</span>)}
            </p>
          </div>
          <div className="space-y-1.5 sm:text-left">
            {discounted && <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <del className="text-gray-500">{money(original)}</del>
              <span className="rounded-md bg-rose-100 px-2 py-1 font-bold text-rose-800">
                {percent && percent > 0 ? toFa(percent) + '٪ تخفیف' : money(original - unit) + ' تخفیف هر عدد'}
              </span>
            </div>}
            <p className="text-gray-600">قیمت هر عدد {unit === undefined ? 'نامشخص' : money(unit)}</p>
            {total !== undefined && <p className="font-bold">جمع {money(total)}</p>}
          </div>
        </li>;
      })}
    </ul>
  </div>;
}
