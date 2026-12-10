import { AsyncView } from '../../../shared/ui/AsyncView';
import { BeerGrid } from '../components/BeerGrid';
import { useBeerList } from '../hooks/useBeerList';

export function BeerListPage() {
  const state = useBeerList();

  return (
    <section>
      <h1 className="page-title">Nos bières</h1>
      <AsyncView state={state} isEmpty={(beers) => beers.length === 0} emptyMessage="Aucune bière trouvée.">
        {(beers) => <BeerGrid beers={beers} />}
      </AsyncView>
    </section>
  );
}
