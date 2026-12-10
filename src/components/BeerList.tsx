import type { Beer } from '../api/types';
import { BeerCard } from './BeerCard';

interface Props {
  beers: Beer[];
  onSelect: (id: number) => void;
}

export function BeerList({ beers, onSelect }: Props) {
  if (beers.length === 0) {
    return <p role="status">Aucune bière trouvée.</p>;
  }
  return (
    <ul className="grid">
      {beers.map((b) => (
        <BeerCard key={b.id} beer={b} onSelect={onSelect} />
      ))}
    </ul>
  );
}
