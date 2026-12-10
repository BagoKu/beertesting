import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, makeBeerDto, makeBeerDtos } from '../test/fixtures';
import { renderApp } from '../test/renderApp';

/** Palier 2 — Page de détail. Lancer une étape : npm run test:p2 -- -t "Étape 3" */

const fetchMock = vi.fn();
const respondWith = (dto = makeBeerDto(1)) => fetchMock.mockImplementation(async () => jsonResponse(dto));

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Palier 2 – Page de détail', () => {
  describe('Étape 1 – chargement', () => {
    it('affiche « Chargement… » pendant la requête', () => {
      fetchMock.mockReturnValue(new Promise(() => {}));
      renderApp('/beers/1');
      expect(screen.getByText('Chargement…')).toBeInTheDocument();
    });

    it('appelle l\'API avec l\'id présent dans l\'URL', async () => {
      respondWith(makeBeerDto(7));
      renderApp('/beers/7');
      await screen.findByText('Beer 7');
      expect(fetchMock.mock.calls[0][0]).toMatch(/\/beers\/7$/);
    });
  });

  describe('Étape 2 – les informations de la bière', () => {
    it('affiche le nom (titre) et la tagline', async () => {
      respondWith(makeBeerDto(1, { name: 'Punk IPA', tagline: 'Post Modern Classic' }));
      renderApp('/beers/1');
      expect(await screen.findByRole('heading', { name: 'Punk IPA' })).toBeInTheDocument();
      expect(screen.getByText('Post Modern Classic')).toBeInTheDocument();
    });

    it('affiche la description', async () => {
      respondWith(makeBeerDto(1, { description: 'Une IPA tropicale' }));
      renderApp('/beers/1');
      expect(await screen.findByText('Une IPA tropicale')).toBeInTheDocument();
    });

    it('affiche l\'ABV, l\'IBU et la date de première brassée', async () => {
      respondWith(makeBeerDto(1, { abv: 5.6, ibu: 60, first_brewed: '04/2007' }));
      renderApp('/beers/1');
      expect(await screen.findByText('5.6% ABV')).toBeInTheDocument();
      expect(screen.getByText('60 IBU')).toBeInTheDocument();
      expect(screen.getByText(/04\/2007/)).toBeInTheDocument();
    });

    it('n\'affiche pas d\'IBU quand la bière n\'en a pas', async () => {
      respondWith(makeBeerDto(1, { ibu: null }));
      renderApp('/beers/1');
      await screen.findByText('5% ABV');
      expect(screen.queryByText(/IBU/)).not.toBeInTheDocument();
    });
  });

  describe('Étape 3 – accords mets et image', () => {
    it('liste les accords mets', async () => {
      respondWith(makeBeerDto(1, { food_pairing: ['Tacos', 'Cheesecake'] }));
      renderApp('/beers/1');
      expect(await screen.findByText('Tacos')).toBeInTheDocument();
      expect(screen.getByText('Cheesecake')).toBeInTheDocument();
    });

    it('n\'affiche pas la section « Accords mets » quand il n\'y en a pas', async () => {
      respondWith(makeBeerDto(1, { food_pairing: [] }));
      renderApp('/beers/1');
      await screen.findByText('Beer 1');
      expect(screen.queryByText('Accords mets')).not.toBeInTheDocument();
    });

    it('affiche l\'image de la bière', async () => {
      respondWith(makeBeerDto(1, { name: 'Punk IPA', image: '001.png' }));
      renderApp('/beers/1');
      expect(await screen.findByRole('img', { name: 'Punk IPA' })).toHaveAttribute('src', expect.stringMatching(/\/images\/001\.png$/));
    });
  });

  describe('Étape 4 – erreurs', () => {
    it('affiche « Bière introuvable » quand l\'API répond 404', async () => {
      fetchMock.mockImplementation(async () => jsonResponse({}, 404));
      renderApp('/beers/999999');
      expect(await screen.findByRole('alert')).toHaveTextContent('Bière introuvable');
    });

    it('affiche le message de l\'erreur pour un autre échec', async () => {
      fetchMock.mockImplementation(async () => jsonResponse({}, 500));
      renderApp('/beers/1');
      expect(await screen.findByRole('alert')).toHaveTextContent('Erreur API (500)');
    });
  });

  describe('Étape 5 – navigation', () => {
    it('propose un lien « Retour à la liste » vers la racine', async () => {
      respondWith();
      renderApp('/beers/1');
      await screen.findByText('Beer 1');
      expect(screen.getByRole('link', { name: /Retour à la liste/ })).toHaveAttribute('href', '/');
    });

    it('permet d\'aller de la liste au détail puis de revenir', async () => {
      fetchMock.mockImplementation(async (url: string) =>
        url.endsWith('/beers/2') ? jsonResponse(makeBeerDto(2, { name: 'Détail 2' })) : jsonResponse(makeBeerDtos(3)),
      );
      renderApp('/');
      await userEvent.click(await screen.findByRole('link', { name: /Beer 2/ }));
      expect(await screen.findByRole('heading', { name: 'Détail 2' })).toBeInTheDocument();
      await userEvent.click(screen.getByRole('link', { name: /Retour à la liste/ }));
      expect(await screen.findByText('Beer 3')).toBeInTheDocument();
    });
  });
});
