import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ApiError, beerImageUrl, fetchBeer } from '../api/beers';
import type { Beer } from '../api/types';

export function BeerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [beer, setBeer] = useState<Beer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let ignore = false;
    setLoading(true);
    setError(null);
    fetchBeer(id)
      .then((data) => {
        if (!ignore) setBeer(data);
      })
      .catch((err: unknown) => {
        if (ignore) return;
        setError(
          err instanceof ApiError && err.status === 404
            ? 'Bière introuvable'
            : err instanceof Error
              ? err.message
              : 'Erreur inconnue',
        );
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <section>
      <Link to="/">← Retour à la liste</Link>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      {beer && (
        <article>
          <h1>{beer.name}</h1>
          <p>
            <em>{beer.tagline}</em>
          </p>
          {beerImageUrl(beer) && <img src={beerImageUrl(beer)!} alt={beer.name} height={160} />}
          <p>
            {beer.abv}% ABV{beer.ibu !== null && ` · ${beer.ibu} IBU`} · brassée en {beer.first_brewed}
          </p>
          <p>{beer.description}</p>
          {beer.food_pairing.length > 0 && (
            <>
              <h2>Accords mets</h2>
              <ul>
                {beer.food_pairing.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
        </article>
      )}
    </section>
  );
}
