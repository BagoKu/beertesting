import type { Brewery } from '../api/types';

interface Props {
  brewery: Brewery;
  onSelect: (id: string) => void;
}

export function BreweryCard({ brewery, onSelect }: Props) {
  return (
    <li className="card">
      <button type="button" onClick={() => onSelect(brewery.id)}>
        <h3>{brewery.name}</h3>
        <p>
          {brewery.city}, {brewery.country}
        </p>
        <span className="badge">{brewery.brewery_type}</span>
      </button>
    </li>
  );
}
