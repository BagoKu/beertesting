/** Modèle métier d'une bière, indépendant du format de l'API. */
export interface Beer {
  id: number;
  name: string;
  tagline: string;
  /** Format "MM/YYYY". */
  firstBrewed: string;
  description: string;
  /** URL complète de l'image, ou null si la bière n'en a pas. */
  imageUrl: string | null;
  abv: number;
  ibu: number | null;
  foodPairing: string[];
  brewersTips: string;
}

export const formatAbv = (abv: number): string => `${abv}% ABV`;

export type Strength = 'light' | 'medium' | 'strong';

export const STRENGTH_OPTIONS: ReadonlyArray<{ value: Strength; label: string }> = [
  { value: 'light', label: 'Légères (< 5 %)' },
  { value: 'medium', label: 'Moyennes (5 – 7 %)' },
  { value: 'strong', label: 'Fortes (> 7 %)' },
];

/** Bornes d'ABV (exclusives) correspondant à une catégorie de force. */
export function abvRangeFor(strength: Strength | ''): { abvGt?: number; abvLt?: number } {
  switch (strength) {
    case 'light':
      return { abvLt: 5 };
    case 'medium':
      return { abvGt: 5, abvLt: 7 };
    case 'strong':
      return { abvGt: 7 };
    default:
      return {};
  }
}
