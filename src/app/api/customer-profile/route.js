import { cookies } from 'next/headers';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';

const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET() {
  const token = (await cookies()).get('leeo_access')?.value;
  if (!token) return reply({ signedIn: false });
  try {
    const profile = await callLeeoApi('/v1/Authentication/GetProfile', {
      headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
    });
    if (profile?.isSuccess !== true || !profile.data) return reply({ signedIn: false });
    const fullName = [profile.data.firstName, profile.data.lastName]
      .map(value => typeof value === 'string' ? value.trim() : '').filter(Boolean).join(' ');
    const phoneNumber = profile.data.phoneNumber || profile.data.userName;
    return reply({ signedIn: true, fullName, phoneNumber: /^09[0-9]{9}$/.test(phoneNumber) ? phoneNumber : '' });
  } catch (error) {
    if (error instanceof LeeoApiError && [401, 403].includes(error.status)) return reply({ signedIn: false });
    return reply({ signedIn: false }, 503);
  }
}

export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json') || request.headers.get('sec-fetch-site') === 'cross-site') return reply({}, 400);
  const jar = await cookies();
  const token = jar.get('leeo_access')?.value;
  if (!token) return reply({}, 401);
  const fields = await request.json().catch(() => null);
  if (fields?.action === 'logout') {
    jar.delete('leeo_access');
    return reply({ isSuccess: true });
  }
  const keys = ['name', 'family', 'email', 'nationalCode'];
  if (!fields || !keys.every(key => typeof fields[key] === 'string' && fields[key].length <= 254) ||
    !fields.name.trim() || !fields.family.trim()) return reply({}, 400);
  try {
    const result = await callLeeoApi('/v1/Authentication/UpdateProfile', {
      method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(keys.map(key => [key, fields[key].trim()]))),
    });
    return reply({ isSuccess: result?.isSuccess === true });
  } catch (error) {
    return reply({}, error instanceof LeeoApiError ? error.status : 503);
  }
}
