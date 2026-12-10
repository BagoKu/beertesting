# Grille d'évaluation intervieweur — Liste + détail de brasseries

⚠️ **Confidentiel : ne jamais remettre au candidat.**
Branche candidat : `exercice/candidat-liste` (un seul commit, sans solution). Cette branche contient la solution (`npm test` : 8 tests verts).
Remettre au candidat un **zip / fork de la seule branche candidat**, pas le dépôt entier.

## Déroulé (≈ 45 min)

Fourni au candidat : client API typé (`fetchBreweries`, `fetchBrewery`), routing (`/`, `/breweries/:id`, 404), composant `BreweryListItem` minimal, pages squelettes, tests par palier.

### Palier 1 — Afficher la liste (≈ 20 min) — `npm run test:p1`
Solution : `src/pages/BreweryListPage.tsx`, `src/components/BreweryListItem.tsx`.
- ✔ `useEffect` avec tableau de dépendances `[]` (pas de boucle de fetch infinie).
- ✔ Trois états gérés : chargement, erreur, liste vide ; `key={brewery.id}` (pas l'index).
- ✔ Enrichit `BreweryListItem` (ville, pays, type) sans toucher à la logique de fetch.
- ✔ Bonus : flag `ignore` / cleanup (StrictMode appelle l'effet deux fois en dev).
- ✖ Alertes : `fetch` direct au lieu de la fonction fournie, `async` passé directement à `useEffect`, état `loading` jamais remis à false en cas d'erreur, `any`.
- Relances : pourquoi `key` ? pourquoi un tableau de dépendances vide ? que se passe-t-il au démontage pendant le fetch ?

### Palier 2 — Page de détail (≈ 25 min) — `npm run test:p2`
Solution : `src/pages/BreweryDetailPage.tsx`.
- ✔ `useParams` pour lire l'id ; effet dépendant de `[id]` (navigation d'une fiche à l'autre).
- ✔ Appelle `fetchBrewery`, gère chargement / erreur ; **404 distinguée** (`ApiError.status === 404` → « Brasserie introuvable »).
- ✔ Lien retour (`Link`, pas `<a href>` qui rechargerait la page).
- ✖ Alertes : `window.location`, `<a href>` pour naviguer, dupliquer le fetch de la liste, ne pas gérer l'id inconnu.
- Relances : différence `Link` / `<a>` ? que fait `useParams` ? comment éviter de recharger la liste au retour (cache, React Query, état remonté) ?

## Notation suggérée (/20)
| Critère | Points |
|---|---|
| Palier 1 fonctionnel (liste + 3 états) | 8 |
| Composant d'élément propre | 3 |
| Palier 2 fonctionnel (détail + 404) | 6 |
| Communication / usage de la doc / débogage | 3 |

Repères : < 8 en difficulté, 8–12 junior solide, 12–16 intermédiaire, > 16 très à l'aise.
Un candidat qui finit le palier 1 proprement avec les bonnes pratiques d'effet est déjà au niveau junior solide.
