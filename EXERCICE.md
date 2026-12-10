# Exercice : Beer Finder

Les tests sont découpés en **étapes** : avancez une étape à la fois.

```bash
npm run test:p1                      # tout le palier 1
npm run test:p1 -- -t "Étape 2"      # une seule étape
```

## Palier 1 — Afficher la liste (≈ 20 min)

**Étape 1 — la carte d'une bière** (`features/beers/components/BeerCard.tsx`, composant pur).
En plus du nom, elle affiche la **tagline**, le **degré d'alcool** (ex. « 5.6% ABV », voir `formatAbv`)
et l'**image** (composant `BeerImage`). Elle mène déjà vers `/beers/:id`.

**Étapes 2 et 3 — la page de liste** (`features/beers/pages/BeerListPage.tsx`).
- Appelez `fetchBeers()` (déjà écrite, ne la modifiez pas) et affichez les bières avec `BeerGrid`.
- Affichez « Chargement… » pendant la requête, un message d'**erreur** (`role="alert"`) si l'appel échoue,
  et « Aucune bière trouvée. » si la liste est vide.

## Palier 2 — Page de détail (≈ 25 min)

*Seulement si vous avez fini le palier 1.* La navigation est déjà prête : cliquer sur une carte mène à `/beers/:id`.
Dans `features/beers/pages/BeerDetailPage.tsx`, affichez la bière correspondante avec `fetchBeer(id)` :

- **Étape 1** : « Chargement… » pendant la requête ; l'API est appelée avec l'id de l'URL.
- **Étape 2** : nom (titre), tagline, description, ABV, IBU (si présent) et « Brassée en MM/AAAA ».
- **Étape 3** : accords mets (section absente s'il n'y en a pas) et image.
- **Étape 4** : si la bière n'existe pas (erreur 404), affichez « Bière introuvable » ; sinon le message de l'erreur.
- **Étape 5** : un lien « ← Retour à la liste ».

Pensez à la lisibilité : composants purs, logique de chargement dans un hook, pas de duplication entre les deux pages.
