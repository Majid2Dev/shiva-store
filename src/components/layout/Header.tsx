'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { LOGOS, STORE_NAME } from '@/lib/brand';
import { CartContents, CartSummary } from '@/components/cart/CartView';
import { useGuestCart } from '@/components/cart/GuestCart';
import { useShop } from '@/components/cart/ShopProvider';
import { AuthModal } from '@/components/account/AuthModal';
import { PRODUCTS, type Product } from '@/lib/catalog/preview';
import { MENU, TRENDING, IMG } from '@/lib/data';
import { productHref } from '@/lib/product-href';
import { categoryHref, type StoreCategory } from '@/lib/categories';
import { faNum, toFa } from '@/lib/format';
import {
  Bag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Close,
  Home,
  Phone,
  Search,
  Star,
  Tag,
  Trash,
  Truck,
  User,
} from '@/components/Icons';
import { QtyStepper } from '@/components/ui';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const categoryPage = pathname === "/category" || pathname?.startsWith("/category/");
  const { items, count: previewCount, total, remove, setQty } = useShop();
  const guestCart = useGuestCart();
  const count = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? previewCount : guestCart.lines.reduce((sum, line) => sum + line.quantity, 0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [drawerSub, setDrawerSub] = useState<number | null>(0);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [mobileCart, setMobileCart] = useState(false);
  const [auth, setAuth] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
        setDrawer(false);
        setMobileSearch(false);
        setMobileCart(false);
      }
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer || mobileSearch || mobileCart || auth ? 'hidden' : '';
  }, [drawer, mobileSearch, mobileCart, auth]);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1') return;
    const controller = new AbortController();
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

    fetch(basePath + '/api/categories/', { signal: controller.signal })
      .then(async response => {
        if (!response.ok) return;
        const result = await response.json() as { items: StoreCategory[] };
        if (!controller.signal.aborted) setCategories(result.items);
      })
      .catch(() => { /* Keep the category index link available. */ });

    return () => controller.abort();
  }, []);

  const categoryMenu = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1'
    ? MENU.map(item => ({
      id: item.name, name: item.name, href: categoryHref(),
      items: item.items.map(name => ({ id: name, name, href: categoryHref() })),
    }))
    : categories.filter(category => category.parentId === null).map(category => ({
      id: category.id, name: category.name, href: categoryHref(category.slug, categories),
      items: categories.filter(child => child.parentId === category.id).map(child => ({
        id: child.id, name: child.name, href: categoryHref(child.slug, categories),
      })),
    }));

  const term = query.trim();
  const searchVisible = searchOpen || mobileSearch;
  const [results, setResults] = useState<{ term: string; products: Product[] | null }>();
  const [retry, setRetry] = useState(0);
  const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';

  useEffect(() => {
    if (!searchVisible || !term || preview) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const path = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/products/?' + new URLSearchParams({ search: term });
        const response = await fetch(path, { signal: controller.signal });
        if (!response.ok) throw new Error('Search failed');
        const { products } = await response.json();
        if (!Array.isArray(products)) throw new Error('Invalid search results');
        if (!controller.signal.aborted) setResults({ term, products });
      } catch {
        if (!controller.signal.aborted) setResults({ term, products: null });
      }
    }, 250);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [term, searchVisible, retry, preview]);

  const products = preview ? PRODUCTS.filter(product => product.name.includes(term) || product.brand.includes(term)).slice(0, 6)
    : results?.term === term ? results.products : undefined;
  const allResults = '/products/?' + new URLSearchParams({ search: term });
  const closeSearch = () => { setSearchOpen(false); setMobileSearch(false); };
  const submitSearch = () => {
    if (!term) { setSearchOpen(true); return; }
    closeSearch();
    router.push(allResults);
  };

  const searchResults = term && (
    <div className="space-y-1" aria-live="polite" aria-busy={products === undefined}>
      {products === undefined ? (
        <div role="status">
          <span className="sr-only">در حال جست‌وجوی محصولات</span>
          {[0, 1, 2].map(index => <div key={index} aria-hidden="true" className="flex items-center gap-3 p-2.5 motion-safe:animate-pulse">
            <div className="size-10 rounded-lg bg-gray-200" />
            <div className="flex-1 space-y-2"><div className="h-3 w-2/3 rounded bg-gray-200" /><div className="h-2 w-1/3 rounded bg-gray-100" /></div>
          </div>)}
        </div>
      ) : products === null ? (
        <div className="py-4 text-center text-sm text-gray-600">
          دریافت نتایج ممکن نشد. <button type="button" className="text-[#a33e3c] underline" onClick={() => { setResults(undefined); setRetry(value => value + 1); }}>تلاش دوباره</button>
        </div>
      ) : products.length === 0 ? (
        <p className="py-5 text-center text-sm text-gray-500">محصولی برای «{term}» پیدا نشد.</p>
      ) : products.map(product => (
        <Link key={product.id} href={productHref(product)} onClick={closeSearch}
          className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#e06d69]/5">
          <img src={product.img} alt="" className="size-10 shrink-0 rounded-lg bg-[#f1f1f4] object-cover" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm text-gray-800">{product.name}</span>
            <span className="block text-[10px] text-gray-500">{product.cat}</span>
          </span>
          <ChevronLeft className="h-4 w-4 shrink-0 text-gray-400" />
        </Link>
      ))}
    </div>
  );

  return (
    <>
      {/* لایه بسته‌شدن دراپ‌داون‌ها */}
      {(searchOpen || cartOpen) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setSearchOpen(false);
            setCartOpen(false);
          }}
        />
      )}

      <header className="fixed inset-x-0 top-2 z-40 mx-auto w-[calc(100%-1rem)] max-w-7xl rounded-xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] md:top-[40px] md:rounded-2xl">
        {categoryPage && (
          <div className="flex items-center gap-2 px-2 py-2 md:hidden">
            <Link href={pathname?.replace(/\/$/, '') === '/category' ? '/' : '/category'} aria-label="بازگشت" className="grid size-11 place-items-center rounded-lg hover:bg-gray-50">
              <ChevronRight className="size-5" />
            </Link>
            <span className="me-auto text-sm font-bold">دسته‌بندی‌ها</span>
            <button type="button" onClick={() => setMobileSearch(true)} aria-label="جست‌وجو"
              className="grid size-11 place-items-center rounded-lg hover:bg-gray-50"><Search className="size-5" /></button>
            <Link href="/cart" aria-label="سبد خرید" className="grid size-11 place-items-center rounded-lg hover:bg-gray-50"><Bag className="size-5" /></Link>
          </div>
        )}
        {/* ردیف اول */}
        <div className={`items-center gap-2 px-3 pb-3 pt-3 sm:gap-3 sm:px-4 sm:pt-4 md:flex md:gap-8 md:px-8 md:pb-4 md:pt-6 ${categoryPage ? "hidden" : "flex"}`}>
          <Link href="/" className="shrink-0 select-none">
            <Image src={LOGOS.header} alt={STORE_NAME} width={132} height={60} preload className="h-10 w-auto object-contain sm:h-12" />
          </Link>

          {/* جستجو دسکتاپ */}
          <div className="relative mx-auto hidden min-w-0 max-w-2xl flex-1 md:block">
            <input
              value={query}
              maxLength={100}
              aria-label="جست‌وجوی محصول"
              onKeyDown={event => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) submitSearch(); }}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                setSearchOpen(true);
                setTouched(true);
              }}
              onClick={() => setSearchOpen(true)}
              type="text"
              placeholder="جستجوی محصول ..."
              className="w-full rounded-full bg-[#f1f1f4] py-3 pl-12 pr-5 text-sm text-gray-700 placeholder-gray-400 outline-none transition focus:bg-white focus:ring-2 focus:ring-[#e06d69]/30"
            />
            <button type="button" onClick={submitSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-[#e06d69]" aria-label="جستجو">
              <Search className="h-5 w-5" />
            </button>

            {searchOpen && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-500">
                    {query ? (
                      <>
                        جستجو برای: <span className="text-[#e06d69]">{query}</span>
                      </>
                    ) : (
                      'پیشنهادات پرطرفدار'
                    )}
                  </h4>
                  <button onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-gray-600" aria-label="بستن">
                    <Close className="h-4 w-4" />
                  </button>
                </div>

                {!query && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {TRENDING.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setQuery(t)}
                        className="rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-medium text-[#e06d69] transition-colors hover:bg-[#e06d69] hover:text-white"
                      >
                        # {t}
                      </button>
                    ))}
                  </div>
                )}

                <div className="max-h-72 space-y-1 overflow-y-auto thin-scroll">
                  {searchResults}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                  <button onClick={() => setQuery('')} className="text-[11px] text-gray-400 hover:text-gray-600">
                    پاک کردن جستجو
                  </button>
                  {!!products?.length && term && <Link href={allResults} onClick={closeSearch} className="flex items-center gap-1 text-xs font-bold text-[#e06d69]">
                    مشاهده همه نتایج
                    <ChevronLeft className="h-3 w-3" />
                  </Link>}
                </div>
              </div>
            )}
          </div>

          {/* دکمه‌ها */}
          <div className="ms-auto flex items-center gap-1 sm:gap-2 md:ms-0 md:gap-4">
            <button
              onClick={() => setMobileSearch(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-[#f1f1f4] hover:text-[#e06d69] md:hidden"
              aria-label="جستجو"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* سبد خرید دسکتاپ */}
            <div className="relative hidden md:block">
              <button
                onClick={() => {
                  setCartOpen(value => !value);
                  setSearchOpen(false);
                }}
                className="relative flex shrink-0 flex-col items-center gap-1 text-[#e06d69] transition-colors"
              >
                <Bag className="h-7 w-7" />
                <span className="text-[11px] font-medium">سبد خرید</span>
                {count > 0 && (
                  <span className="absolute -right-2 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#e06d69] text-[10px] font-bold text-white ring-2 ring-white">
                    {toFa(count)}
                  </span>
                )}
              </button>

              {cartOpen && (
                <div className="absolute left-0 top-full z-50 mt-2 w-[420px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
                  <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">سبد خرید شما</h4>
                      <p className="mt-0.5 text-[11px] text-gray-400">{toFa(count)} محصول</p>
                    </div>
                    {count > 0 && (
                      <span className="rounded-full bg-[#e06d69]/10 px-2.5 py-1 text-[10px] font-bold text-[#e06d69]">فعال</span>
                    )}
                    <button
                      onClick={() => setCartOpen(false)}
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-gray-100"
                      aria-label="بستن"
                    >
                      <Close className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>

                  {preview ? <>
                  <div className="max-h-96 overflow-y-auto thin-scroll">
                    {items.map((item) => (
                      <div key={item.id + item.size} className="flex gap-3 border-b border-gray-50 p-4 transition-colors hover:bg-gray-50/50">
                        <div className="relative shrink-0">
                          <img src={item.img} alt={item.name} className="h-24 w-20 rounded-lg border border-gray-100 object-cover" />
                          <span className="absolute right-1.5 top-1.5 h-4 w-4 rounded-full ring-1 ring-white" style={{ background: item.colorHex }} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h5 className="truncate text-xs font-bold text-gray-800">{item.name}</h5>
                          <p className="mt-0.5 text-[10px] text-gray-400">
                            {item.code} • {item.size}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <QtyStepper small value={item.qty} onChange={(v) => setQty(item.id, v)} />
                            <span className="text-xs font-extrabold text-[#e06d69]">{faNum(item.price * item.qty)} ت</span>
                          </div>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          className="flex h-7 w-7 shrink-0 items-center justify-center self-start rounded-full text-gray-300 transition-colors hover:bg-red-50 hover:text-red-500"
                          aria-label="حذف"
                        >
                          <Trash className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {items.length === 0 && (
                      <div className="py-12 text-center">
                        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                          <Bag className="h-7 w-7 text-gray-400" strokeWidth={1.5} />
                        </div>
                        <p className="text-sm text-gray-500">سبد خرید شما خالی است</p>
                      </div>
                    )}
                  </div>

                  {count > 0 && (
                    <div className="space-y-3 border-t border-gray-100 bg-gray-50/80 p-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">جمع سبد:</span>
                        <span className="font-bold text-gray-800">{faNum(total)} تومان</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">هزینه ارسال:</span>
                        <span className="font-bold text-emerald-600">محاسبه در مرحله بعد</span>
                      </div>
                      <Link
                        href="/checkout"
                        onClick={() => setCartOpen(false)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#e06d69] py-3 text-sm font-bold text-white shadow-lg shadow-[#e06d69]/20 transition-all hover:bg-[#d45853]"
                      >
                        ادامه فرایند خرید
                        <ChevronLeft className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/cart"
                        onClick={() => setCartOpen(false)}
                        className="block text-center text-xs text-gray-500 hover:text-[#e06d69]"
                      >
                        مشاهده سبد خرید کامل
                      </Link>
                    </div>
                  )}
                  </> : <>
                    <CartContents compact onNavigate={() => setCartOpen(false)} />
                    {count > 0 && <CartSummary compact onNavigate={() => setCartOpen(false)} />}
                  </>}
                </div>
              )}
            </div>

            {/* سبد موبایل */}
            <button
              onClick={() => { if (preview) setMobileCart(true); else router.push("/cart"); }}
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#e06d69] transition-colors hover:bg-[#f1f1f4] md:hidden"
              aria-label="سبد خرید"
            >
              <Bag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#e06d69] text-[10px] font-bold text-white ring-2 ring-white">
                  {toFa(count)}
                </span>
              )}
            </button>

            <button
              onClick={() => setAuth(true)}
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#e06d69] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#d45853] sm:flex md:px-5 md:py-2.5 md:text-sm"
            >
              <User className="h-4 w-4" />
              <span className="whitespace-nowrap">ورود \ عضویت</span>
            </button>

            <button
              onClick={() => setDrawer(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-[#f1f1f4] md:hidden"
              aria-label="منو"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* منوی اصلی دسکتاپ */}
        <nav className="hidden items-center justify-between px-8 pb-6 pt-1 text-[13px] font-medium text-gray-700 md:flex">
          <ul className="flex items-center gap-5">
            <li>
              <Link href="/" className="transition-colors hover:text-[#e06d69]">
                فروشگاه لیو
              </Link>
            </li>

            {!categoryMenu.length && <li><Link href={categoryHref()} className="transition-colors hover:text-[#e06d69]">دسته‌بندی‌ها</Link></li>}
            {categoryMenu.map((m) => (
              <li key={m.id} className="group/category relative">
                <Link href={m.href} className="flex items-center gap-1 transition-colors hover:text-[#e06d69]">
                  {m.name}
                  {m.items.length > 0 && <ChevronDown className="h-3 w-3 text-gray-400" />}
                </Link>
                {m.items.length > 0 && (
                  <div className="absolute right-0 top-full z-40 hidden w-48 pt-3 group-hover/category:block group-focus-within/category:block">
                    <ul className="rounded-xl border border-gray-100 bg-white py-2 text-sm text-gray-600 shadow-xl">
                      {m.items.map((item) => (
                        <li key={item.id}>
                          <Link href={item.href} className="block px-4 py-2 transition-colors hover:bg-[#e06d69]/5 hover:text-[#e06d69]">
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}

            <li>
              <Link href="/products" className="transition-colors hover:text-[#e06d69]">
                تخفیفات امروز
              </Link>
            </li>
            <li>
              <Link href="/products" className="flex items-center gap-1 text-[#e06d69] transition-opacity hover:opacity-80">
                <Star className="h-3.5 w-3.5" />
                ارسال رایگان
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-6">
            <a href="tel:01791513204" className="flex items-center gap-2 transition-colors hover:text-[#e06d69]">
              <span className="tracking-wide">۰۱۷۹۱۵۱۳۲۰۴</span>
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </nav>

        {/* منوی موبایل */}
        {drawer && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDrawer(false)} />
            <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                <Image src={LOGOS.header} alt={STORE_NAME} width={88} height={40} className="h-7 w-auto object-contain" />
                <button onClick={() => setDrawer(false)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100" aria-label="بستن">
                  <Close className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <div className="bg-gradient-to-l from-[#e06d69] to-[#d45853] px-5 py-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                    <User className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">خوش آمدید!</p>
                    <p className="text-[11px] text-white/80">برای تجربه بهتر وارد شوید</p>
                  </div>
                  <button
                    onClick={() => {
                      setDrawer(false);
                      setAuth(true);
                    }}
                    className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold text-[#e06d69]"
                  >
                    ورود
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-2 py-3">
                <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5">
                  <Home className="h-5 w-5 text-[#e06d69]" strokeWidth={1.8} />
                  فروشگاه لیو
                </Link>

                {!categoryMenu.length && <Link href={categoryHref()} className="block rounded-xl px-3 py-3 text-sm font-medium text-gray-700">دسته‌بندی‌ها</Link>}
                {categoryMenu.map((m, idx) => (
                  <div key={m.id} className="border-b border-gray-100 last:border-0">
                    {m.items.length === 0 ? (
                      <Link href={m.href} className="block rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5">{m.name}</Link>
                    ) : <button
                      onClick={() => setDrawerSub(drawerSub === idx ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5"
                    >
                      <span>{m.name}</span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${drawerSub === idx ? 'rotate-180' : ''}`} />
                    </button>}
                    {m.items.length > 0 && drawerSub === idx && (
                      <div className="px-3 pb-2">
                        <Link href={m.href} className="block px-2 py-2 text-[13px] text-gray-500">همه {m.name}</Link>
                        {m.items.map((item) => (
                          <Link
                            key={item.id}
                            href={item.href}
                            className="block px-2 py-2 text-[13px] text-gray-500 transition-all hover:pr-3 hover:text-[#e06d69]"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <Link href="/products" className="mt-2 flex items-center gap-3 rounded-xl bg-[#e06d69]/5 px-3 py-3 text-sm font-medium text-[#e06d69]">
                  <Tag className="h-5 w-5" strokeWidth={1.8} />
                  تخفیفات امروز
                </Link>
                <Link href="/products" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5">
                  <Truck className="h-5 w-5 text-[#e06d69]" strokeWidth={1.8} />
                  ارسال رایگان
                </Link>
                <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5">
                  <User className="h-5 w-5 text-[#e06d69]" strokeWidth={1.8} />
                  حساب کاربری
                </Link>
                <a href="tel:01791513204" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-[#e06d69]/5">
                  <Phone className="h-5 w-5 text-[#e06d69]" strokeWidth={1.8} />
                  ۰۱۷۹۱۵۱۳۲۰۴
                </a>
              </div>
            </div>
          </div>
        )}

        {/* جستجوی موبایل */}
        {mobileSearch && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-white md:hidden">
            <div className="flex items-center gap-2 border-b border-gray-100 p-3">
              <div className="relative flex-1">
                <input
                  autoFocus
                  maxLength={100}
                  aria-label="جست‌وجوی محصول"
                  onKeyDown={event => { if (event.key === 'Enter' && term && !event.nativeEvent.isComposing) submitSearch(); }}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجوی محصول ..."
                  className="w-full rounded-full bg-[#f1f1f4] py-2.5 pl-10 pr-4 text-sm outline-none"
                />
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
              <button onClick={() => setMobileSearch(false)} className="px-2 text-sm text-gray-500">
                بستن
              </button>
            </div>
            <div className="p-4">
              {!term && <>
              <p className="mb-2 text-[11px] font-bold text-gray-500">پیشنهادات پرطرفدار</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {TRENDING.map((t) => (
                  <button
                    key={t}
                    onClick={() => setQuery(t)}
                    className="rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-medium text-[#e06d69]"
                  >
                    # {t}
                  </button>
                ))}
              </div>
              </>}
              {searchResults}
              {!!products?.length && term && <Link href={allResults} onClick={closeSearch} className="mt-4 inline-block text-sm font-bold text-[#a33e3c]">مشاهده همه نتایج</Link>}
            </div>
          </div>
        )}

        {/* سبد خرید موبایل */}
        {mobileCart && (
          <div className="fixed inset-0 z-50 flex flex-col bg-white md:hidden">
            <div className="flex items-center justify-between border-b border-gray-100 p-4">
              <h4 className="text-sm font-bold text-gray-800">سبد خرید ({toFa(count)})</h4>
              <button onClick={() => setMobileCart(false)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100">
                <Close className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {items.map((item) => (
                <div key={item.id + item.size} className="mb-3 flex gap-3 rounded-2xl border border-gray-100 p-3">
                  <img src={item.img} alt={item.name} className="h-24 w-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-800">{item.name}</p>
                    <p className="mt-0.5 text-[10px] text-gray-400">
                      {item.code} • {item.size}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper small value={item.qty} onChange={(v) => setQty(item.id, v)} />
                      <span className="text-xs font-extrabold text-[#e06d69]">{faNum(item.price * item.qty)} ت</span>
                    </div>
                  </div>
                </div>
              ))}
              {items.length === 0 && <p className="py-16 text-center text-sm text-gray-500">سبد خرید شما خالی است</p>}
            </div>
            <div className="space-y-3 border-t border-gray-100 bg-gray-50 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">جمع سبد:</span>
                <span className="font-bold text-gray-800">{faNum(total)} تومان</span>
              </div>
              <Link href="/checkout" className="block rounded-xl bg-[#e06d69] py-3 text-center text-sm font-bold text-white">
                ادامه فرایند خرید
              </Link>
            </div>
          </div>
        )}
      </header>

      <AuthModal open={auth} onClose={() => setAuth(false)} />
    </>
  );
}
