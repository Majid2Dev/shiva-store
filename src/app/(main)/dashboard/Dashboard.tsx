'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/catalog/preview';
import { IMG } from '@/lib/data';
import { faNum, toFa } from '@/lib/format';
import { MiniCard } from '@/components/storefront/cards';
import { Stars } from '@/components/ui';
import { useShop } from '@/components/cart/ShopProvider';
import {
import { CONTACT } from '@/lib/brand';
  Bag,
  Bell,
  Box,
  Check,
  CheckCircle,
  ChevronLeft,
  Heart,
  Home,
  Mail,
  Phone,
  Pin,
  Refresh,
  Shield,
  Sparkles,
  Star,
  Wallet,
} from '@/components/Icons';

const NAV = [
  { k: 'dash', t: 'داشبورد', i: Home },
  { k: 'orders', t: 'سفارش‌های من', i: Bag },
  { k: 'tx', t: 'تراکنش‌ها', i: Wallet },
  { k: 'addr', t: 'آدرس‌ها', i: Pin },
  { k: 'wish', t: 'علاقه‌مندی‌ها', i: Heart },
  { k: 'support', t: 'پشتیبانی', i: Phone },
  { k: 'notif', t: 'اعلان‌ها', i: Bell },
  { k: 'profile', t: 'پروفایل', i: Shield },
] as const;

const ORDERS = [
  { id: 'PD-۹۸۲۳۴۱', status: 'ارسال شده', date: '۱۲ مهر ۱۴۰۵', amount: 4488900, img: IMG.panda, color: 'text-indigo-600 bg-indigo-50' },
  { id: 'PD-۹۸۲۳۱۵', status: 'تحویل شده', date: '۲ مهر ۱۴۰۵', amount: 1250000, img: IMG.shirt, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'PD-۹۸۱۷۷۰', status: 'تحویل شده', date: '۲۵ شهریور ۱۴۰۵', amount: 3499000, img: IMG.knit, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'PD-۹۸۱۲۲۰', status: 'لغو شده', date: '۱۸ شهریور ۱۴۰۵', amount: 850000, img: IMG.hoodie, color: 'text-red-500 bg-red-50' },
];

const TX = [
  { t: 'افزایش موجودی کیف پول', d: '۱۴ مهر ۱۴۰۵ - ۱۴:۳۰', a: 1000000, plus: true, i: Star },
  { t: 'خرید سفارش PD-۹۸۲۳۴۱', d: '۱۲ مهر ۱۴۰۵ - ۱۰:۱۵', a: 4488900, plus: false, i: Bag },
  { t: 'بازگشت وجه سفارش PD-۹۷۹۸۸۱', d: '۵ مهر ۱۴۰۵ - ۰۹:۰۰', a: 850000, plus: true, i: Refresh },
  { t: 'خرید سفارش PD-۹۸۲۳۱۵', d: '۲ مهر ۱۴۰۵ - ۱۹:۴۰', a: 1250000, plus: false, i: Bag },
];

const NOTIFS = [
  { t: 'سفارش شما ارسال شد', d: 'سفارش PD-۹۸۲۳۴۱ تحویل پست شد و کد رهگیری دارد.', time: '۵ دقیقه پیش', read: false },
  { t: 'کد تخفیف ویژه', d: '۲۰٪ تخفیف روی بافت‌های پاییزی تا پایان هفته.', time: '۲ ساعت پیش', read: false },
  { t: 'پاسخ تیکت پشتیبانی', d: 'تیکت شما درباره سایزبندی پاسخ داده شد.', time: 'دیروز', read: true },
  { t: 'به فروشگاه لیو خوش آمدید', d: 'حساب شما با موفقیت ساخته شد.', time: '۳ روز پیش', read: true },
];

const ADDRS = [
  { t: 'خانه', a: 'گلستان، گرگان، بلوار خلیج‌فارس، کوچه ۱۲، ساختمان نگین', p: '۰۹۱۲۳۴۵۶۷۸۹', def: true },
  { t: 'محل کار', a: 'گلستان، گرگان، خیابان شهید بهشتی، ساختمان آفتاب، طبقه ۳', p: '۰۹۱۲۳۴۵۶۷۸۹', def: false },
  { t: 'خانه پدری', a: 'گلستان، گنبد کاووس، خیابان امام خمینی، پلاک ۴۵', p: '۰۹۳۵۱۱۲۲۳۳۴', def: false },
];

export default function DashboardPage() {
  const { wishlist } = useShop();
  const [tab, setTab] = useState<string>('dash');
  const liked = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const [readAll, setReadAll] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12">
      <nav className="mb-4 flex items-center gap-1.5 text-[10px] text-gray-400">
        <Link href="/" className="hover:text-[#e06d69]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <span className="text-gray-600">داشبورد کاربری</span>
      </nav>

      {/* بنر خوش‌آمد */}
      <div className="mb-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-l from-[#e06d69] to-[#c94459] p-6 text-white md:flex-row md:items-center md:p-8">
        <div>
          <h1 className="text-lg font-black md:text-xl">سلام علی محمدی جان 👋</h1>
          <p className="mt-1 text-sm font-bold text-white/90">به فروشگاه لیو خوش آمدی</p>
          <p className="mt-2 text-[11px] text-white/70">آخرین وضعیت سفارش‌ها، تراکنش‌ها و پیشنهادهای مخصوص تو اینجاست.</p>
        </div>
        <Link href="/products" className="rounded-xl bg-white px-4 py-2.5 text-[11px] font-bold text-[#e06d69] shadow-lg">
          مشاهده فروشگاه
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        {/* سایدبار + پروفایل */}
        <aside className="space-y-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e06d69] to-[#c94459] text-xl font-black text-white">A</span>
              <div className="min-w-0">
                <p className="text-[12px] font-extrabold text-gray-800">علی محمدی</p>
                <p className="mt-0.5 text-[10px] text-gray-400" dir="ltr">۰۹۱۲۳۴۵۶۷۸۹</p>
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-600">
                  <Star className="h-2.5 w-2.5" /> عضو طلایی
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 divide-x divide-gray-100 divide-x-reverse border-t border-gray-100 pt-3 text-center">
              <div>
                <p className="text-[13px] font-black text-gray-800">۲۴</p>
                <p className="text-[9px] text-gray-400">سفارش</p>
              </div>
              <div>
                <p className="text-[13px] font-black text-gray-800">۲٬۴۵۰</p>
                <p className="text-[9px] text-gray-400">امتیاز</p>
              </div>
            </div>
          </div>

          <nav className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2">
            {NAV.map((n) => (
              <button
                key={n.k}
                onClick={() => setTab(n.k)}
                className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[11px] font-bold transition-colors last:mb-0 ${
                  tab === n.k ? 'bg-[#e06d69] text-white shadow-lg shadow-[#e06d69]/20' : 'text-gray-600 hover:bg-[#e06d69]/5'
                }`}
              >
                <n.i className="h-4 w-4" />
                {n.t}
                <ChevronLeft className={`ms-auto h-3 w-3 ${tab === n.k ? 'text-white/70' : 'text-gray-300'}`} />
              </button>
            ))}
          </nav>
        </aside>

        {/* محتوا */}
        <div className="space-y-3">
          {/* کارت‌های آماری */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { t: 'آدرس‌های ثبت‌شده', v: '۳', i: Pin, c: 'bg-sky-50 text-sky-500' },
              { t: 'امتیاز باشگاه', v: '۲٬۴۵۰', i: Star, c: 'bg-amber-50 text-amber-500', note: '+۱۵۰' },
              { t: 'موجودی کیف پول', v: '۱٬۸۵۰٬۰۰۰', i: Wallet, c: 'bg-emerald-50 text-emerald-500', note: '+۳۰ این ماه' },
              { t: 'سفارش‌های من', v: '۲۴', i: Bag, c: 'bg-rose-50 text-rose-500' },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-gray-100 bg-white p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.c}`}>
                    <s.i className="h-4 w-4" />
                  </span>
                  {s.note && <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-bold text-emerald-600">{s.note}</span>}
                </div>
                <p className="text-[15px] font-black text-gray-800">{s.v}</p>
                <p className="mt-0.5 text-[10px] text-gray-400">{s.t}</p>
              </div>
            ))}
          </div>

          {tab === 'dash' && (
            <div className="grid gap-3 lg:grid-cols-2">
              <Panel title="آخرین سفارش‌ها" action="مشاهده همه" onAction={() => setTab('orders')}>
                {ORDERS.slice(0, 3).map((o) => (
                  <div key={o.id} className="flex items-center gap-3 border-b border-gray-50 py-2.5 last:border-0">
                    <img src={o.img} alt="" className="h-11 w-10 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-gray-700">سفارش {o.id}</p>
                      <p className="text-[9px] text-gray-400">{o.date}</p>
                    </div>
                    <div className="text-left">
                      <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${o.color}`}>{o.status}</span>
                      <p className="mt-1 text-[10px] font-bold text-gray-700">{faNum(o.amount)}</p>
                    </div>
                  </div>
                ))}
              </Panel>

              <Panel title="آخرین تراکنش‌ها" action="مشاهده همه" onAction={() => setTab('tx')}>
                {TX.slice(0, 3).map((t) => (
                  <div key={t.t} className="flex items-center gap-3 border-b border-gray-50 py-2.5 last:border-0">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.plus ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
                      <t.i className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-[11px] font-bold text-gray-700">{t.t}</p>
                      <p className="text-[9px] text-gray-400">{t.d}</p>
                    </div>
                    <span className={`text-[10px] font-bold ${t.plus ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {t.plus ? '+' : '-'} {faNum(t.a)}
                    </span>
                  </div>
                ))}
              </Panel>

              <div className="lg:col-span-2">
                <Panel title="اعلان‌های اخیر" action={readAll ? 'خوانده شد' : 'همه خوانده شد'} onAction={() => setReadAll(true)}>
                  {NOTIFS.map((n) => (
                    <div key={n.t} className="flex items-start gap-3 border-b border-gray-50 py-2.5 last:border-0">
                      <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${n.read || readAll ? 'bg-gray-200' : 'bg-[#e06d69]'}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-gray-700">{n.t}</p>
                        <p className="text-[10px] leading-5 text-gray-400">{n.d}</p>
                      </div>
                      <span className="shrink-0 text-[9px] text-gray-400">{n.time}</span>
                    </div>
                  ))}
                </Panel>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <Panel title="همه سفارش‌ها">
              <div className="overflow-x-auto">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="text-gray-400">
                      <th className="py-2 text-right font-normal">کد سفارش</th>
                      <th className="py-2 text-right font-normal">تاریخ</th>
                      <th className="py-2 text-right font-normal">مبلغ</th>
                      <th className="py-2 text-right font-normal">وضعیت</th>
                      <th className="py-2 text-right font-normal" />
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map((o) => (
                      <tr key={o.id} className="border-t border-gray-50">
                        <td className="py-3 text-right font-bold text-gray-700">{o.id}</td>
                        <td className="py-3 text-gray-500">{o.date}</td>
                        <td className="py-3 font-bold text-gray-700">{faNum(o.amount)}</td>
                        <td className="py-3">
                          <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${o.color}`}>{o.status}</span>
                        </td>
                        <td className="py-3 text-left">
                          <button className="text-[9px] font-bold text-[#e06d69]">جزئیات</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          )}

          {tab === 'tx' && (
            <Panel title="تراکنش‌ها">
              {TX.map((t) => (
                <div key={t.t} className="flex items-center gap-3 border-b border-gray-50 py-3 last:border-0">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${t.plus ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
                    <t.i className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-gray-700">{t.t}</p>
                    <p className="text-[9px] text-gray-400">{t.d}</p>
                  </div>
                  <span className={`text-[11px] font-bold ${t.plus ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {t.plus ? '+' : '-'} {faNum(t.a)} ت
                  </span>
                </div>
              ))}
            </Panel>
          )}

          {tab === 'addr' && (
            <Panel title="آدرس‌های من" action="افزودن آدرس" onAction={() => {}}>
              <div className="grid gap-3 sm:grid-cols-2">
                {ADDRS.map((a) => (
                  <div key={a.t} className={`rounded-xl border p-3 ${a.def ? 'border-[#e06d69] bg-[#fdf1f1]' : 'border-gray-100'}`}>
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold text-gray-800">{a.t}</p>
                      {a.def && <span className="rounded-full bg-[#e06d69] px-2 py-0.5 text-[8px] font-bold text-white">پیش‌فرض</span>}
                    </div>
                    <p className="mt-2 text-[10px] leading-5 text-gray-500">{a.a}</p>
                    <p className="mt-1 text-[10px] text-gray-400" dir="ltr">{a.p}</p>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {tab === 'wish' && (
            <Panel title={`علاقه‌مندی‌های من (${toFa(liked.length)})`}>
              {liked.length === 0 ? (
                <div className="py-10 text-center">
                  <Heart className="mx-auto h-8 w-8 text-gray-300" />
                  <p className="mt-2 text-[11px] text-gray-500">هنوز محصولی به علاقه‌مندی‌ها اضافه نکردی.</p>
                  <Link href="/products" className="mt-3 inline-block rounded-lg bg-[#e06d69] px-4 py-2 text-[10px] font-bold text-white">
                    رفتن به فروشگاه
                  </Link>
                </div>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {liked.map((p) => (
                    <MiniCard key={p.id} p={p} />
                  ))}
                </div>
              )}
            </Panel>
          )}

          {tab === 'support' && (
            <Panel title="پشتیبانی">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#f7f7f8] p-4">
                  <p className="text-[11px] font-bold text-gray-800">تیکت جدید</p>
                  <input placeholder="موضوع" className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-[10px] outline-none" />
                  <textarea placeholder="متن پیام…" rows={4} className="mt-2 w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-[10px] outline-none" />
                  <button className="mt-2 w-full rounded-lg bg-[#e06d69] py-2 text-[10px] font-bold text-white">ارسال تیکت</button>
                </div>
                <div className="rounded-xl border border-gray-100 p-4">
                  <p className="text-[11px] font-bold text-gray-800">تماس مستقیم</p>
                  <a href={CONTACT.phoneHref} className="mt-2 flex items-center gap-2 text-[10px] text-gray-600">
                    <Phone className="h-3.5 w-3.5 text-[#e06d69]" /> {CONTACT.phoneFa}
                  </a>
                  <a href={CONTACT.emailHref} className="mt-2 flex items-center gap-2 text-[10px] text-gray-600">
                    <Mail className="h-3.5 w-3.5 text-[#e06d69]" /> {CONTACT.email}
                  </a>
                  <p className="mt-3 text-[9px] text-gray-400">{CONTACT.hours} پاسخگوی شما هستیم.</p>
                </div>
              </div>
            </Panel>
          )}

          {tab === 'notif' && (
            <Panel title="اعلان‌ها">
              {NOTIFS.map((n) => (
                <div key={n.t} className="flex items-start gap-3 border-b border-gray-50 py-3 last:border-0">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${n.read || readAll ? 'bg-gray-50 text-gray-400' : 'bg-[#e06d69]/10 text-[#e06d69]'}`}>
                    <Bell className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-gray-700">{n.t}</p>
                    <p className="text-[10px] text-gray-400">{n.d}</p>
                  </div>
                  <span className="text-[9px] text-gray-400">{n.time}</span>
                </div>
              ))}
            </Panel>
          )}

          {tab === 'profile' && (
            <Panel title="پروفایل کاربری">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { l: 'نام و نام خانوادگی', v: 'علی محمدی' },
                  { l: 'شماره موبایل', v: '۰۹۱۲۳۴۵۶۷۸۹' },
                  { l: 'ایمیل', v: 'ali@example.com' },
                  { l: 'کد ملی', v: '۴۹۱۲۳۴۵۶۷۸' },
                ].map((f) => (
                  <label key={f.l} className="block">
                    <span className="mb-1.5 block text-[10px] font-bold text-gray-600">{f.l}</span>
                    <input
                      defaultValue={f.v}
                      className="w-full rounded-xl border border-gray-200 bg-[#fafafa] px-3 py-2.5 text-[11px] outline-none focus:border-[#e06d69]"
                    />
                  </label>
                ))}
              </div>
              <button className="mt-3 rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">ذخیره تغییرات</button>
            </Panel>
          )}

          {/* پیشنهاد ویژه */}
          <div className="rounded-2xl border border-gray-100 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-[12px] font-bold text-gray-800">
                <Sparkles className="h-3.5 w-3.5 text-[#e06d69]" /> پیشنهاد مخصوص تو
              </h3>
              <Link href="/products" className="text-[10px] font-bold text-[#e06d69]">مشاهده همه</Link>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.slice(2, 5).map((p) => (
                <MiniCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  action,
  onAction,
  children,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4">
      <div className="mb-2 flex items-center justify-between border-b border-gray-50 pb-2">
        <h3 className="text-[12px] font-extrabold text-gray-800">{title}</h3>
        {action && (
          <button onClick={onAction} className="text-[10px] font-bold text-[#e06d69]">
            {action}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
