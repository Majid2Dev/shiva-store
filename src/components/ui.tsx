'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { faNum, toFa } from '@/lib/format';
import { ChevronDown, Minus, Plus, Star, Trash } from '@/components/Icons';

/* ---------------- ستاره‌ها ---------------- */
export function Stars({ value = 5, className = 'w-3 h-3', gap = 'gap-0.5' }: { value?: number; className?: string; gap?: string }) {
  return (
    <span className={`inline-flex items-center ${gap} text-amber-400`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= value ? '' : 'text-gray-200'}`} />
      ))}
    </span>
  );
}

/* ---------------- تیتر بخش‌ها ---------------- */
export function SectionHead({
  pill,
  title,
  accent,
  subtitle,
  href,
  linkLabel = 'مشاهده همه',
  center = false,
}: {
  pill?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${center ? 'items-center text-center md:text-center' : ''}`}>
      <div>
        {pill && (
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e06d69]/10 px-3 py-1.5 text-[11px] font-bold text-[#e06d69]">
            <Star className="h-2.5 w-2.5" />
            {pill}
          </span>
        )}
        <h2 className="text-xl font-black leading-tight text-gray-800 md:text-[28px]">
          {title}
          {accent && (
            <span className="relative mr-1 inline-block text-[#e06d69]">
              {accent}
              <svg className="absolute -bottom-1 right-0 h-2 w-full text-[#e06d69]/30" viewBox="0 0 100 8" preserveAspectRatio="none">
                <path d="M0,4 Q25,0 50,4 T100,4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          )}
        </h2>
        {subtitle && <p className="mt-2 text-xs text-gray-500 md:text-sm">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#e06d69] shadow-md shadow-[#e06d69]/10 transition-all hover:-translate-y-0.5 hover:shadow-lg md:self-auto"
        >
          {linkLabel}
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e06d69] text-white transition-transform duration-300 group-hover:rotate-180">
            <ChevronDown className="h-3 w-3 -rotate-90" />
          </span>
        </Link>
      )}
    </div>
  );
}

/* ---------------- شمارش معکوس ---------------- */
export function Countdown({
  hours = 23,
  minutes = 44,
  seconds = 0,
  dark = false,
  size = 'md',
  deadline,
}: {
  hours?: number;
  minutes?: number;
  seconds?: number;
  dark?: boolean;
  size?: 'sm' | 'md';
  deadline?: number;
}) {
  const [left, setLeft] = useState<number | null>(deadline === undefined ? hours * 3600 + minutes * 60 + seconds : null);

  useEffect(() => {
    const tick = () => setLeft(v => deadline === undefined ? Math.max(0, (v ?? 0) - 1) : Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    const timer = setInterval(tick, 1000);
    const initial = deadline === undefined ? undefined : setTimeout(tick, 0);
    return () => { clearInterval(timer); clearTimeout(initial); };
  }, [deadline]);

  if (left === null || (deadline !== undefined && left === 0)) return null;
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  const box = size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-3 py-2 text-sm';
  const label = size === 'sm' ? 'text-[9px]' : 'text-[10px]';

  const renderCell = (v: number, t: string) => (
    <div className="flex flex-col items-center">
      <span
        className={`${box} rounded-lg font-black tabular-nums ${
          dark ? 'bg-white/10 text-white' : 'bg-white text-gray-800 shadow-sm'
        }`}
      >
        {toFa(String(v).padStart(2, '0'))}
      </span>
      <span className={`mt-1 ${label} ${dark ? 'text-white/50' : 'text-gray-400'}`}>{t}</span>
    </div>
  );

  return (
    <div className="flex items-center gap-1.5">
      {renderCell(h, 'ساعت')}
      <span className={dark ? 'pb-4 text-white/40' : 'pb-4 text-gray-300'}>:</span>
      {renderCell(m, 'دقیقه')}
      <span className={dark ? 'pb-4 text-white/40' : 'pb-4 text-gray-300'}>:</span>
      {renderCell(s, 'ثانیه')}
    </div>
  );
}

/* ---------------- آکاردئون ---------------- */
export function Accordion({
  items,
  numbered = false,
  className = '',
}: {
  items: { q: string; a: string }[];
  numbered?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, i) => {
        const active = open === i;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border bg-white transition-all ${
              active ? 'border-[#e06d69]/40 shadow-md shadow-[#e06d69]/5' : 'border-gray-100'
            }`}
          >
            <button
              onClick={() => setOpen(active ? -1 : i)}
              className="flex w-full items-center justify-between gap-3 p-4 text-right"
            >
              <span className="flex items-center gap-3">
                {numbered && (
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-black ${
                      active ? 'bg-[#e06d69] text-white' : 'bg-[#e06d69]/10 text-[#e06d69]'
                    }`}
                  >
                    {toFa(String(i + 1).padStart(2, '0'))}
                  </span>
                )}
                <span className={`text-sm font-bold ${active ? 'text-[#e06d69]' : 'text-gray-800'}`}>{item.q}</span>
              </span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all ${
                  active ? 'rotate-180 bg-[#e06d69]/10 text-[#e06d69]' : 'bg-gray-50 text-gray-400'
                }`}
              >
                <ChevronDown className="h-3 w-3" />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${active ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-[13px] leading-7 text-gray-500">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- استپر تعداد ---------------- */
export function QtyStepper({
  value,
  onChange,
  max = 9,
  removable = false,
  small = false,
}: {
  value: number;
  onChange: (v: number) => void;
  max?: number;
  removable?: boolean;
  small?: boolean;
}) {
  return (
    <div className={`flex items-center overflow-hidden rounded-lg bg-[#f1f1f4] ${small ? '' : 'rounded-xl'}`}>
      <button
        disabled={!removable && value <= 1}
        onClick={() => onChange(value - 1)}
        className={`flex items-center justify-center text-gray-600 transition-colors hover:bg-white disabled:opacity-35 ${small ? 'h-7 w-7' : 'h-10 w-10'}`}
        aria-label={removable && value === 1 ? "حذف از سبد" : "کاهش"}
      >
        {removable && value === 1 ? <Trash className="h-4 w-4 text-coral" /> : <Minus className={small ? 'h-3 w-3' : 'h-4 w-4'} />}
      </button>
      <span aria-live="polite" className={`text-center font-bold ${small ? 'min-w-[20px] text-xs' : 'min-w-[34px] text-sm'}`}>{toFa(value)}</span>
      <button
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={`flex items-center justify-center text-gray-600 transition-colors hover:bg-white disabled:opacity-35 ${small ? 'h-7 w-7' : 'h-10 w-10'}`}
        aria-label="افزایش"
      >
        <Plus className={small ? 'h-3 w-3' : 'h-4 w-4'} />
      </button>
    </div>
  );
}

/* ---------------- قیمت ---------------- */
export function Price({ value, old, size = 'md' }: { value: number; old?: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-xs' : 'text-sm';
  return (
    <span className="flex flex-col items-end leading-tight">
      {old && old > value && (
        <span className="text-[10px] text-gray-400 line-through decoration-[#e06d69]/60">{faNum(old)}</span>
      )}
      <span className={`${cls} font-extrabold text-[#e06d69]`}>
        {faNum(value)} <span className="text-[10px] font-bold text-gray-500">تومان</span>
      </span>
    </span>
  );
}

/* ---------------- برچسب‌های محصول ---------------- */
export function Badge({ kind }: { kind: 'new' | 'sale' | 'best' }) {
  const map = {
    new: { t: 'جدید', c: 'bg-[#e06d69]' },
    sale: { t: 'تخفیف', c: 'bg-[#c94459]' },
    best: { t: 'پرفروش', c: 'bg-emerald-500' },
  } as const;
  return <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold text-white ${map[kind].c}`}>{map[kind].t}</span>;
}

/* ---------------- پیل کوچک ---------------- */
export function Pill({ children, tone = 'coral' }: { children: React.ReactNode; tone?: 'coral' | 'gray' | 'dark' }) {
  const tones = {
    coral: 'bg-[#e06d69]/10 text-[#e06d69]',
    gray: 'bg-gray-100 text-gray-600',
    dark: 'bg-white/10 text-white',
  } as const;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${tones[tone]}`}>{children}</span>;
}

/* ---------------- نوار پیشرفت ---------------- */
export function Progress({ value, tone = 'coral', className = '' }: { value: number; tone?: 'coral' | 'amber' | 'emerald'; className?: string }) {
  const tones = { coral: 'bg-[#e06d69]', amber: 'bg-amber-400', emerald: 'bg-emerald-500' } as const;
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-gray-100 ${className}`}>
      <div className={`h-full rounded-full ${tones[tone]}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}
