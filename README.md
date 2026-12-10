# 🍺 Beer Finder — exercice technique React

Application React + TypeScript (Vite + React Router) qui recherche des bières via la
[Punk API](https://github.com/alxiw/punkapi) (gratuite, sans clé API).

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # tous les tests
npm run test:n1    # tests du niveau 1 (idem n2, n3)
```

Puis lisez **`EXERCICE.md`**.

## Architecture (à respecter)

```
src/
  app/                 shell : routes, layout, styles
  shared/              code réutilisable sans connaissance du métier (api, hooks, ui)
  features/beers/      domain · api · hooks · components (purs) · pages
  features/favorites/  hooks · components
  steps/               tests par niveau et par étape
```

- Les **composants** sont purs : ils reçoivent des props et rendent du JSX.
- La **logique** (état, effets, appels) vit dans des **custom hooks**.
- Les **pages** assemblent hooks et composants.
- L'UI ne manipule que le modèle métier `Beer`, jamais le format de l'API.

## Règles

- Vous pouvez utiliser la documentation officielle (React, MDN, TypeScript) ; dites ce que vous consultez.
- Pensez à voix haute : on évalue votre raisonnement autant que le code.
- Les niveaux sont progressifs : traitez-les dans l'ordre, **étape par étape** (les tests sont découpés en étapes).
- Ne modifiez pas les fichiers de tests existants (vous pouvez en ajouter).
