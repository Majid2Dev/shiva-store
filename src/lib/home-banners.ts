import 'server-only';

import { callLeeoApi, leeoApiOrigin } from '@/api/callLeeoApi';

export type HomeBanner = {
  desktop: string;
  mobile?: string;
  href?: string;
  title?: string;
};

function imageUrl(value: unknown) {
  if (typeof value !== 'string' || !value.trim() || !URL.canParse(value, leeoApiOrigin())) return;
  const url = new URL(value, leeoApiOrigin());
  if (url.username || url.password) return;
  if (url.protocol === 'http:' && new URL(leeoApiOrigin()).protocol === 'https:') url.protocol = 'https:';
  if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
}

function bannerHref(value: unknown) {
  if (typeof value !== 'string') return;
  const link = value.trim();
  const localOrigin = 'https://storefront.invalid';
  if (link.startsWith('/') && !link.startsWith('//') && !link.includes(String.fromCharCode(92)) && URL.canParse(link, localOrigin) && new URL(link, localOrigin).origin === localOrigin) return link;
  if (!URL.canParse(link)) return;
  const url = new URL(link);
  if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
}

async function readBanners(path: string, init?: RequestInit): Promise<HomeBanner[]> {
  try {
    const payload = await callLeeoApi(path, { ...init, signal: AbortSignal.timeout(3000) });
    if (!payload || typeof payload !== 'object' || !('isSuccess' in payload) || payload.isSuccess !== true ||
        !('data' in payload) || !Array.isArray(payload.data)) return [];

    return payload.data.flatMap((item: unknown) => {
      if (!item || typeof item !== 'object') return [];
      const row = item as Record<string, unknown>;
      const mobile = imageUrl(row.mobilePicture);
      const desktop = imageUrl(row.desktopPicture) ?? mobile;
      if (!desktop) return [];
      return [{
        desktop,
        mobile,
        href: bannerHref(row.link ?? row.url),
        title: typeof row.title === 'string' ? row.title.trim() || undefined : undefined,
      }];
    });
  } catch {
    return [];
  }
}

export async function getHomeBanners() {
  if (process.env.GITHUB_PAGES === '1') {
    return { slides: [], styleBanners: [], secondRow: [], thirdRow: [], belowNewest: [] };
  }

  const getCampaign = (bannerLocation: 0 | 2 | 5 | 6) => readBanners('/v1/Banner/GetActiveBannerLocation', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ bannerLocation }),
  });

  const [slides, styleBanners, secondRow, thirdRow, belowNewest] = await Promise.all([
    readBanners('/v1/Slider/GetActiveSlider', { headers: { Accept: 'application/json' } }),
    getCampaign(2),
    getCampaign(0),
    getCampaign(5),
    getCampaign(6),
  ]);
  return { slides, styleBanners, secondRow, thirdRow, belowNewest };
}
