import type { Beer } from './types';

/** Punk API v3 (catalogue de bières BrewDog). Surchargeable avec `VITE_BEER_API_URL`. */
export const BASE_URL: string = import.meta.env.VITE_BEER_API_URL ?? 'https://punkapi.dev/api/v3';

/** Min 10, max 80 côté API. */
export const PER_PAGE = 20;

export class ApiError extends Error {
  status: number;
  constructor(status: number) {
    super(`Erreur API (${status})`);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

export interface FetchBeersParams {
  page?: number;
  perPage?: number;
  /** Filtre par nom (recherche partielle). */
  name?: string;
  /** ABV strictement supérieur / inférieur à. */
  abvGt?: number;
  abvLt?: number;
}

/** Liste paginée des bières. Rejette avec une `ApiError` si la réponse n'est pas OK. */
export function fetchBeers(
  { page = 1, perPage = PER_PAGE, name, abvGt, abvLt }: FetchBeersParams = {},
  signal?: AbortSignal,
): Promise<Beer[]> {
  const params = new URLSearchParams({ page: String(page), per_page: String(perPage) });
  const term = name?.trim();
  // L'API attend des "_" à la place des espaces dans beer_name.
  if (term) params.set('beer_name', term.replace(/\s+/g, '_'));
  if (abvGt !== undefined) params.set('abv_gt', String(abvGt));
  if (abvLt !== undefined) params.set('abv_lt', String(abvLt));
  return getJson<Beer[]>(`${BASE_URL}/beers?${params}`, signal);
}

/** Une bière par id numérique. Rejette avec une `ApiError` (status 404 si l'id n'existe pas). */
export function fetchBeer(id: number | string, signal?: AbortSignal): Promise<Beer> {
  return getJson<Beer>(`${BASE_URL}/beers/${encodeURIComponent(String(id))}`, signal);
}

/** URL complète de l'image d'une bière, ou null si elle n'en a pas. */
export function beerImageUrl(beer: Pick<Beer, 'image'>): string | null {
  return beer.image ? `${BASE_URL}/images/${beer.image}` : null;
}
