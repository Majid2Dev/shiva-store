'use client';

import { useEffect, useRef, useState } from 'react';
import type { HomeBanner } from '@/lib/home-banners';
import { ChevronLeft, ChevronRight } from '@/components/Icons';

export function HeroSlider({
  images,
  className = '',
  arrows = false,
  compact = false,
}: {
  images: (string | HomeBanner)[];
  className?: string;
  arrows?: boolean;
  compact?: boolean;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);

  const dots = (
    <div className={`flex items-center justify-center ${compact ? '' : 'mt-4 gap-2'}`}>
      {images.map((_, idx) => (
        <button key={idx} type="button" onClick={() => setI(idx)} aria-label={`اسلاید ${idx + 1}`}
          aria-current={idx === i ? 'true' : undefined}
          className={compact ? 'grid size-6 place-items-center' : 'grid size-4 place-items-center'}>
          <span className={`rounded-full border border-[#a33e3c] ${compact ? 'size-1.5' : 'size-2.5'} ${idx === i ? 'bg-[#a33e3c]' : ''}`} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="w-full">
      <div className={`relative overflow-hidden rounded-2xl bg-[#f4f4f6] shadow-sm ${className}`}>
        {images.map((image, idx) => {
          const banner = typeof image === 'string' ? { desktop: image } : image;
          const active = idx === i;
          const picture = (
            <picture>
              {banner.mobile && <source media="(max-width: 767px)" srcSet={banner.mobile} />}
              <img src={banner.desktop} loading={idx === 0 || active ? "eager" : "lazy"} fetchPriority={compact && idx === 0 ? "high" : "auto"} alt={banner.title ?? (banner.href ? 'مشاهده پیشنهاد' : '')}
                className={active ? `block w-full transition-opacity duration-700 ${compact ? 'max-h-[42svh] object-contain md:max-h-[65svh]' : 'h-auto'}` : 'absolute inset-0 h-full w-full object-cover opacity-0'} />
            </picture>
          );
          return (
            <div key={idx} aria-hidden={!active}>
              {banner.href ? <a href={banner.href} tabIndex={active ? undefined : -1}
                className={active ? 'block' : 'pointer-events-none'}>{picture}</a> : picture}
            </div>
          );
        })}
{arrows && (
          <>
            <button
              onClick={() => setI((v) => (v - 1 + images.length) % images.length)}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-gray-700 backdrop-blur transition-colors hover:bg-white"
              aria-label="قبلی"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setI((v) => (v + 1) % images.length)}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-gray-700 backdrop-blur transition-colors hover:bg-white"
              aria-label="بعدی"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </>
        )}
        {compact && images.length > 1 && <div className="absolute inset-x-0 bottom-2 mx-auto w-fit rounded-full bg-white/90 px-2 py-1">{dots}</div>}
      </div>
      {!compact && dots}
    </div>
  );
}

/** اسلایدر افقی محصولات که پس از تعامل کاربر متوقف می‌شود. */
export function ScrollRow({ children }: { children: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    const element = row.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const [first, second] = Array.from(element.children) as HTMLElement[];
      if (interacted.current || document.hidden || !first || !second) return;
      const extent = element.scrollWidth - element.clientWidth;
      if (extent <= 1) return;
      if (Math.abs(element.scrollLeft) >= extent - 1) {
        element.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        element.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: 'smooth' });
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const stop = () => { interacted.current = true; };
  return <div ref={row} onPointerDown={stop} onWheel={stop} onKeyDown={stop} onFocus={stop}
    className="relative no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:gap-[26px]">{children}</div>;
}
