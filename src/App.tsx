import { useEffect, useState } from 'react';
import { BreweryDetail } from './components/BreweryDetail';
import { BreweryList } from './components/BreweryList';
import { Pagination } from './components/Pagination';
import { SearchBar } from './components/SearchBar';
import { useBreweries } from './hooks/useBreweries';
import { useDebounce } from './hooks/useDebounce';
import { useFavorites } from './hooks/useFavorites';

export default function App() {
  const [input, setInput] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const { isFavorite, toggle } = useFavorites();

  const query = useDebounce(input, 400);
  const { breweries, loading, error, hasNextPage } = useBreweries(query, page, type);

  const visible = favoritesOnly ? breweries.filter((b) => isFavorite(b.id)) : breweries;

  // Nouvelle recherche ou nouveau filtre : retour à la page 1.
  useEffect(() => {
    setPage(1);
  }, [query, type]);

  return (
    <main className="app">
      <h1>🍺 Beer Finder</h1>
      <SearchBar value={input} onChange={setInput} type={type} onTypeChange={setType} />

      <label>
        <input type="checkbox" checked={favoritesOnly} onChange={(e) => setFavoritesOnly(e.target.checked)} />{' '}
        Favoris uniquement
      </label>

      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <BreweryList breweries={visible} onSelect={setSelectedId} isFavorite={isFavorite} onToggleFavorite={toggle} />
      )}

      <Pagination page={page} hasNextPage={hasNextPage} onPageChange={setPage} />
      {selectedId && <BreweryDetail id={selectedId} onClose={() => setSelectedId(null)} />}
    </main>
  );
}
