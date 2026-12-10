export type BreweryType =
  | 'micro'
  | 'nano'
  | 'regional'
  | 'brewpub'
  | 'large'
  | 'planning'
  | 'bar'
  | 'contract'
  | 'proprietor'
  | 'closed';

export interface Brewery {
  id: string;
  name: string;
  brewery_type: BreweryType | string;
  address_1: string | null;
  city: string;
  state_province: string | null;
  postal_code: string | null;
  country: string;
  longitude: number | string | null;
  latitude: number | string | null;
  phone: string | null;
  website_url: string | null;
}
