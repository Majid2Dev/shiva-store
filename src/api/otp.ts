import { NextResponse } from 'next/server';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';
import { normalizeDigits } from '@/lib/normalize-digits';
import { siteUrl } from '@/lib/seo';

const requestPath = '/v1/Authentication/LoginWithOtp';
const verifyPath = '/v1/Authentication/VerficationOtp';

function json(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function POST(request: Request) {
  const target = new URL(request.url);
  const configuredOrigin = process.env.LEEO_SITE_URL?.trim();
  const publicOrigin = configuredOrigin && URL.canParse(configuredOrigin) ? new URL(configuredOrigin).origin : siteUrl.origin;
  const origin = request.headers.get('origin');
  if (!origin || (origin !== target.origin && origin !== publicOrigin)) {
    return json({ message: 'درخواست نامعتبر است.' }, 403);
  }

  const body: unknown = await request.json().catch(() => null);
  const phoneNumber = isObject(body) && typeof body.phoneNumber === 'string'
    ? normalizeDigits(body.phoneNumber).trim() : '';
  const action = isObject(body) ? body.action : null;
  const code = isObject(body) && typeof body.code === 'string' ? normalizeDigits(body.code).trim() : '';
  if (!/^09[0-9]{9}$/.test(phoneNumber) || (action !== 'request' && action !== 'verify')
      || (action === 'verify' && !/^[0-9]{6}$/.test(code))) {
    return json({ message: 'شماره موبایل یا کد تأیید را بررسی کنید.' }, 400);
  }

  try {
    const payload = await callLeeoApi(action === 'request' ? requestPath : verifyPath, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(action === 'request' ? { phoneNumber } : { phoneNumber, code }),
    });
    if (!isObject(payload) || typeof payload.isSuccess !== 'boolean') {
      return json({ message: 'پاسخ سرویس ورود معتبر نیست.' }, 502);
    }
    if (!payload.isSuccess) {
      return json({ message: action === 'verify' ? 'کد تأیید معتبر نیست یا منقضی شده است.' : 'ارسال کد تأیید ممکن نشد. کمی بعد دوباره تلاش کنید.' }, 400);
    }
    if (action === 'request') {
      if (!isObject(payload.data) || !payload.data.userId) return json({ message: 'پاسخ سرویس ورود معتبر نیست.' }, 502);
      return json({ ok: true });
    }
    if (!isObject(payload.data) || typeof payload.data.accessToken !== 'string' || !payload.data.accessToken.trim()) {
      return json({ message: 'پاسخ سرویس ورود معتبر نیست.' }, 502);
    }
    const response = json({ ok: true });
    response.cookies.set('leeo_access', payload.data.accessToken, {
      httpOnly: true,
      secure: target.protocol === 'https:' || origin.startsWith('https:'),
      sameSite: 'lax',
      path: '/',
    });
    return response;
  } catch (error) {
    if (error instanceof LeeoApiError && error.status === 429) return json({ message: 'درخواست‌های زیادی ثبت شده است. کمی بعد دوباره تلاش کنید.' }, 429);
    if (error instanceof LeeoApiError && [400, 401, 404, 422].includes(error.status)) {
      return json({ message: action === 'verify' ? 'کد تأیید معتبر نیست یا منقضی شده است.' : 'ارسال کد تأیید ممکن نشد. کمی بعد دوباره تلاش کنید.' }, 400);
    }
    return json({ message: 'سرویس ورود فعلاً در دسترس نیست.' }, 503);
  }
}
