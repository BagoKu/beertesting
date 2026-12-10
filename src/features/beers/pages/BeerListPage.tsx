import { Pagination } from '../../../shared/ui/Pagination';
import { AsyncView } from '../../../shared/ui/AsyncView';
import { BeerGrid } from '../components/BeerGrid';
import { SearchBar } from '../components/SearchBar';
import { useBeerList } from '../hooks/useBeerList';
import { useBeerSearch } from '../hooks/useBeerSearch';

export function BeerListPage() {
  const search = useBeerSearch();
  const { state, hasNextPage } = useBeerList(search);

  return (
    <section>
      <h1 className="page-title">Trouvez votre prochaine bière</h1>
      <SearchBar
        query={search.input}
        onQueryChange={search.setInput}
        strength={search.strength}
        onStrengthChange={search.setStrength}
      />
      <AsyncView state={state} isEmpty={(beers) => beers.length === 0} emptyMessage="Aucune bière trouvée.">
        {(beers) => <BeerGrid beers={beers} />}
      </AsyncView>
      <Pagination page={search.page} hasNextPage={hasNextPage} onPageChange={search.setPage} />
    </section>
  );
}
