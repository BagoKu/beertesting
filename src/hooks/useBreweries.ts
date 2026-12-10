import { useEffect, useState } from 'react';
import { PER_PAGE, searchBreweries } from '../api/breweries';
import type { Brewery } from '../api/types';

interface State {
  breweries: Brewery[];
  loading: boolean;
  error: string | null;
}

export function useBreweries(query: string, page: number, type: string) {
  const [state, setState] = useState<State>({
    breweries: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    // AbortController : évite qu'une réponse lente écrase une réponse plus récente.
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    searchBreweries({ query, page, type: type || undefined }, controller.signal)
      .then((breweries) => setState({ breweries, loading: false, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          breweries: [],
          loading: false,
          error: err instanceof Error ? err.message : 'Erreur inconnue',
        });
      });

    return () => controller.abort();
  }, [query, page, type]);

  return { ...state, hasNextPage: state.breweries.length === PER_PAGE };
}
