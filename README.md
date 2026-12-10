# 🍺 Beer Finder — exercice d'entretien React

Application React + TypeScript (Vite) de recherche de brasseries, branchée sur l'API publique
[Open Brewery DB](https://www.openbrewerydb.org/) (gratuite, sans clé).

> Open Brewery DB expose des **brasseries**, pas des bières. Les anciennes API de bières
> gratuites (Punk API, etc.) ne sont plus fiables.

## Branches

| Branche | Contenu |
|---|---|
| `main` | Application complète : recherche (debounce), filtre par type, pagination, détail, états chargement/erreur/vide, tests. **Corrigé de référence pour l'intervieweur.** |
| `exercice/debounce` | Implémenter `useDebounce` |
| `exercice/pagination` | Implémenter le composant `Pagination` |
| `exercice/bug-race-condition` | Corriger un bug de résultats obsolètes |
| `exercice/custom-hook` | Extraire la logique de `App` dans un custom hook |
| `exercice/ecrire-tests` | Écrire les tests de l'application |
| `exercice/filtre-type` | Ajouter le filtre par type de brasserie |
| `exercice/candidat-niveaux` | **Exercice à 3 niveaux à remettre au candidat** (pagination, recherche fiable, favoris), historique git sans solution |
| `exercice/candidat-liste` | **Exercice simple à remettre au candidat** : afficher la liste (API et routing fournis), puis la page de détail. Un seul commit, sans solution |
| `interviewer/liste-detail` | Solution + `GRILLE.md` de l'exercice liste/détail (**confidentiel**) |
| `interviewer/niveaux` | Solution complète + `GRILLE.md` d'évaluation (**confidentiel**) |

Chaque branche `exercice/*` (hors `candidat-niveaux`) contient un `EXERCICE.md` (énoncé, critères d'évaluation) et un README minimal à donner au candidat.
**Retirez `EXERCICE.md` si vous ne voulez pas montrer les critères au candidat.**

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest
npm run build
```

## Structure

```
src/
  api/        client Open Brewery DB (fetch + AbortSignal)
  hooks/      useDebounce, useBreweries, useBrewery
  components/ SearchBar, BreweryList, BreweryCard, Pagination, BreweryDetail
  test/       fixtures
```

## Notes API

- `GET /v1/breweries?by_name=…&by_type=…&page=…&per_page=…`
- `GET /v1/breweries/:id`
- Pas de total dans la réponse : `hasNextPage` = la page est pleine.
