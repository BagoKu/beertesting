import type { BeerDto } from '../features/beers/api/beerDto';
import type { Beer } from '../features/beers/domain/beer';

export const makeBeer = (id: number, overrides: Partial<Beer> = {}): Beer => ({
  id,
  name: `Beer ${id}`,
  tagline: `Tagline ${id}`,
  firstBrewed: '04/2007',
  description: `Description de la bière ${id}`,
  imageUrl: null,
  abv: 5,
  ibu: 40,
  foodPairing: [],
  brewersTips: '',
  ...overrides,
});

/** Bière telle que renvoyée par l'API (format snake_case). */
export const makeBeerDto = (id: number, overrides: Partial<BeerDto> = {}): BeerDto => ({
  id,
  name: `Beer ${id}`,
  tagline: `Tagline ${id}`,
  first_brewed: '04/2007',
  description: `Description de la bière ${id}`,
  image: null,
  abv: 5,
  ibu: 40,
  food_pairing: [],
  brewers_tips: '',
  ...overrides,
});

export const makeBeerDtos = (count: number, firstId = 1) =>
  Array.from({ length: count }, (_, index) => makeBeerDto(firstId + index));

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
