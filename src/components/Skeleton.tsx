import type { ReactNode } from 'react';

export function Skeleton({ className }: { className: string }) {
  return <span aria-hidden="true" className={'block shrink-0 rounded-lg bg-[#eeedf1] motion-safe:animate-pulse ' + className} />;
}

export function SkeletonGroup({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return <div role="status" className={className}>
    <span className="sr-only">{label}</span>
    <div aria-hidden="true">{children}</div>
  </div>;
}

export function ProductGridSkeleton({ label, columns, count, list = false }: { label: string; columns: string; count: number; list?: boolean }) {
  return <SkeletonGroup label={label}>
    <div className={'grid gap-3 ' + columns}>
      {Array.from({ length: count }, (_, index) => <div key={index} className={`overflow-hidden rounded-2xl border border-gray-100 bg-white ${list ? 'flex gap-4 p-3' : ''}`}>
        <Skeleton className={list ? 'h-40 w-32' : 'aspect-[4/5] w-full !rounded-none'} />
        <div className="flex-1 space-y-2.5 p-3">
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-3 w-2/5" />
        </div>
      </div>)}
    </div>
  </SkeletonGroup>;
}

export function CartLinesSkeleton({ compact = false }: { compact?: boolean }) {
  return <SkeletonGroup label="در حال دریافت سبد خرید" className={compact ? 'px-3 py-2' : undefined}>
    <div className="space-y-3">
      {[0, 1].map(index => <div key={index} className="flex items-center gap-3 rounded-2xl bg-white p-3">
        <Skeleton className={compact ? 'h-20 w-16' : 'h-20 w-14 sm:h-28 sm:w-24'} />
        <div className="min-w-0 flex-1 space-y-3">
          <Skeleton className="h-3 w-3/4 max-w-48" />
          <Skeleton className="h-2.5 w-1/2 max-w-28" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="h-3 w-12 sm:w-20" />
      </div>)}
    </div>
  </SkeletonGroup>;
}

export function CartSummarySkeleton() {
  return <SkeletonGroup label="در حال دریافت خلاصهٔ سفارش" className="self-start rounded-2xl bg-white p-4">
    <div className="space-y-3">
      {[0, 1, 2].map(index => <div key={index} className="flex justify-between gap-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-16" />
      </div>)}
      <Skeleton className="h-10 w-full" />
    </div>
  </SkeletonGroup>;
}

export function PendingLabel({ pending, label, children }: { pending: boolean; label: string; children: string }) {
  if (!pending) return children;
  return <span className="relative inline-block">
    <span aria-hidden="true" className="invisible">{children}</span>
    <span className="sr-only">{label}</span>
    <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <span className="h-2.5 w-full rounded-full bg-current opacity-50 motion-safe:animate-pulse" />
    </span>
  </span>;
}
