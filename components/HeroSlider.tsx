'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from '@/components/Icons';

export function HeroSlider({
  images,
  className = '',
  arrows = false,
}: {
  images: string[];
  className?: string;
  arrows?: boolean;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div className="w-full">
      <div className={`relative overflow-hidden rounded-2xl bg-[#f4f4f6] shadow-sm ${className}`}>
        {images.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={
              idx === i
                ? 'block h-auto w-full transition-opacity duration-700'
                : 'absolute inset-0 h-full w-full object-cover opacity-0'
            }
          />
        ))}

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
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {images.map((src, idx) => (
          <button
            key={src}
            onClick={() => setI(idx)}
            aria-label={`اسلاید ${idx + 1}`}
            className={`h-2.5 rounded-full border transition-all ${
              idx === i ? 'w-2.5 border-[#e0556b] bg-[#e0556b]' : 'w-2.5 border-[#e0556b] bg-transparent'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** اسلایدر ساده برای بخش‌های افقی محصولات */
export function ScrollRow({ children }: { children: React.ReactNode }) {
  return <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">{children}</div>;
}
