import { formatAbv, type Beer } from '../domain/beer';
import { BeerImage } from './BeerImage';

interface Props {
  beer: Beer;
}

/** Vue de détail d'une bière : composant purement présentationnel. */
export function BeerDetailView({ beer }: Props) {
  return (
    <article className="beer-detail">
      <BeerImage src={beer.imageUrl} alt={beer.name} className="beer-detail__image" />
      <div className="beer-detail__body">
        <h1>{beer.name}</h1>
        <p className="beer-detail__tagline">{beer.tagline}</p>
        <ul className="stats" aria-label="Caractéristiques">
          <li>
            <strong>{formatAbv(beer.abv)}</strong>
          </li>
          {beer.ibu !== null && (
            <li>
              <strong>{beer.ibu} IBU</strong>
            </li>
          )}
          <li>Brassée en {beer.firstBrewed}</li>
        </ul>
        <p>{beer.description}</p>
        {beer.foodPairing.length > 0 && (
          <section>
            <h2>Accords mets</h2>
            <ul className="chips">
              {beer.foodPairing.map((food) => (
                <li key={food}>{food}</li>
              ))}
            </ul>
          </section>
        )}
        {beer.brewersTips && (
          <section>
            <h2>Le conseil du brasseur</h2>
            <p>{beer.brewersTips}</p>
          </section>
        )}
      </div>
    </article>
  );
}
