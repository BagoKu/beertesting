import { Link } from 'react-router-dom';
import type { Brewery } from '../api/types';

interface Props {
  brewery: Brewery;
}

export function BreweryListItem({ brewery }: Props) {
  return (
    <li className="item">
      <Link to={`/breweries/${brewery.id}`}>
        <h2>{brewery.name}</h2>
        <p>
          {brewery.city}, {brewery.country}
        </p>
        <span className="badge">{brewery.brewery_type}</span>
      </Link>
    </li>
  );
}
