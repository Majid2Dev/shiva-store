import { permanentRedirect } from 'next/navigation';
import { StaticShopRedirect } from './StaticShopRedirect';

type Query = Record<string, string | string[] | undefined>;

export default async function ShopRedirect({ searchParams }: { searchParams: Promise<Query> }) {
  if (process.env.GITHUB_PAGES === '1') return <StaticShopRedirect />;

  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(await searchParams)) {
    if (typeof value === 'string') query.append(name, value);
    else value?.forEach(item => query.append(name, item));
  }
  const suffix = query.toString();
  permanentRedirect(suffix ? '/products/?' + suffix : '/products/');
}
