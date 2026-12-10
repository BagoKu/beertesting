import { screen, within } from '@testing-library/react';
import { renderApp } from './test/renderApp';
import { jsonResponse, makeBeer, makeBeers } from './test/fixtures';

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Palier 1 – liste des bières', () => {
  it('affiche un état de chargement puis la liste', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(3)));
    renderApp('/');
    expect(screen.getByText('Chargement…')).toBeInTheDocument();
    expect(await screen.findByText('Beer 1')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('affiche la tagline et l\'ABV dans chaque élément', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse([makeBeer(1, { tagline: 'Hoppy Aggressive Lager', abv: 5.5 })]),
    );
    renderApp('/');
    const item = await screen.findByRole('listitem');
    expect(within(item).getByText('Hoppy Aggressive Lager')).toBeInTheDocument();
    expect(within(item).getByText(/5\.5\s*%/)).toBeInTheDocument();
  });

  it('affiche une erreur si l\'API échoue', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    renderApp('/');
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('affiche un message quand la liste est vide', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    renderApp('/');
    expect(await screen.findByText('Aucune bière trouvée.')).toBeInTheDocument();
  });
});
