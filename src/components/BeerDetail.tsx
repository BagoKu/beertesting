import { beerImageUrl } from '../api/beers';
import { useBeer } from '../hooks/useBeer';

interface Props {
  id: number;
  onClose: () => void;
}

export function BeerDetail({ id, onClose }: Props) {
  const { beer, loading, error } = useBeer(id);
  const image = beer ? beerImageUrl(beer) : null;

  return (
    <aside className="detail" aria-label="Détail de la bière">
      <button type="button" onClick={onClose}>
        Fermer
      </button>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      {beer && (
        <>
          <h2>{beer.name}</h2>
          <p>
            <em>{beer.tagline}</em>
          </p>
          {image && <img src={image} alt={beer.name} height={160} />}
          <p>
            {beer.abv}% ABV{beer.ibu !== null && ` · ${beer.ibu} IBU`} · brassée en {beer.first_brewed}
          </p>
          <p>{beer.description}</p>
          {beer.food_pairing.length > 0 && (
            <>
              <h3>Accords mets</h3>
              <ul>
                {beer.food_pairing.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </aside>
  );
}
