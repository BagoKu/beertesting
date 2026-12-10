import { Link, Route, Routes } from 'react-router-dom';
import { BeerDetailPage } from './pages/BeerDetailPage';
import { BeerListPage } from './pages/BeerListPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="app">
      <header>
        <Link to="/">🍺 Beer Finder</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<BeerListPage />} />
          <Route path="/beers/:id" element={<BeerDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
