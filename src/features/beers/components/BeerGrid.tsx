import type { ReactNode } from 'react';
import type { Beer } from '../domain/beer';
import { BeerCard } from './BeerCard';

interface Props {
  beers: Beer[];
  renderActions?: (beer: Beer) => ReactNode;
}

export function BeerGrid({ beers, renderActions }: Props) {
  return (
    <ul className="beer-grid">
      {beers.map((beer) => (
        <BeerCard key={beer.id} beer={beer} actions={renderActions?.(beer)} />
      ))}
    </ul>
  );
}
