# 🍺 Beer Finder — exercice d'entretien React

Application React + TypeScript (Vite) de recherche de bières, branchée sur la
[Punk API v3](https://github.com/alxiw/punkapi) (catalogue de bières BrewDog, gratuite, sans clé).

- URL par défaut : `https://punkapi.dev/api/v3` ; modifiable avec la variable `VITE_BEER_API_URL`
  (ex. `VITE_BEER_API_URL=https://mon-hote/api/v3 npm run dev`).
- Endpoints utilisés : `GET /beers?page=&per_page=&beer_name=&abv_gt=&abv_lt=`, `GET /beers/:id`, `GET /images/:fichier`.
- ⚠️ Vérifiez que l'API répond avant un entretien (service communautaire, disponibilité non garantie).

## Branches

| Branche | Contenu |
|---|---|
| `main` | Application complète : recherche (debounce), filtre par force (ABV), pagination, détail, états chargement/erreur/vide, tests. **Corrigé de référence pour l'intervieweur.** |
| `exercice/candidat-liste` | **Exercice simple à remettre au candidat** : afficher la liste (API et routing fournis), puis la page de détail. Un seul commit, sans solution |
| `interviewer/liste-detail` | Solution + `GRILLE.md` de l'exercice liste/détail (**confidentiel**) |
| `exercice/candidat-niveaux` | **Exercice à 3 niveaux à remettre au candidat** (pagination, recherche fiable, favoris). Un seul commit, sans solution |
| `interviewer/niveaux` | Solution + `GRILLE.md` de l'exercice à niveaux (**confidentiel**) |

Ne remettez jamais le dépôt entier à un candidat : donnez-lui un zip ou un fork de la seule branche candidat.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest (fetch mocké, aucun appel réseau réel)
npm run build
```

## Architecture

Découpage par fonctionnalité, en couches claires (la dépendance va toujours vers le bas) :

```
src/
  app/                    shell de l'application : routes, layout, styles
  shared/                 code réutilisable, sans connaissance du métier
    api/httpClient.ts       getJson + ApiError
    hooks/                  useDebounce, useAsyncData (chargement + annulation)
    ui/                     AsyncView (chargement/erreur/vide), Pagination
  features/beers/
    domain/                 modèle Beer + règles métier (formatAbv, force → bornes ABV)
    api/                    DTO de l'API, mapper DTO → Beer, fetchBeers / fetchBeer
    hooks/                  useBeerList, useBeer, useBeerSearch (état de recherche)
    components/             composants purs : BeerCard, BeerGrid, BeerImage, SearchBar, BeerDetailView
    pages/                  BeerListPage, BeerDetailPage : assemblent hooks + composants
  test/                   fixtures et helpers de test
```

Principes : l'UI ne connaît que le modèle métier (`Beer`), jamais le format de l'API ; les composants sont
purs et pilotés par leurs props ; la logique (chargement, recherche, pagination) vit dans des custom hooks ;
les pages ne font qu'assembler.

## Notes API

- La liste renvoie un tableau de bières, sans total : `hasNextPage` = la page est pleine.
- `per_page` : entre 10 et 80.
- `image` est un nom de fichier (`001.png`, `keg.png`) : le mapper construit l'URL `<base>/images/<fichier>`. Non vérifié en réel ; l'UI affiche un repli 🍺 si l'image est absente ou ne se charge pas.
