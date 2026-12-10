import type { Beer } from '../api/types';

interface Props {
  beer: Beer;
  onSelect: (id: number) => void;
}

export function BeerCard({ beer, onSelect }: Props) {
  return (
    <li className="card">
      <button type="button" onClick={() => onSelect(beer.id)}>
        <h3>{beer.name}</h3>
        <p>{beer.tagline}</p>
        <span className="badge">{beer.abv}% ABV</span>
      </button>
    </li>
  );
}
