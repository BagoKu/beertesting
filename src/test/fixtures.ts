import type { Brewery } from '../api/types';

export const makeBrewery = (i: number, overrides: Partial<Brewery> = {}): Brewery => ({
  id: `id-${i}`,
  name: `Brewery ${i}`,
  brewery_type: 'micro',
  address_1: `${i} rue de la Bière`,
  city: 'Lille',
  state_province: 'Nord',
  postal_code: '59000',
  country: 'France',
  longitude: null,
  latitude: null,
  phone: null,
  website_url: null,
  ...overrides,
});

export const makeBreweries = (n: number, start = 1) =>
  Array.from({ length: n }, (_, i) => makeBrewery(start + i));

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
