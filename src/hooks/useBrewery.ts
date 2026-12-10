import { useEffect, useState } from 'react';
import { getBrewery } from '../api/breweries';
import type { Brewery } from '../api/types';

export function useBrewery(id: string | null) {
  const [brewery, setBrewery] = useState<Brewery | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setBrewery(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    getBrewery(id, controller.signal)
      .then((b) => {
        setBrewery(b);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
        setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  return { brewery, loading, error };
}
