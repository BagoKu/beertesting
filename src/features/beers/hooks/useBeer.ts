import { ApiError } from '../../../shared/api/httpClient';
import { useAsyncData } from '../../../shared/hooks/useAsyncData';
import { fetchBeer } from '../api/beersApi';

export function useBeer(id: string) {
  return useAsyncData(
    (signal) =>
      fetchBeer(id, signal).catch((error: unknown) => {
        throw error instanceof ApiError && error.status === 404 ? new Error('Bière introuvable') : error;
      }),
    [id],
  );
}
