import { useState } from 'react';
import { FavoriteButton } from '../../favorites/components/FavoriteButton';
import { useFavorites } from '../../favorites/hooks/useFavorites';
import { AsyncView } from '../../../shared/ui/AsyncView';
import { Pagination } from '../../../shared/ui/Pagination';
import { BeerGrid } from '../components/BeerGrid';
import { SearchBar } from '../components/SearchBar';
import { useBeerList } from '../hooks/useBeerList';
import { useBeerSearch } from '../hooks/useBeerSearch';

export function BeerListPage() {
  const search = useBeerSearch();
  const { state, hasNextPage } = useBeerList(search);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  return (
    <section>
      <h1 className="page-title">Trouvez votre prochaine bière</h1>
      <SearchBar
        query={search.input}
        onQueryChange={search.setInput}
        strength={search.strength}
        onStrengthChange={search.setStrength}
      />
      <label className="filter-toggle">
        <input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} />
        Favoris uniquement
      </label>
      <AsyncView state={state} isEmpty={(beers) => beers.length === 0} emptyMessage="Aucune bière trouvée.">
        {(beers) => {
          // Dérivé au rendu : pas d'état dupliqué, pas d'effet.
          const visible = favoritesOnly ? beers.filter((beer) => isFavorite(beer.id)) : beers;
          return (
            <BeerGrid
              beers={visible}
              renderActions={(beer) => (
                <FavoriteButton
                  beerName={beer.name}
                  isFavorite={isFavorite(beer.id)}
                  onToggle={() => toggleFavorite(beer.id)}
                />
              )}
            />
          );
        }}
      </AsyncView>
      <Pagination page={search.page} hasNextPage={hasNextPage} onPageChange={search.setPage} />
    </section>
  );
}
