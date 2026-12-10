// TODO (niveau 3, étape 3) : voir EXERCICE.md
export function useFavorites() {
  return {
    favoriteIds: [] as number[],
    isFavorite: (_id: number) => false,
    toggleFavorite: (_id: number) => {},
  };
}
