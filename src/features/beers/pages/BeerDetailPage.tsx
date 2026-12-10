import { Link, useParams } from 'react-router-dom';
import { AsyncView } from '../../../shared/ui/AsyncView';
import { BeerDetailView } from '../components/BeerDetailView';
import { useBeer } from '../hooks/useBeer';

export function BeerDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const state = useBeer(id);

  return (
    <section>
      <Link to="/" className="back-link">
        ← Retour à la liste
      </Link>
      <AsyncView state={state}>{(beer) => <BeerDetailView beer={beer} />}</AsyncView>
    </section>
  );
}
