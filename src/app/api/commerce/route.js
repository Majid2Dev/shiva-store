import { cookies } from 'next/headers';
import { callLeeoApi, LeeoApiError } from '@/api/callLeeoApi';

const id = value => typeof value === 'string' && /^[1-9][0-9]{0,18}$/.test(value) && BigInt(value) <= BigInt('9223372036854775807');
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
async function forward(path, init) {
  const token = (await cookies()).get('leeo_access')?.value;
  if (!token) return reply({}, 401);
  try {
    return reply(await callLeeoApi(path, { ...init, headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } }));
  } catch (error) {
    return reply({}, error instanceof LeeoApiError ? error.status : 503);
  }
}
export async function GET(request) {
  const query = new URL(request.url).searchParams;
  if (query.get('resource') === 'addresses') return forward('/v1/UserAddress/GetMyAddress');
  const address = query.get('address');
  const method = query.get('method');
  if (address === null && method === null) return forward('/v1/checkout/basket');
  if (!id(address) || !['1', '2'].includes(method)) return reply({}, 400);
  return forward('/v1/checkout/basket?' + new URLSearchParams({ userAddressId: address, deliveryMethod: method }));
}
export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({}, 415);
  const input = await request.json().catch(() => null);
  if (!input || request.headers.get('sec-fetch-site') === 'cross-site') return reply({}, 400);
  if (input.action === 'address') {
    const keys = ['fullName', 'phoneNumber', 'zipCode', 'provice', 'city', 'fullAddress'];
    if (!keys.every(key => typeof input[key] === 'string' && input[key].trim() && input[key].length <= 500)) return reply({}, 400);
    const { latitude, longitude } = input;
    if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude) || Math.abs(longitude) > 180 ||
        !/^09[0-9]{9}$/.test(input.phoneNumber) || !/^[0-9]{10}$/.test(input.zipCode) ||
        !['plaque', 'floor', 'unit'].every(k => typeof input[k] === 'string' && input[k].trim() && input[k].length <= 30) ||
        (input.emergencyPhone && !/^0[0-9]{10}$/.test(input.emergencyPhone))) return reply({}, 400);
    const editing = input.userAddressId !== undefined;
    if (editing && !id(input.userAddressId)) return reply({}, 400);
    const details = { latitude, longitude, street: input.fullAddress.trim(), label: String(input.label || '').trim().slice(0, 50),
      plaque: input.plaque.trim(), floor: input.floor.trim(), unit: input.unit.trim(), emergencyPhone: input.emergencyPhone || '' };
    const fullAddress = [details.label, input.fullAddress.trim(), 'پلاک ' + details.plaque,
      'طبقه ' + details.floor, 'واحد ' + details.unit, details.emergencyPhone && 'تلفن اضطراری ' + details.emergencyPhone].filter(Boolean).join('، ');
    if (fullAddress.length > 500) return reply({}, 400);
    return forward(editing ? '/v1/UserAddress/EditUserAddress' : '/v1/UserAddress/CreateUserAddress', { method: editing ? 'PUT' : 'POST',
      body: JSON.stringify({ userAddressId: input.userAddressId, ...Object.fromEntries(keys.map(key => [key, input[key].trim()])), fullAddress, details }) });
  }
  const { action, productId, variantId, quantity, address, method, quoteToken } = input;
  if (action === 'submit' && id(address) && [1, 2].includes(method) && typeof quoteToken === 'string' && quoteToken.length > 0 && quoteToken.length <= 8192) {
    return forward('/v1/checkout/orders', { method: 'POST', body: '{"userAddressId":' + address + ',"deliveryMethod":' + method + ',"note":"","quoteToken":' + JSON.stringify(quoteToken) + '}' });
  }
  if (action === 'remove' && id(variantId)) return forward('/v1/checkout/basket/items/' + variantId, { method: 'DELETE' });
  if (!['add', 'replace'].includes(action) || !id(productId) || !id(variantId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return reply({}, 400);
  return forward('/v1/checkout/basket/items', { method: action === 'add' ? 'POST' : 'PUT',
    body: '{"productId":' + productId + ',"variantId":' + variantId + ',"quantity":' + quantity + '}' });
}
