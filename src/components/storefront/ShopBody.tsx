'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { applyFacetQuery, type CatalogFacet } from '@/lib/catalog/facets';
import type { StoreCategory } from '@/lib/categories';
import type { Product } from '@/lib/catalog/preview';
import { PRODUCTS } from '@/lib/catalog/preview';
import { faNum, toFa } from '@/lib/format';
import { ShopCard } from '@/components/storefront/cards';
import { ProductGridSkeleton } from '@/components/Skeleton';
import { ChevronDown, ChevronLeft, ChevronRight, Filter, Grid, List, Search } from '@/components/Icons';

const CATS = ['همه محصولات', 'زنانه', 'مردانه'];

const SORTS = ['جدیدترین', 'ارزان‌ترین', 'گران‌ترین', 'محبوب‌ترین', 'بیشترین تخفیف'];

type LivePage = { products: Product[]; totalItems: number; totalPages: number; facets?: CatalogFacet[] };
const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';

export function ShopBody({ categories = [], initialCategory = '', initialSearch = '', saleOnly = false, embedded = false }: {
  categories?: StoreCategory[];
  initialCategory?: string;
  initialSearch?: string;
  saleOnly?: boolean;
  embedded?: boolean;
}) {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState('جدیدترین');
  const [sortOpen, setSortOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const initialCat = preview ? 'همه محصولات' : categories.some(item => item.id === initialCategory) ? initialCategory : '';
  const [cat, setCat] = useState(initialCat);
  const [query, setQuery] = useState(initialSearch);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10000000);
  const [inStock, setInStock] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [page, setPage] = useState(1);
  const [facets, setFacets] = useState<Record<string, string[]>>({});
  const [facetMessage, setFacetMessage] = useState('');

  const [result, setResult] = useState<{ query: string; category: string; data: LivePage | null }>();
  const [retry, setRetry] = useState(0);
  const apiQuery = new URLSearchParams({ page: String(page) });
  if (cat && !preview) {
    apiQuery.set('categoryId', cat);
    apiQuery.set('descendants', 'true');
    apiQuery.set('facets', 'true');
    applyFacetQuery(apiQuery, facets);
  }
  if (query.trim()) apiQuery.set('search', query.trim());
  if (min > 0) apiQuery.set('minPrice', String(min * 10));
  if (max < 10000000) apiQuery.set('maxPrice', String(max * 10));
  if (saleOnly) apiQuery.set('onSale', 'true');
  if (inStock) apiQuery.set('inStock', 'true');
  if (sort === 'ارزان‌ترین') apiQuery.set('sort', 'priceAsc');
  if (sort === 'گران‌ترین') apiQuery.set('sort', 'priceDesc');
  const request = apiQuery.toString();

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(prefix + '/api/products/?' + request, { signal: controller.signal });
        if (!response.ok) throw new Error('Catalog unavailable');
        const data = await response.json() as LivePage;
        if (!controller.signal.aborted) setResult({ query: request, category: cat, data });
      } catch {
        if (!controller.signal.aborted) setResult({ query: request, category: cat, data: null });
      }
    }, 200);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [request, retry, cat]);

  const list = useMemo(() => {
    if (!preview) return [];
    let l = PRODUCTS.filter((p) => {
      if (cat !== 'همه محصولات' && p.cat !== cat) return false;
      if (query && !p.name.includes(query) && !p.brand.includes(query)) return false;
      if (p.price < min || p.price > max) return false;
      if (inStock && p.stock === 0) return false;
      if (onSale && p.discount === 0) return false;
      return true;
    });
    if (sort === 'ارزان‌ترین') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'گران‌ترین') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'محبوب‌ترین') l = [...l].sort((a, b) => b.reviews - a.reviews);
    if (sort === 'بیشترین تخفیف') l = [...l].sort((a, b) => b.discount - a.discount);
    return l;
  }, [cat, query, min, max, inStock, onSale, sort]);

  const perPage = 6;
  const matching = result?.query === request ? result : undefined;
  const loading = !preview && !matching;
  const failure = !preview && matching?.data === null;
  const count = preview ? list.length : matching?.data?.totalItems ?? 0;
  const pages = Math.max(1, preview ? Math.ceil(list.length / perPage) : matching?.data?.totalPages ?? 0);
  const current = Math.min(page, pages);
  const results = preview ? list.slice((current - 1) * perPage, current * perPage) : matching?.data?.products ?? [];
  const [expiredThrough, setExpiredThrough] = useState(0);
  const shown = saleOnly ? results.filter(p => p.discount > 0 && (p.live?.offerEnd ?? Infinity) > expiredThrough) : results;
  const nextExpiry = saleOnly ? Math.min(...shown.map(p => p.live?.offerEnd ?? Infinity)) : Infinity;
  useEffect(() => {
    if (!Number.isFinite(nextExpiry)) return;
    const timer = setTimeout(() => {
      const now = Date.now();
      setExpiredThrough(now);
      if (now >= nextExpiry) setRetry(value => value + 1);
    }, Math.min(nextExpiry - Date.now(), 2_147_483_647));
    return () => clearTimeout(timer);
  }, [nextExpiry, expiredThrough]);
  const categoryChoices = preview ? CATS.map(n => ({ n, id: n, c: n === 'همه محصولات' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === n).length })) :
    [{ n: 'همه محصولات', id: '', c: undefined }, ...categories.map(item => ({ n: item.name, id: item.id, c: undefined }))];

  const availableFacets = result?.category === cat ? result.data?.facets ?? [] : [];
  function selectFacet(key: string, values: string[]) {
    const next = { ...facets };
    if (values.length) next[key] = values;
    else delete next[key];
    if (values.length > 20 || Object.keys(next).filter(key => key !== 'brand').length > 8) {
      setFacetMessage('حداکثر ۸ مشخصه و ۲۰ گزینه برای هر مشخصه قابل انتخاب است.');
      return;
    }
    setFacetMessage('');
    setFacets(next);
    setPage(1);
  }

  return (
    <div className={embedded ? undefined : "mx-auto max-w-7xl px-4 pb-8"}>
      {/* سرصفحه */}
      {!embedded && <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <nav className="mb-3 flex items-center gap-1.5 text-[10px] text-gray-400">
            <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href="/products" className="hover:text-[#e06d69]">فروشگاه</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-gray-600">{saleOnly ? 'تخفیفات امروز' : 'همه محصولات'}</span>
          </nav>
          <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[10px] font-bold text-[#e06d69]">
            کالکشن پاییزه ۱۴۰۵
          </span>
          <h1 className="text-2xl font-black text-gray-800 md:text-3xl">
            {saleOnly ? 'تخفیفات امروز' : 'فروشگاه لیو'}
          </h1>
        </div>

        <div className="flex flex-col items-start gap-1 md:items-end">
          <p className="text-[11px] font-bold text-gray-600">
            {toFa(count)} محصول
          </p>
          <p className="flex items-center gap-1 text-[10px] text-gray-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-3.5 w-3.5 text-[#e06d69]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            هزینهٔ ارسال را پیش از ثبت سفارش ببینید
          </p>
        </div>
      </div>}

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        {/* سایدبار فیلتر */}
        <div className="lg:hidden">
          <button type="button" aria-expanded={filtersOpen} aria-controls="shop-filters"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex min-h-11 w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 text-sm font-bold">
            <span>فیلتر محصولات{Object.keys(facets).length > 0 && ' (' + toFa(Object.keys(facets).length) + ')'}</span>
            <Filter className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <aside id="shop-filters" className={`space-y-3 lg:block ${filtersOpen ? '' : 'hidden'}`} aria-label="فیلترهای محصول">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-gray-800">فیلتر و جستجو</h3>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e06d69]/10">
                <Filter className="h-4 w-4 text-[#e06d69]" />
              </span>
            </div>
            <div className="relative">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                maxLength={100} placeholder="جستجو در محصولات…"
                className="w-full rounded-xl border border-gray-200 bg-[#fafafa] py-2.5 pl-9 pr-3 text-[11px] outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
              />
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {!embedded && <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center justify-between text-sm font-extrabold text-gray-800">
              دسته‌بندی
              <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
            </h3>
            <ul className="space-y-1">
              {categoryChoices.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setCat(c.id);
                      setFacets({});
                      setFacetMessage('');
                      setPage(1);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[11px] transition-colors ${
                      cat === c.id ? 'bg-[#e06d69]/10 font-bold text-[#e06d69]' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <ChevronLeft className="h-3 w-3 text-gray-300" />
                      {c.n}
                    </span>
                    {c.c !== undefined && <span className={cat === c.id ? 'text-[#e06d69]' : 'text-gray-400'}>({toFa(c.c)})</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>}

          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <h3 className="mb-4 flex items-center justify-between text-sm font-extrabold text-gray-800">
              محدوده قیمت
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e06d69]/10">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 text-[#e06d69]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
              </span>
            </h3>

            <div className="mb-3 flex items-center justify-between text-[10px] text-gray-400">
              <span>از</span>
              <span>تا</span>
            </div>

            {/* هیستوگرام */}
            <div className="mb-3 flex h-16 items-end justify-between gap-1">
              {[30, 45, 60, 40, 55, 70, 50, 35, 25, 20, 55, 90].map((h, i) => (
                <span
                  key={i}
                  className={`w-full rounded-t ${h > 60 ? 'bg-[#e06d69]' : 'bg-[#e06d69]/25'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="mb-3 space-y-2">
              <input
                type="range"
                min={0}
                max={10000000}
                step={100000}
                value={min}
                onChange={(e) => { setMin(Math.min(max, Number(e.target.value))); setPage(1); }}
                className="w-full accent-[#e06d69]"
              />
              <input
                type="range"
                min={0}
                max={10000000}
                step={100000}
                value={max}
                onChange={(e) => { setMax(Math.max(min, Number(e.target.value))); setPage(1); }}
                className="w-full accent-[#e06d69]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="flex-1 rounded-lg bg-[#f7f7f8] px-2 py-1.5 text-center text-[10px] font-bold text-gray-600">{faNum(min)}</span>
              <span className="flex-1 rounded-lg bg-[#f7f7f8] px-2 py-1.5 text-center text-[10px] font-bold text-gray-600">{faNum(max)}</span>
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-gray-100 bg-white p-4">
            <Toggle label="فقط کالاهای موجود" checked={inStock} onChange={value => { setInStock(value); setPage(1); }} />
            {preview && <Toggle label="فقط تخفیف‌دارها" checked={onSale} onChange={setOnSale} />}
          </div>
          {!preview && cat && (availableFacets.length > 0 || Object.keys(facets).length > 0) && (
            <section className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4" aria-label="ویژگی‌های قابل فیلتر">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold">ویژگی‌های محصول</h3>
                {Object.keys(facets).length > 0 && <button type="button" className="min-h-9 text-xs text-[#a33e3c] underline"
                  onClick={() => { setFacets({}); setFacetMessage(''); setPage(1); }}>پاک‌کردن ویژگی‌ها</button>}
              </div>
              {facetMessage && <p role="status" className="text-xs text-[#a33e3c]">{facetMessage}</p>}
              {availableFacets.map(facet => (
                <fieldset key={facet.key} className="border-t border-gray-100 pt-2">
                  <legend className="px-1 text-sm font-bold">{facet.label}{facet.unit ? ' (' + facet.unit + ')' : ''}</legend>
                  {facet.kind === 'Decimal' ? (
                    <form key={(facets[facet.key] ?? []).join(',')} className="flex flex-wrap gap-2" onSubmit={event => {
                      event.preventDefault();
                      const form = new FormData(event.currentTarget);
                      const range = ['min', 'max'].map(key => String(form.get(key) ?? '').trim().replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) % 16)).replace('٫', '.'));
                      if (range.some(value => value && !/^-?[0-9]{1,13}(\.[0-9]{1,6})?$/.test(value)) ||
                        (range[0] && range[1] && Number(range[0]) > Number(range[1]))) {
                        setFacetMessage('بازهٔ عددی را بررسی کنید.');
                        return;
                      }
                      selectFacet(facet.key, range.some(Boolean) ? range : []);
                    }}>
                      {(['min', 'max'] as const).map((key, index) => <label key={key} className="flex-1 text-xs">
                        {index === 0 ? 'از' : 'تا'}
                        <input name={key} inputMode="decimal" dir="ltr" defaultValue={facets[facet.key]?.[index]}
                          placeholder={facet[key]} className="mt-1 h-10 w-full rounded-lg border px-2" />
                      </label>)}
                      <button className="self-end rounded-lg border px-3 py-2 text-xs">اعمال</button>
                    </form>
                  ) : <div className="flex flex-wrap gap-2">
                    {facet.options.map(option => {
                      const values = facets[facet.key] ?? [];
                      const selected = values.includes(option.id);
                      return <button key={option.id} type="button" aria-pressed={selected} disabled={!selected && option.count === 0}
                        onClick={() => selectFacet(facet.key, selected ? values.filter(value => value !== option.id) : facet.multiple ? [...values, option.id] : [option.id])}
                        className={`min-h-10 rounded-full border px-3 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33e3c] disabled:opacity-40 ${selected ? 'border-[#a33e3c] bg-[#fae6e5] text-[#8b302f]' : 'border-gray-200 text-gray-700 hover:border-[#a33e3c]'}`}>
                        {selected && <span aria-hidden="true">✓ </span>}{option.label} <span className="opacity-70">({toFa(option.count)})</span>
                      </button>;
                    })}
                  </div>}
                </fieldset>
              ))}
            </section>
          )}
        </aside>

        {/* شبکه محصولات */}
        <div>
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('list')}
                aria-label="نمایش لیستی"
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  view === 'list' ? 'bg-[#e06d69] text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView('grid')}
                aria-label="نمایش شبکه‌ای"
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  view === 'grid' ? 'bg-[#e06d69] text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <button onClick={() => setSortOpen((v) => !v)} className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
                {sort}
                <ChevronDown className="h-3 w-3 text-gray-400" />
              </button>
              {sortOpen && (
                <ul className="absolute left-0 top-full z-20 mt-2 w-40 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-xl">
                  {(preview ? SORTS : SORTS.slice(0, 3)).map((s) => (
                    <li key={s}>
                      <button
                        onClick={() => {
                          setSort(s);
                          setPage(1);
                          setSortOpen(false);
                        }}
                        className={`block w-full px-4 py-2 text-right text-[11px] hover:bg-[#e06d69]/5 hover:text-[#e06d69] ${
                          sort === s ? 'font-bold text-[#e06d69]' : 'text-gray-600'
                        }`}
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <span className="text-[10px] text-gray-400">
              {toFa(count)} محصول
            </span>
          </div>

          {loading ? (
            <ProductGridSkeleton label="در حال دریافت محصولات" list={view === 'list'} columns={view === 'list' ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3'} count={6} />
          ) : failure ? (
            <div role="alert" className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
              <p>دریافت محصولات ممکن نشد.</p>
              <button onClick={() => setRetry(value => value + 1)} className="mt-3 text-xs font-bold text-[#e06d69]">تلاش دوباره</button>
            </div>
          ) : shown.length === 0 ? (
            <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
              <p className="text-sm font-bold text-gray-700">محصولی با این فیلترها پیدا نشد</p>
              <button
                onClick={() => {
                  setCat(initialCat);
                  setFacets({});
                  setFacetMessage('');
                  setPage(1);
                  setQuery('');
                  setMin(0);
                  setMax(10000000);
                  setInStock(false);
                  setOnSale(false);
                }}
                className="mt-3 text-[11px] font-bold text-[#e06d69]"
              >
                حذف همه فیلترها
              </button>
            </div>
          ) : (
            <div className={view === 'grid' ? 'grid grid-cols-2 gap-3 md:grid-cols-3' : 'space-y-3'}>
              {shown.map((p) => (
                <ShopCard key={p.id} p={p} view={view} />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-1.5">
              <button
                onClick={() => setPage(Math.max(1, current - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400"
                aria-label="قبلی"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              {Array.from({ length: Math.min(7, pages) }, (_, index) => Math.min(Math.max(0, current - 4), Math.max(0, pages - 7)) + index).map((i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                    current === i + 1 ? 'bg-[#e06d69] text-white shadow-lg shadow-[#e06d69]/25' : 'border border-gray-200 bg-white text-gray-600'
                  }`}
                >
                  {toFa(i + 1)}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(pages, current + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400"
                aria-label="بعدی"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)} className="flex w-full items-center justify-between py-1">
      <span className="text-[11px] text-gray-600">{label}</span>
      <span className={`relative h-5 w-9 rounded-full transition-colors ${checked ? 'bg-[#e06d69]' : 'bg-gray-200'}`}>
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${checked ? 'right-0.5' : 'right-[18px]'}`}
        />
      </span>
    </button>
  );
}
