# Grille d'évaluation intervieweur — Beer Finder à niveaux

⚠️ **Document confidentiel : ne jamais le remettre au candidat.**
Branche candidat : `exercice/candidat-niveaux` (historique propre, sans solution).
Cette branche (`interviewer/niveaux`) contient la solution complète et les tests : `npm test` doit passer (20 tests).
Remettre au candidat un **zip / fork de la seule branche candidat**, pas le dépôt entier (`main` et les autres branches contiennent des solutions).

## Profils visés

| Profil | Attendu |
|---|---|
| Junior | Niveau 1 terminé seul, niveau 2 entamé avec aide |
| Intermédiaire | Niveaux 1 et 2 terminés, explication correcte de la race condition |
| Senior | Niveaux 1 à 3, architecture propre, questions de discussion maîtrisées |

## Niveau 1 — Pagination (15 min) — `npm run test:n1`

Solution : `src/components/Pagination.tsx`.
- ✔ Composant contrôlé, aucun état interne, `type="button"`, `<nav aria-label>`.
- ✔ `disabled` correct sur Précédent / Suivant.
- ✖ Alerte : état dupliqué (`useState(page)` local), logique dans `App`.
- Relance : l'API ne donne pas de total, comment sait-on qu'il y a une page suivante ? (`useBreweries` : page pleine.) Et si le dernier lot fait exactement `PER_PAGE` ?

## Niveau 2 — Recherche fiable (25 min) — `npm run test:n2`

**2a. `useDebounce`** — solution : `src/hooks/useDebounce.ts`.
- ✔ `useState` + `useEffect` + `setTimeout`, cleanup `clearTimeout`, deps `[value, delay]`.
- ✖ Alertes : pas de cleanup, `setTimeout` dans le corps du composant, debounce de l'état d'entrée lui-même (l'input devient laggy).
- Relances : debounce vs throttle ? pourquoi le cleanup ? fake timers pour tester ?

**2b. Race condition** — solution : `AbortController` dans `src/hooks/useBreweries.ts`.
- Cause attendue : les réponses arrivent dans le désordre, la dernière arrivée écrase l'état.
- ✔ `AbortController` + cleanup, ignorer `AbortError` dans le `catch`. ✔ Flag `ignore` accepté.
- ✖ Alertes : ajouter un `setTimeout` « pour être sûr », corriger côté UI (désactiver l'input).
- Bonus : mentionner React Query / SWR, StrictMode (double effet en dev).
- Le candidat explique-t-il **avant** de coder ? (critère de la consigne)

## Niveau 3 — Favoris (30 min) — `npm run test:n3`

Solution : `useLocalStorage`, `useFavorites`, `BreweryCard`, `BreweryList`, `App`.
- ✔ Hook générique `useLocalStorage` : lecture initiale paresseuse + `try/catch` (JSON invalide, mode privé) ; écriture dans un `useEffect`, pas dans l'updater de `setState`.
- ✔ `aria-pressed` et libellé accessible ; deux boutons **frères** (pas de `<button>` imbriqué).
- ✔ Dérivation `visible` calculée au rendu (pas d'état dupliqué, pas d'effet pour filtrer).
- ✖ Alertes : `JSON.parse` non protégé, favoris stockés comme objets complets sans raison, état dupliqué, `<button>` dans `<button>`.
- Discussion :
  - 10 000 favoris → tableau + `includes` en O(n) : passer à `Set`, lecture/écriture groupées, pagination, voire IndexedDB.
  - Deux onglets → évènement `storage`, `useSyncExternalStore`.
  - Stockage serveur → optimistic update, gestion d'erreur / rollback, identité utilisateur.
- Piège volontaire : un « Favoris uniquement » ne filtre que la page chargée ; un senior doit le signaler (il faudrait charger les favoris par id).

## Notation suggérée (/20)

| Critère | Points |
|---|---|
| Niveau 1 | 4 |
| Niveau 2 (code) | 5 |
| Niveau 2 (explication de la cause) | 3 |
| Niveau 3 | 4 |
| Communication, usage de la doc, débogage | 2 |
| Qualité du code / a11y | 2 |

Repères : < 8 junior en difficulté, 8–12 junior solide, 12–16 intermédiaire, > 16 senior.
