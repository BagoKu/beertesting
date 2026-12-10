import { useState } from 'react';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import type { Strength } from '../domain/beer';

/**
 * État de la recherche : saisie, filtre de force et page.
 * La page est mémorisée avec la recherche à laquelle elle s'applique : dès que la recherche
 * (debouncée) ou le filtre change, on revient en page 1 — état dérivé, sans effet ni requête superflue.
 */
export function useBeerSearch(debounceMs = 400) {
  const [input, setInput] = useState('');
  const [strength, setStrength] = useState<Strength | ''>('');
  const [pageState, setPageState] = useState({ page: 1, query: '', strength: '' as Strength | '' });

  const query = useDebounce(input, debounceMs);
  const page = pageState.query === query && pageState.strength === strength ? pageState.page : 1;

  return {
    input,
    query,
    strength,
    page,
    setInput,
    setStrength,
    setPage: (nextPage: number) => setPageState({ page: nextPage, query, strength }),
  };
}
