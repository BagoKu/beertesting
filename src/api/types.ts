export interface Amount {
  value: number;
  unit: string;
}

export interface Beer {
  id: number;
  name: string;
  tagline: string;
  /** Format "MM/YYYY" (ex. "04/2007"). */
  first_brewed: string;
  description: string;
  /** Nom de fichier de l'image (ex. "001.png" ou "keg.png"), voir `beerImageUrl`. */
  image: string | null;
  abv: number;
  ibu: number | null;
  target_fg: number;
  target_og: number;
  ebc: number | null;
  srm: number | null;
  ph: number | null;
  attenuation_level: number;
  volume: Amount;
  boil_volume: Amount;
  method: {
    mash_temp: { temp: Amount; duration: number | null }[];
    fermentation: { temp: Amount };
    twist: string | null;
  };
  ingredients: {
    malt: { name: string; amount: Amount }[];
    hops: { name: string; amount: Amount; add: string; attribute: string }[];
    yeast: string;
  };
  food_pairing: string[];
  brewers_tips: string;
  contributed_by: string;
}
