import type { Beer } from '../api/types';
import { BeerCard } from './BeerCard';

interface Props {
  beers: Beer[];
  onSelect: (id: number) => void;
  isFavorite: (id: number) => boolean;
  onToggleFavorite: (id: number) => void;
}

export function BeerList({ beers, onSelect, isFavorite, onToggleFavorite }: Props) {
  if (beers.length === 0) {
    return <p role="status">Aucune bière trouvée.</p>;
  }
  return (
    <ul className="grid">
      {beers.map((b) => (
        <BeerCard
          key={b.id}
          beer={b}
          onSelect={onSelect}
          isFavorite={isFavorite(b.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
