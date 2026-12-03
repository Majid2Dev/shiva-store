import 'server-only';

export class LeeoApiError extends Error {
  constructor(public readonly status: number) {
    super(`Leeo API request failed (${status})`);
    this.name = 'LeeoApiError';
  }
}

export function leeoApiOrigin() {
  return process.env.LEEO_API_BASE_URL?.trim() || 'https://api.leeo.ir';
}

// Adapters supply a fixed endpoint and validate the response against its contract.
export async function callLeeoApi(path: string, init?: RequestInit): Promise<unknown> {
  const configuredOrigin = leeoApiOrigin();

  const base = new URL(configuredOrigin);
  if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
    throw new Error('Invalid LEEO_API_BASE_URL');
  }

  const prefix = base.pathname.replace(/\/+$/, '');
  const target = new URL(base.origin + prefix + path);
  if (!path.startsWith('/') || path.startsWith('//') || target.origin !== base.origin || !target.pathname.startsWith(prefix + '/')) {
    throw new Error('Invalid Leeo API endpoint');
  }

  let response: Response;
  try {
    response = await fetch(target, {
      ...init,
      redirect: 'error',
      cache: 'no-store',
      signal: init?.signal
        ? AbortSignal.any([init.signal, AbortSignal.timeout(10_000)])
        : AbortSignal.timeout(10_000),
    });
  } catch {
    throw new LeeoApiError(503);
  }

  if (!response.ok) throw new LeeoApiError(response.status);
  if (response.status === 204) return undefined;
  try {
    return await response.json();
  } catch {
    throw new LeeoApiError(502);
  }
}
