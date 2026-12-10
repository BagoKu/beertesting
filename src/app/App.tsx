import { Link, Route, Routes } from 'react-router-dom';
import { BeerDetailPage } from '../features/beers/pages/BeerDetailPage';
import { BeerListPage } from '../features/beers/pages/BeerListPage';
import { NotFoundPage } from './NotFoundPage';

export function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="app-header__brand">
          🍺 Beer Finder
        </Link>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<BeerListPage />} />
          <Route path="/beers/:id" element={<BeerDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
