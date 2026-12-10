import type { Beer } from '../api/types';

interface Props {
  beer: Beer;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function BeerCard({ beer, onSelect, isFavorite, onToggleFavorite }: Props) {
  return (
    <li className="card">
      <button type="button" onClick={() => onSelect(beer.id)}>
        <h3>{beer.name}</h3>
        <p>{beer.tagline}</p>
        <span className="badge">{beer.abv}% ABV</span>
      </button>
      <button
        type="button"
        className="fav"
        aria-pressed={isFavorite}
        aria-label={`${isFavorite ? 'Retirer' : 'Ajouter'} ${beer.name} ${isFavorite ? 'des' : 'aux'} favoris`}
        onClick={() => onToggleFavorite(beer.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </li>
  );
}
