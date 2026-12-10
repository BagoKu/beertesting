# Exercice : Beer Finder

Plusieurs fonctionnalités manquent ou sont cassées. Chaque niveau a ses tests, découpés en **étapes** :
avancez une étape à la fois.

```bash
npm run test:n1                      # tout le niveau 1
npm run test:n1 -- -t "Étape 2"      # une seule étape
```

| Niveau | Sujet | Durée indicative |
|---|---|---|
| 1 | Pagination | 15 min |
| 2 | Recherche fiable | 25 min |
| 3 | Favoris | 30 min |

## Niveau 1 — Pagination

Implémentez le composant `src/shared/ui/Pagination.tsx` (composant **pur** : tout vient des props).

- Une navigation accessible nommée « Pagination », le texte « Page N », un bouton « Précédent » et un bouton « Suivant ».
- « Précédent » est désactivé en page 1 ; « Suivant » est désactivé quand `hasNextPage` est faux.
- Un clic appelle `onPageChange` avec la nouvelle page.

## Niveau 2 — Recherche fiable

1. **Trop d'appels réseau** (étapes 1 à 3) : chaque frappe dans la recherche lance un appel API.
   Implémentez `src/shared/hooks/useDebounce.ts` : la valeur n'est propagée qu'après `delayMs` ms sans changement.
2. **Résultats incohérents** (étape 4) : quand on tape vite avec un réseau lent, la liste affiche parfois les
   résultats d'une recherche précédente. Trouvez la cause et corrigez-la dans `src/shared/hooks/useAsyncData.ts`.

Expliquez la cause du second problème **avant** de le corriger.

## Niveau 3 — Favoris

Ajoutez une fonctionnalité de favoris, en créant/complétant ces fichiers (les stubs existent déjà) :

| Étape | Fichier | Contrat |
|---|---|---|
| 1 | `src/features/favorites/components/FavoriteButton.tsx` | Props `{ beerName: string; isFavorite: boolean; onToggle: () => void }`. Un `<button>` avec `aria-pressed` et pour nom accessible `Ajouter <nom> aux favoris` / `Retirer <nom> des favoris`. |
| 2 | `src/shared/hooks/useLocalStorage.ts` | `useLocalStorage<T>(key, initialValue)` renvoie `[value, setValue]` comme `useState`, persisté dans le `localStorage` ; un contenu invalide ne doit pas faire planter. |
| 3 | `src/features/favorites/hooks/useFavorites.ts` | Renvoie `{ favoriteIds: number[]; isFavorite(id): boolean; toggleFavorite(id): void }`, stocké sous la clé `beer-favorites`. |
| 4 | `src/features/beers/pages/BeerListPage.tsx` | Un bouton favori sur chaque carte (`BeerGrid` accepte déjà `renderActions`) et une case à cocher « Favoris uniquement » qui n'affiche que les bières favorites parmi les résultats chargés. |

Questions de discussion à la fin : que se passerait-il avec 10 000 favoris ? Avec deux onglets ouverts ?
Comment feriez-vous évoluer cela vers un stockage côté serveur ?
