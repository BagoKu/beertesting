import { useEffect, useState } from 'react';
import { fetchBeers, PER_PAGE, type FetchBeersParams } from '../api/beers';
import type { Beer } from '../api/types';

interface State {
  beers: Beer[];
  loading: boolean;
  error: string | null;
}

const STRENGTH_PARAMS: Record<string, Pick<FetchBeersParams, 'abvGt' | 'abvLt'>> = {
  light: { abvLt: 5 },
  medium: { abvGt: 5, abvLt: 7 },
  strong: { abvGt: 7 },
};

export function useBeers(query: string, page: number, strength: string) {
  const [state, setState] = useState<State>({ beers: [], loading: true, error: null });

  useEffect(() => {
    // AbortController : évite qu'une réponse lente écrase une réponse plus récente.
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchBeers({ name: query, page, ...STRENGTH_PARAMS[strength] }, controller.signal)
      .then((beers) => setState({ beers, loading: false, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          beers: [],
          loading: false,
          error: err instanceof Error ? err.message : 'Erreur inconnue',
        });
      });

    return () => controller.abort();
  }, [query, page, strength]);

  return { ...state, hasNextPage: state.beers.length === PER_PAGE };
}
