import { makeBeerDto } from '../../../test/fixtures';
import { toBeer } from './beerMapper';

describe('toBeer', () => {
  it('convertit le DTO snake_case en modèle métier', () => {
    const beer = toBeer(makeBeerDto(1, { first_brewed: '10/2010', food_pairing: ['Tacos'] }), 'https://api');
    expect(beer).toMatchObject({ id: 1, firstBrewed: '10/2010', foodPairing: ['Tacos'] });
  });

  it('construit l\'URL complète de l\'image', () => {
    expect(toBeer(makeBeerDto(1, { image: '001.png' }), 'https://api').imageUrl).toBe('https://api/images/001.png');
  });

  it('renvoie imageUrl null quand il n\'y a pas d\'image', () => {
    expect(toBeer(makeBeerDto(1, { image: null }), 'https://api').imageUrl).toBeNull();
  });
});
