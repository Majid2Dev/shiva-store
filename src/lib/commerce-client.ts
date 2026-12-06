const endpoint = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/commerce/';
export async function commerce<T>(query = '', input?: object): Promise<T> {
  const response = await fetch(endpoint + query, input ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  } : { cache: 'no-store' });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}
