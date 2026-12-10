# Grille d'évaluation intervieweur — Liste + détail de bières

⚠️ **Confidentiel : ne jamais remettre au candidat.**
Branche candidat : `exercice/candidat-liste` (un seul commit, sans solution). Cette branche contient la solution : `npm test` doit passer (55 tests).
Remettre au candidat un **zip / fork de la seule branche candidat**, jamais le dépôt entier.

## Principe

Fourni au candidat : client API déjà écrit (`fetchBeers`, `fetchBeer` → modèle métier `Beer`, avec `imageUrl` déjà construite),
routing (`/`, `/beers/:id`, 404), composants `BeerImage`, `BeerGrid` et un `BeerCard` minimal, thème visuel.
À écrire : la page de liste (appel + états), l'enrichissement de la carte, puis la page de détail.
Les tests sont découpés en **étapes** : `npm run test:p1` / `test:p2`, ou une étape seule avec `-- -t "Étape 2"`.
Le projet impose une architecture (`shared / features/beers/{domain,api,hooks,components,pages}`) : observer si le candidat la **respecte**.

## Déroulé (≈ 45 min)

### Palier 1 — Afficher la liste (≈ 20 min) — `npm run test:p1`
Solution : `BeerCard.tsx`, `BeerListPage.tsx`, `hooks/useBeerList.ts`, `shared/ui/AsyncView.tsx`, `shared/hooks/useAsyncData.ts`.
- ✔ Étape 1 : carte **pure** (props seulement), réutilise `BeerImage` (fourni) et `formatAbv` (domaine).
- ✔ Étape 2-3 : trois états (chargement, erreur, vide) ; `useEffect` avec tableau de dépendances `[]` (pas de boucle de requêtes) ; `key={beer.id}`.
- ✔ Bonus senior : extraction dans un **custom hook** (`useBeerList`), annulation (`AbortController`) ou flag `ignore` au démontage, état en union discriminée `loading | success | error`.
- ✖ Alertes : `fetch` direct au lieu de `fetchBeers`, `async` passé directement à `useEffect`, `loading` jamais remis à `false` en cas d'erreur, `any`, accès aux champs de l'API (`image`, `first_brewed`) au lieu du modèle `Beer`.
- Relances : pourquoi `key` ? pourquoi un tableau de dépendances vide ? que se passe-t-il si on quitte la page avant la réponse ?

### Palier 2 — Page de détail (≈ 25 min) — `npm run test:p2`
Solution : `BeerDetailPage.tsx`, `BeerDetailView.tsx`, `hooks/useBeer.ts`.
- ✔ `useParams` pour lire l'id ; effet dépendant de l'id (navigation d'une fiche à l'autre).
- ✔ Vue de détail **pure** (`BeerDetailView`) séparée de la page qui charge les données.
- ✔ 404 distinguée d'une autre erreur (« Bière introuvable ») ; sections optionnelles (IBU, accords mets) non affichées si vides.
- ✔ Lien retour avec `Link` (pas `<a href>` qui recharge la page).
- ✖ Alertes : dupliquer toute la logique de chargement du palier 1 au lieu de la factoriser, `window.location`, ne pas gérer l'id inconnu.
- Relances : comment éviter de recharger la liste au retour (cache, React Query, état remonté) ? Comment tester la vue sans réseau ?

## Notation suggérée (/20)
| Critère | Points |
|---|---|
| Palier 1 fonctionnel (liste + 3 états) | 7 |
| Carte propre et pure | 2 |
| Palier 2 fonctionnel (détail + 404) | 5 |
| Architecture : composants purs, logique dans des hooks | 3 |
| Communication / usage de la doc / débogage | 3 |

Repères : < 8 en difficulté, 8–12 junior solide, 12–16 intermédiaire, > 16 très à l'aise.
