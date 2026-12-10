import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const FAVORITES_KEY = 'beer-favorites';

export function useFavorites() {
  const [ids, setIds] = useLocalStorage<string[]>(FAVORITES_KEY, []);

  const isFavorite = useCallback((id: string) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id: string) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds],
  );

  return { isFavorite, toggle };
}
