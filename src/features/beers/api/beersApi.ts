import { getJson } from '../../../shared/api/httpClient';
import type { Beer } from '../domain/beer';
import type { BeerDto } from './beerDto';
import { toBeer } from './beerMapper';

/** Punk API v3. Surchargeable avec `VITE_BEER_API_URL`. */
export const API_BASE_URL: string = import.meta.env.VITE_BEER_API_URL ?? 'https://punkapi.dev/api/v3';

/** Taille de page par défaut (l'API accepte de 10 à 80). */
export const DEFAULT_PER_PAGE = 20;

export interface FetchBeersParams {
  page?: number;
  perPage?: number;
  /** Recherche partielle sur le nom. */
  name?: string;
  /** ABV strictement supérieur / inférieur à. */
  abvGt?: number;
  abvLt?: number;
}

/** Liste paginée de bières. Rejette avec une `ApiError` si l'API répond une erreur. */
export async function fetchBeers(
  { page = 1, perPage = DEFAULT_PER_PAGE, name, abvGt, abvLt }: FetchBeersParams = {},
  signal?: AbortSignal,
): Promise<Beer[]> {
  const params = new URLSearchParams({ page: String(page), per_page: String(perPage) });
  const term = name?.trim();
  // L'API attend des "_" à la place des espaces dans beer_name.
  if (term) params.set('beer_name', term.replace(/\s+/g, '_'));
  if (abvGt !== undefined) params.set('abv_gt', String(abvGt));
  if (abvLt !== undefined) params.set('abv_lt', String(abvLt));

  const dtos = await getJson<BeerDto[]>(`${API_BASE_URL}/beers?${params}`, signal);
  return dtos.map((dto) => toBeer(dto, API_BASE_URL));
}

/** Une bière par id. Rejette avec une `ApiError` (status 404 si elle n'existe pas). */
export async function fetchBeer(id: number | string, signal?: AbortSignal): Promise<Beer> {
  const dto = await getJson<BeerDto>(`${API_BASE_URL}/beers/${encodeURIComponent(String(id))}`, signal);
  return toBeer(dto, API_BASE_URL);
}
