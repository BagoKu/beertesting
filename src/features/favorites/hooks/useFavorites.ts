import { useCallback } from 'react';
import { useLocalStorage } from '../../../shared/hooks/useLocalStorage';

export const FAVORITES_STORAGE_KEY = 'beer-favorites';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<number[]>(FAVORITES_STORAGE_KEY, []);

  const isFavorite = useCallback((id: number) => favoriteIds.includes(id), [favoriteIds]);
  const toggleFavorite = useCallback(
    (id: number) =>
      setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id])),
    [setFavoriteIds],
  );

  return { favoriteIds, isFavorite, toggleFavorite };
}
