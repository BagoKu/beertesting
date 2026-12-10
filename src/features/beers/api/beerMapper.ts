import type { Beer } from '../domain/beer';
import type { BeerDto } from './beerDto';

export function toBeer(dto: BeerDto, apiBaseUrl: string): Beer {
  return {
    id: dto.id,
    name: dto.name,
    tagline: dto.tagline,
    firstBrewed: dto.first_brewed,
    description: dto.description,
    imageUrl: dto.image ? `${apiBaseUrl}/images/${dto.image}` : null,
    abv: dto.abv,
    ibu: dto.ibu ?? null,
    foodPairing: dto.food_pairing ?? [],
    brewersTips: dto.brewers_tips ?? '',
  };
}
