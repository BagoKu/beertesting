import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { makeBeer } from '../../../test/fixtures';
import { BeerCard } from './BeerCard';

const renderCard = (props: Parameters<typeof BeerCard>[0]) =>
  render(
    <MemoryRouter>
      <ul>
        <BeerCard {...props} />
      </ul>
    </MemoryRouter>,
  );

describe('BeerCard', () => {
  it('affiche nom, tagline et ABV', () => {
    renderCard({ beer: makeBeer(1, { name: 'Punk IPA', tagline: 'Hoppy', abv: 5.6 }) });
    expect(screen.getByRole('heading', { name: 'Punk IPA' })).toBeInTheDocument();
    expect(screen.getByText('Hoppy')).toBeInTheDocument();
    expect(screen.getByText('5.6% ABV')).toBeInTheDocument();
  });

  it('pointe vers la page de détail', () => {
    renderCard({ beer: makeBeer(42) });
    expect(screen.getByRole('link')).toHaveAttribute('href', '/beers/42');
  });

  it('affiche les actions fournies', () => {
    renderCard({ beer: makeBeer(1), actions: <button type="button">Action</button> });
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });
});
