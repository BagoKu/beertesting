/** Sous-ensemble des champs de la Punk API v3 utilisés par l'application. */
export interface BeerDto {
  id: number;
  name: string;
  tagline: string;
  first_brewed: string;
  description: string;
  /** Nom de fichier (ex. "001.png", "keg.png"). */
  image: string | null;
  abv: number;
  ibu: number | null;
  food_pairing: string[];
  brewers_tips: string;
}
