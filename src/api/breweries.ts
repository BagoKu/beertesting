import type { Brewery } from './types';

export const BASE_URL = 'https://api.openbrewerydb.org/v1/breweries';
export const PER_PAGE = 12;

export interface SearchParams {
  query: string;
  page: number;
  type?: string;
  perPage?: number;
}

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

/**
 * Recherche par nom. Sans terme de recherche, on liste simplement les brasseries.
 * L'API ne renvoie pas de total : on déduit "page suivante" côté hook.
 */
export function searchBreweries(
  { query, page, type, perPage = PER_PAGE }: SearchParams,
  signal?: AbortSignal,
): Promise<Brewery[]> {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });
  if (type) params.set('by_type', type);

  const term = query.trim();
  if (term) {
    // /search ne supporte pas by_type : on utilise by_name sur l'endpoint liste.
    params.set('by_name', term);
  }
  return getJson<Brewery[]>(`${BASE_URL}?${params}`, signal);
}

export function getBrewery(id: string, signal?: AbortSignal): Promise<Brewery> {
  return getJson<Brewery>(`${BASE_URL}/${encodeURIComponent(id)}`, signal);
}
