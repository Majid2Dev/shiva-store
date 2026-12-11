import { CartLinesSkeleton, CartSummarySkeleton, Skeleton } from '@/components/Skeleton';

export default function Loading() {
  return <div className="mx-auto max-w-7xl px-4 pb-10">
    <h1 className="mb-5 text-2xl font-black">سبد خرید</h1>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-3">
        <div className="rounded-2xl bg-white px-4 py-3"><Skeleton className="h-4 w-28" /></div>
        <CartLinesSkeleton />
      </div>
      <CartSummarySkeleton />
    </div>
  </div>;
}
