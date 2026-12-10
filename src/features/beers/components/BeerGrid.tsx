import type { Beer } from '../domain/beer';
import { BeerCard } from './BeerCard';

interface Props {
  beers: Beer[];
}

export function BeerGrid({ beers }: Props) {
  return (
    <ul className="beer-grid">
      {beers.map((beer) => (
        <BeerCard key={beer.id} beer={beer} />
      ))}
    </ul>
  );
}
