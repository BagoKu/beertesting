import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { BeerCard } from '../features/beers/components/BeerCard';
import { jsonResponse, makeBeer, makeBeerDtos } from '../test/fixtures';
import { renderApp } from '../test/renderApp';

/** Palier 1 — Afficher la liste. Lancer une étape : npm run test:p1 -- -t "Étape 2" */

const renderCard = (beer = makeBeer(1)) =>
  render(
    <MemoryRouter>
      <ul>
        <BeerCard beer={beer} />
      </ul>
    </MemoryRouter>,
  );

describe('Palier 1 – Afficher la liste', () => {
  describe('Étape 1 – la carte d\'une bière', () => {
    it('affiche le nom de la bière', () => {
      renderCard(makeBeer(1, { name: 'Punk IPA' }));
      expect(screen.getByRole('heading', { name: 'Punk IPA' })).toBeInTheDocument();
    });

    it('affiche la tagline', () => {
      renderCard(makeBeer(1, { tagline: 'Post Modern Classic' }));
      expect(screen.getByText('Post Modern Classic')).toBeInTheDocument();
    });

    it('affiche le degré d\'alcool (ex. « 5.6% ABV »)', () => {
      renderCard(makeBeer(1, { abv: 5.6 }));
      expect(screen.getByText('5.6% ABV')).toBeInTheDocument();
    });

    it('affiche l\'image de la bière', () => {
      renderCard(makeBeer(1, { name: 'Punk IPA', imageUrl: 'https://img/1.png' }));
      expect(screen.getByRole('img', { name: 'Punk IPA' })).toHaveAttribute('src', 'https://img/1.png');
    });

    it('mène vers la page de détail de la bière', () => {
      renderCard(makeBeer(42));
      expect(screen.getByRole('link')).toHaveAttribute('href', '/beers/42');
    });
  });

  describe('Étape 2 – la page de liste', () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      fetchMock.mockReset();
      vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('affiche « Chargement… » pendant la requête', () => {
      fetchMock.mockReturnValue(new Promise(() => {})); // ne se résout jamais
      renderApp('/');
      expect(screen.getByText('Chargement…')).toBeInTheDocument();
    });

    it('appelle l\'API une seule fois au chargement de la page', async () => {
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(2)));
      renderApp('/');
      await screen.findByText('Beer 1');
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('affiche une carte par bière une fois chargées', async () => {
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(3)));
      renderApp('/');
      expect(await screen.findByText('Beer 1')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    it('fait disparaître « Chargement… » une fois la liste affichée', async () => {
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(1)));
      renderApp('/');
      await screen.findByText('Beer 1');
      expect(screen.queryByText('Chargement…')).not.toBeInTheDocument();
    });
  });

  describe('Étape 3 – erreur et liste vide', () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      fetchMock.mockReset();
      vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('affiche un message d\'erreur (role="alert") si l\'API échoue', async () => {
      fetchMock.mockImplementation(async () => jsonResponse({}, 500));
      renderApp('/');
      expect(await screen.findByRole('alert')).toHaveTextContent('Erreur API (500)');
    });

    it('n\'affiche plus « Chargement… » après une erreur', async () => {
      fetchMock.mockImplementation(async () => jsonResponse({}, 500));
      renderApp('/');
      await screen.findByRole('alert');
      expect(screen.queryByText('Chargement…')).not.toBeInTheDocument();
    });

    it('affiche « Aucune bière trouvée. » quand la liste est vide', async () => {
      fetchMock.mockImplementation(async () => jsonResponse([]));
      renderApp('/');
      expect(await screen.findByText('Aucune bière trouvée.')).toBeInTheDocument();
    });
  });
});
