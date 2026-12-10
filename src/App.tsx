import { useEffect, useState } from 'react';
import { BeerDetail } from './components/BeerDetail';
import { BeerList } from './components/BeerList';
import { Pagination } from './components/Pagination';
import { SearchBar } from './components/SearchBar';
import { useBeers } from './hooks/useBeers';
import { useDebounce } from './hooks/useDebounce';

export default function App() {
  const [input, setInput] = useState('');
  const [strength, setStrength] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const query = useDebounce(input, 400);
  const { beers, loading, error, hasNextPage } = useBeers(query, page, strength);

  // Nouvelle recherche ou nouveau filtre : retour à la page 1.
  useEffect(() => {
    setPage(1);
  }, [query, strength]);

  return (
    <main className="app">
      <h1>🍺 Beer Finder</h1>
      <SearchBar value={input} onChange={setInput} strength={strength} onStrengthChange={setStrength} />

      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && <BeerList beers={beers} onSelect={setSelectedId} />}

      <Pagination page={page} hasNextPage={hasNextPage} onPageChange={setPage} />
      {selectedId && <BeerDetail id={selectedId} onClose={() => setSelectedId(null)} />}
    </main>
  );
}
