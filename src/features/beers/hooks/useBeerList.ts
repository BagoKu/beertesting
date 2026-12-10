import { useAsyncData } from '../../../shared/hooks/useAsyncData';
import { fetchBeers } from '../api/beersApi';

export function useBeerList() {
  return useAsyncData((signal) => fetchBeers({}, signal), []);
}
