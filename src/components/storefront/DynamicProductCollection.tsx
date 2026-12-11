import Link from 'next/link';
import { readOfferEnd } from '@/lib/catalog/offer-end';
import { Countdown } from '@/components/ui';
import { ProductGridSkeleton, Skeleton } from '@/components/Skeleton';
import { ProductCard } from './cards';
import { listCollections, type Collection } from '@/lib/catalog/collections';

export function CollectionLoading() {
  return <div className="mx-auto max-w-7xl px-4 py-8">
    <div aria-hidden="true" className="mb-6 space-y-3 rounded-[2rem] bg-white px-5 py-8 md:px-10 md:py-10">
      <Skeleton className="h-6 w-1/2 max-w-56" />
      <Skeleton className="h-3 w-3/4 max-w-80" />
    </div>
    <ProductGridSkeleton label="در حال دریافت کالکشن‌ها" columns="grid-cols-2 md:grid-cols-3 lg:grid-cols-5" count={5} />
  </div>;
}

export async function CollectionsAt({ placement, targetId }: {
  placement: Parameters<typeof listCollections>[0];
  targetId?: string;
}) {
  const sections = await listCollections(placement, targetId).catch(() => null);
  if (!sections) return <p role="alert" className="mx-auto max-w-7xl px-4 py-4 text-sm">دریافت کالکشن‌ها ممکن نشد.</p>;
  return sections.map(collection => <DynamicProductCollection key={collection.slug} collection={collection} />);
}

export function DynamicProductCollection({ collection, full = false }: { collection: Collection; full?: boolean }) {
  const { style, products } = collection;
  const Heading = full ? 'h1' : 'h2';
  const carousel = !full && style.layoutType === 'Carousel';
  const end = collection.countdownEndsAtUtc ? readOfferEnd(collection.countdownEndsAtUtc) : undefined;
  return (
    <section className="mx-auto max-w-7xl px-4 py-8" aria-labelledby={'collection-' + collection.slug}>
      <div className="mb-6 rounded-[2rem] bg-cover bg-center px-5 py-8 md:px-10 md:py-10" style={{
        backgroundColor: style.backgroundColor,
        backgroundImage: style.backgroundImageUrl ? 'url(' + JSON.stringify(style.backgroundImageUrl) + ')' : undefined,
        color: style.textColor,
      }}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            {collection.badgeText && <p className="mb-3 inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-bold"
              style={{ color: style.accentColor }}>{collection.badgeText}</p>}
            <Heading id={'collection-' + collection.slug} className="text-2xl font-black md:text-3xl"
              style={{ color: style.titleColor }}>{collection.title}</Heading>
            {collection.description && <p className="mt-2 text-sm leading-7">{collection.description}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {end && Number.isFinite(end) && <Countdown deadline={end} />}
            {!full && style.showViewAll && <Link href={'/collections/' + collection.slug}
              className="rounded-full bg-white px-4 py-2 text-xs font-bold" style={{ color: style.accentColor }}>
              {style.viewAllLabel}
            </Link>}
          </div>
        </div>
      </div>
      {products.length === 0 && <p role="status" className="rounded-2xl bg-white p-5 text-sm">محصولی در این کالکشن یافت نشد.</p>}
      <div className={carousel ? 'no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:gap-[26px]'
        : 'grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5'}>
        {products.map(product => <div key={product.id} className={carousel ? 'w-[46%] shrink-0 sm:w-[29%] lg:w-[20.3%]' : undefined}>
          <ProductCard p={product} />
        </div>)}
      </div>
    </section>
  );
}
