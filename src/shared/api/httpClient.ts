export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Erreur API (${status})`);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** GET + parse JSON. Rejette avec une `ApiError` si le statut HTTP n'est pas 2xx. */
export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new ApiError(response.status);
  return (await response.json()) as T;
}
