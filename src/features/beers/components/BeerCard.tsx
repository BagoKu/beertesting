import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { formatAbv, type Beer } from '../domain/beer';
import { BeerImage } from './BeerImage';

interface Props {
  beer: Beer;
  /** Emplacement optionnel pour des actions (ex. bouton favori), à côté du lien. */
  actions?: ReactNode;
}

export function BeerCard({ beer, actions }: Props) {
  return (
    <li className="beer-card">
      <Link to={`/beers/${beer.id}`} className="beer-card__link">
        <BeerImage src={beer.imageUrl} alt={beer.name} className="beer-card__image" />
        <h2 className="beer-card__name">{beer.name}</h2>
        <p className="beer-card__tagline">{beer.tagline}</p>
        <span className="badge">{formatAbv(beer.abv)}</span>
      </Link>
      {actions && <div className="beer-card__actions">{actions}</div>}
    </li>
  );
}
