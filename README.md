# 🍺 Beer Finder — exercice technique React

Application React + TypeScript (Vite + React Router) qui affiche des bières de la
[Punk API](https://github.com/alxiw/punkapi) (gratuite, sans clé API).

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # tous les tests
npm run test:p1    # tests du palier 1 (idem p2)
```

Puis lisez **`EXERCICE.md`**.

## Ce qui est déjà fourni

- `features/beers/api/beersApi.ts` : `fetchBeers()` et `fetchBeer(id)`, déjà typées, avec gestion des erreurs HTTP et
  conversion vers le modèle métier `Beer` (l'URL de l'image est déjà construite) : **il suffit de les appeler**.
- Le routing (`app/App.tsx`) : `/`, `/beers/:id` et une page 404.
- Des composants prêts : `BeerImage` (avec repli si l'image manque) et `BeerGrid`, plus un `BeerCard` minimal à compléter.
- Le thème visuel (classes CSS : `beer-card`, `beer-detail`, `badge`, `stats`, `chips`, `status`, `back-link`…).

## Architecture (à respecter)

```
src/
  app/                 shell : routes, layout, styles
  shared/              code réutilisable sans connaissance du métier
  features/beers/      domain · api · hooks · components (purs) · pages
  steps/               tests par palier et par étape
```

- Les **composants** sont purs : ils reçoivent des props et rendent du JSX.
- La **logique** (état, effets, appels) vit dans des **custom hooks**.
- Les **pages** assemblent hooks et composants.
- L'UI manipule le modèle `Beer` (voir `domain/beer.ts`), jamais le format de l'API.

## Règles

- Vous pouvez utiliser la documentation officielle (React, React Router, MDN) ; dites ce que vous consultez.
- Pensez à voix haute : on évalue votre raisonnement autant que le code.
- Avancez **étape par étape** : les tests sont découpés en étapes.
- Ne modifiez pas les fichiers de tests existants (vous pouvez en ajouter).
