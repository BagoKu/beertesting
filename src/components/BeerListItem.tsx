import { Link } from 'react-router-dom';
import type { Beer } from '../api/types';

interface Props {
  beer: Beer;
}

export function BeerListItem({ beer }: Props) {
  return (
    <li className="item">
      <Link to={`/beers/${beer.id}`}>
        <h2>{beer.name}</h2>
        <p>{beer.tagline}</p>
        <span className="badge">{beer.abv}% ABV</span>
      </Link>
    </li>
  );
}
