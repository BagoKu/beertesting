import type { Brewery } from '../api/types';

interface Props {
  brewery: Brewery;
  onSelect: (id: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function BreweryCard({ brewery, onSelect, isFavorite, onToggleFavorite }: Props) {
  return (
    <li className="card">
      <button type="button" onClick={() => onSelect(brewery.id)}>
        <h3>{brewery.name}</h3>
        <p>
          {brewery.city}, {brewery.country}
        </p>
        <span className="badge">{brewery.brewery_type}</span>
      </button>
      <button
        type="button"
        className="fav"
        aria-pressed={isFavorite}
        aria-label={`${isFavorite ? 'Retirer' : 'Ajouter'} ${brewery.name} ${isFavorite ? 'des' : 'aux'} favoris`}
        onClick={() => onToggleFavorite(brewery.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </li>
  );
}
