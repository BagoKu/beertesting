import type { Beer } from '../api/types';

export const makeBeer = (i: number, overrides: Partial<Beer> = {}): Beer => ({
  id: i,
  name: `Beer ${i}`,
  tagline: `Tagline ${i}`,
  first_brewed: '04/2007',
  description: `Description de la bière ${i}`,
  image: null,
  abv: 5,
  ibu: 40,
  target_fg: 1010,
  target_og: 1050,
  ebc: 20,
  srm: 10,
  ph: 4.4,
  attenuation_level: 80,
  volume: { value: 20, unit: 'litres' },
  boil_volume: { value: 25, unit: 'litres' },
  method: { mash_temp: [], fermentation: { temp: { value: 19, unit: 'celsius' } }, twist: null },
  ingredients: { malt: [], hops: [], yeast: 'Wyeast 1056' },
  food_pairing: [],
  brewers_tips: '',
  contributed_by: 'Test',
  ...overrides,
});

export const makeBeers = (n: number, start = 1) => Array.from({ length: n }, (_, i) => makeBeer(start + i));

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
