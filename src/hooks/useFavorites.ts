import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const FAVORITES_KEY = 'beer-favorites';

export function useFavorites() {
  const [ids, setIds] = useLocalStorage<number[]>(FAVORITES_KEY, []);

  const isFavorite = useCallback((id: number) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id: number) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds],
  );

  return { isFavorite, toggle };
}
