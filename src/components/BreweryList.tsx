import type { Brewery } from '../api/types';
import { BreweryCard } from './BreweryCard';

interface Props {
  breweries: Brewery[];
  onSelect: (id: string) => void;
}

export function BreweryList({ breweries, onSelect }: Props) {
  if (breweries.length === 0) {
    return <p role="status">Aucune brasserie trouvée.</p>;
  }
  return (
    <ul className="grid">
      {breweries.map((b) => (
        <BreweryCard key={b.id} brewery={b} onSelect={onSelect} />
      ))}
    </ul>
  );
}
