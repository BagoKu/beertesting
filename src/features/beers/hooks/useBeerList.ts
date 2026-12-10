import { useAsyncData } from '../../../shared/hooks/useAsyncData';
import { DEFAULT_PER_PAGE, fetchBeers } from '../api/beersApi';
import { abvRangeFor, type Strength } from '../domain/beer';

interface Filters {
  query: string;
  page: number;
  strength: Strength | '';
}

export function useBeerList({ query, page, strength }: Filters) {
  const state = useAsyncData(
    (signal) => fetchBeers({ name: query, page, ...abvRangeFor(strength) }, signal),
    [query, page, strength],
  );
  // L'API ne renvoie pas de total : une page pleine laisse supposer qu'il y en a une suivante.
  const hasNextPage = state.status === 'success' && state.data.length === DEFAULT_PER_PAGE;

  return { state, hasNextPage };
}
