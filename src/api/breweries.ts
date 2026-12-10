import type { Brewery } from './types';

const BASE_URL = 'https://api.openbrewerydb.org/v1/breweries';

export class ApiError extends Error {
  status: number;
  constructor(status: number) {
    super(`Erreur API (${status})`);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

/** Liste des brasseries (20 par page par défaut). Rejette avec une `ApiError` en cas d'échec. */
export function fetchBreweries(page = 1, perPage = 20): Promise<Brewery[]> {
  return getJson<Brewery[]>(`${BASE_URL}?page=${page}&per_page=${perPage}`);
}

/** Une brasserie par id. Rejette avec une `ApiError` (status 404 si l'id n'existe pas). */
export function fetchBrewery(id: string): Promise<Brewery> {
  return getJson<Brewery>(`${BASE_URL}/${encodeURIComponent(id)}`);
}
