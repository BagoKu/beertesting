import { fireEvent, render, screen } from '@testing-library/react';
import { BeerImage } from './BeerImage';

describe('BeerImage', () => {
  it('affiche l\'image avec un texte alternatif', () => {
    render(<BeerImage src="https://x/1.png" alt="Punk IPA" />);
    expect(screen.getByRole('img', { name: 'Punk IPA' })).toHaveAttribute('src', 'https://x/1.png');
  });

  it('affiche un repli quand il n\'y a pas d\'image', () => {
    render(<BeerImage src={null} alt="Punk IPA" />);
    expect(screen.getByRole('img', { name: /pas d'image/ })).toBeInTheDocument();
  });

  it('bascule sur le repli quand l\'image ne se charge pas', () => {
    render(<BeerImage src="https://x/cassee.png" alt="Punk IPA" />);
    fireEvent.error(screen.getByRole('img', { name: 'Punk IPA' }));
    expect(screen.getByRole('img', { name: /pas d'image/ })).toBeInTheDocument();
  });
});
