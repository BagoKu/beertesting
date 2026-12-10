# Grille d'évaluation intervieweur — Beer Finder à niveaux

⚠️ **Confidentiel : ne jamais remettre au candidat.**
Branche candidat : `exercice/candidat-niveaux` (un seul commit, sans solution). Cette branche (`interviewer/niveaux`) contient la solution : `npm test` doit passer (73 tests).
Remettre au candidat un **zip / fork de la seule branche candidat**, jamais le dépôt entier.

## Principe

Chaque niveau se déroule en **étapes** (tests « baby steps ») : un comportement à la fois, du plus simple au plus complet.
Le candidat lance `npm run test:nX` ; vous pouvez le laisser avancer étape par étape avec `npm run test:nX -- -t "Étape 2"`.
Le projet suit une architecture par fonctionnalité (`app / shared / features/<x>/{domain,api,hooks,components,pages}`) : observer si le candidat la **respecte** (composants purs, logique dans les hooks, pages qui assemblent).

## Profils visés

| Profil | Attendu |
|---|---|
| Junior | Niveau 1 terminé seul, niveau 2 (étapes 1-3) avec un peu d'aide |
| Intermédiaire | Niveaux 1 et 2 terminés, explication correcte de la race condition |
| Senior | Niveaux 1 à 3, respect de l'architecture, questions de discussion maîtrisées |

## Niveau 1 — Pagination (≈ 15 min) — `npm run test:n1`
Solution : `src/shared/ui/Pagination.tsx`.
- ✔ Composant pur, aucun état interne, `type="button"`, `<nav aria-label="Pagination">`, boutons désactivés selon `page` / `hasNextPage`.
- ✖ Alertes : état local dupliqué de `page`, calcul de la page suivante dans le parent, boutons sans `type`.
- Relances : l'API ne donne pas de total, comment sait-on qu'il y a une page suivante ? (`useBeerList` : page pleine). Pourquoi « revenir en page 1 » quand on filtre est géré dans `useBeerSearch` plutôt que dans un effet ?

## Niveau 2 — Recherche fiable (≈ 25 min) — `npm run test:n2`
**Étapes 1-3 : `useDebounce`** — `src/shared/hooks/useDebounce.ts`.
- ✔ `useState` + `useEffect` + `setTimeout`, **cleanup** `clearTimeout`, deps `[value, delay]`.
- ✖ Alertes : pas de cleanup (test « aucun timer après démontage »), `setTimeout` dans le rendu, debouncer l'état de l'input lui-même (champ qui rame).
- Relances : debounce vs throttle ? pourquoi le cleanup ? et si `delay` change ?

**Étape 4 : race condition** — `src/shared/hooks/useAsyncData.ts`.
- Cause attendue : les réponses arrivent dans le désordre, la dernière arrivée écrase l'état.
- ✔ `AbortController` + `abort()` dans le cleanup, ignorer l'`AbortError` ; ✔ flag `ignore` accepté.
- ✖ Alertes : ajouter un délai « pour être sûr », corriger dans l'UI (désactiver l'input).
- Le candidat explique-t-il **avant** de coder ? Relances : StrictMode (double effet en dev) ? React Query / SWR ?

## Niveau 3 — Favoris (≈ 30 min) — `npm run test:n3`
Solution : `shared/hooks/useLocalStorage.ts`, `features/favorites/{hooks,components}`, `BeerListPage.tsx`.
- ✔ Découpage guidé par les étapes : composant pur (`FavoriteButton`) → hook générique (`useLocalStorage`) → hook métier (`useFavorites`) → intégration en page.
- ✔ `useLocalStorage` : lecture initiale paresseuse + `try/catch` (JSON invalide, stockage indisponible) ; écriture dans un `useEffect`, **pas** dans l'updater de `setState` (qui doit rester pur).
- ✔ `aria-pressed` + libellé accessible ; « Favoris uniquement » **dérivé au rendu** (pas d'état dupliqué, pas d'effet pour filtrer).
- ✖ Alertes : `JSON.parse` non protégé, favoris stockés comme objets complets, `<button>` imbriqués, logique de favoris dans la page plutôt que dans un hook.
- Discussion : 10 000 favoris (`Set`, IndexedDB) ; deux onglets (évènement `storage`, `useSyncExternalStore`) ; stockage serveur (optimistic update, rollback).
- Piège volontaire : « Favoris uniquement » ne filtre que la page chargée ; un senior doit le signaler.

## Notation suggérée (/20)
| Critère | Points |
|---|---|
| Niveau 1 | 4 |
| Niveau 2 (code) | 5 |
| Niveau 2 (explication de la race condition) | 3 |
| Niveau 3 | 4 |
| Respect de l'architecture, qualité du code, a11y | 2 |
| Communication, usage de la doc, débogage | 2 |

Repères : < 8 en difficulté, 8–12 junior solide, 12–16 intermédiaire, > 16 senior.
