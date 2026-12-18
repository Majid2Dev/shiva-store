import { cookies } from 'next/headers';
import { callLeeoApi } from '@/api/callLeeoApi';

const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET() {
  if (!(await cookies()).has('leeo_access')) return reply({}, 401);
  return process.env.NESHAN_MAP_KEY && process.env.NESHAN_SERVICE_KEY
    ? reply({ mapKey: process.env.NESHAN_MAP_KEY }) : reply({}, 503);
}

export async function POST(request) {
  const token = (await cookies()).get('leeo_access')?.value;
  if (!token || request.headers.get('sec-fetch-site') === 'cross-site') return reply({}, 401);
  const input = await request.json().catch(() => null);
  const lat = input?.latitude, lng = input?.longitude;
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lng) || Math.abs(lng) > 180) return reply({}, 400);
  const key = process.env.NESHAN_SERVICE_KEY;
  if (!key) return reply({}, 503);
  try {
    const profile = await callLeeoApi('/v1/Authentication/GetProfile', { headers: { Authorization: 'Bearer ' + token } });
    if (!profile?.isSuccess || !profile.data) return reply({}, 401);
    const response = await fetch('https://api.neshan.org/v5/reverse?' + new URLSearchParams({ lat, lng }), {
      headers: { 'Api-Key': key }, cache: 'no-store', signal: AbortSignal.timeout(8000), redirect: 'error',
    });
    if (!response.ok) return reply({}, 502);
    const data = await response.json();
    if (!data.formatted_address || !data.state || !(data.city || data.village)) return reply({}, 422);
    return reply({ latitude: lat, longitude: lng, provice: data.state, city: data.city || data.village, fullAddress: data.formatted_address });
  } catch { return reply({}, 503); }
}
