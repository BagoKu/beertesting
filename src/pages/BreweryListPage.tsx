import { useEffect, useState } from 'react';
import { fetchBreweries } from '../api/breweries';
import type { Brewery } from '../api/types';
import { BreweryListItem } from '../components/BreweryListItem';

export function BreweryListPage() {
  const [breweries, setBreweries] = useState<Brewery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchBreweries()
      .then((data) => {
        if (!ignore) setBreweries(data);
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
  if (breweries.length === 0) return <p role="status">Aucune brasserie trouvée.</p>;

  return (
    <section>
      <h1>Brasseries</h1>
      <ul className="list">
        {breweries.map((b) => (
          <BreweryListItem key={b.id} brewery={b} />
        ))}
      </ul>
    </section>
  );
}
