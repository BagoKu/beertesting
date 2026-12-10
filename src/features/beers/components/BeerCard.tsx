import { Link } from 'react-router-dom';
import type { Beer } from '../domain/beer';

interface Props {
  beer: Beer;
}

// TODO (palier 1, étape 1) : enrichir cette carte (tagline, ABV, image…).
export function BeerCard({ beer }: Props) {
  return (
    <li className="beer-card">
      <Link to={`/beers/${beer.id}`} className="beer-card__link">
        <h2 className="beer-card__name">{beer.name}</h2>
      </Link>
    </li>
  );
}
