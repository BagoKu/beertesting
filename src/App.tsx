import { Link, Route, Routes } from 'react-router-dom';
import { BreweryDetailPage } from './pages/BreweryDetailPage';
import { BreweryListPage } from './pages/BreweryListPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="app">
      <header>
        <Link to="/">🍺 Beer Finder</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<BreweryListPage />} />
          <Route path="/breweries/:id" element={<BreweryDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
