import type { Brewery } from '../api/types';
import { BreweryCard } from './BreweryCard';

interface Props {
  breweries: Brewery[];
  onSelect: (id: string) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function BreweryList({ breweries, onSelect, isFavorite, onToggleFavorite }: Props) {
  if (breweries.length === 0) {
    return <p role="status">Aucune brasserie trouvée.</p>;
  }
  return (
    <ul className="grid">
      {breweries.map((b) => (
        <BreweryCard
          key={b.id}
          brewery={b}
          onSelect={onSelect}
          isFavorite={isFavorite(b.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
