import { useEffect, useState } from 'react';
import { fetchBeer } from '../api/beers';
import type { Beer } from '../api/types';

export function useBeer(id: number | null) {
  const [beer, setBeer] = useState<Beer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setBeer(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    fetchBeer(id, controller.signal)
      .then((b) => {
        setBeer(b);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
        setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  return { beer, loading, error };
}
