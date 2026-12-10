import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ApiError, fetchBrewery } from '../api/breweries';
import type { Brewery } from '../api/types';

export function BreweryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [brewery, setBrewery] = useState<Brewery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let ignore = false;
    setLoading(true);
    setError(null);
    fetchBrewery(id)
      .then((data) => {
        if (!ignore) setBrewery(data);
      })
      .catch((err: unknown) => {
        if (ignore) return;
        setError(
          err instanceof ApiError && err.status === 404
            ? 'Brasserie introuvable'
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
      {brewery && (
        <article>
          <h1>{brewery.name}</h1>
          <p>Type : {brewery.brewery_type}</p>
          <p>
            {[brewery.address_1, brewery.postal_code, brewery.city, brewery.state_province, brewery.country]
              .filter(Boolean)
              .join(', ')}
          </p>
          {brewery.phone && <p>Tél : {brewery.phone}</p>}
          {brewery.website_url && (
            <p>
              <a href={brewery.website_url} target="_blank" rel="noreferrer">
                Site web
              </a>
            </p>
          )}
        </article>
      )}
    </section>
  );
}
