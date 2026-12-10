import { useEffect, useState } from 'react';
import { fetchBeers } from '../api/beers';
import type { Beer } from '../api/types';
import { BeerListItem } from '../components/BeerListItem';

export function BeerListPage() {
  const [beers, setBeers] = useState<Beer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchBeers()
      .then((data) => {
        if (!ignore) setBeers(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(err instanceof Error ? err.message : 'Erreur inconnue');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <p role="status">Chargement…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (beers.length === 0) return <p role="status">Aucune bière trouvée.</p>;

  return (
    <section>
      <h1>Bières</h1>
      <ul className="list">
        {beers.map((b) => (
          <BeerListItem key={b.id} beer={b} />
        ))}
      </ul>
    </section>
  );
}
