import { ProductGridSkeleton, Skeleton } from '@/components/Skeleton';

export default function Loading() {
  return <div className="mx-auto max-w-7xl space-y-4 px-4">
    <div aria-hidden="true" className="space-y-3 rounded-2xl bg-white p-5">
      <Skeleton className="h-6 w-36" />
      <Skeleton className="h-3 w-2/3 max-w-64" />
    </div>
    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <div aria-hidden="true" className="hidden self-start rounded-2xl bg-white p-4 lg:block">
        <Skeleton className="mb-4 h-4 w-24" />
        <div className="space-y-3">{[0, 1, 2, 3, 4].map(index => <Skeleton key={index} className="h-6 w-full" />)}</div>
      </div>
      <ProductGridSkeleton label="در حال دریافت محصولات" columns="grid-cols-2 md:grid-cols-3" count={6} />
    </div>
  </div>;
}
