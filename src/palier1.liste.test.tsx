import { screen, within } from '@testing-library/react';
import { renderApp } from './test/renderApp';
import { jsonResponse, makeBrewery, makeBreweries } from './test/fixtures';

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Palier 1 – liste des brasseries', () => {
  it('affiche un état de chargement puis la liste', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBreweries(3)));
    renderApp('/');
    expect(screen.getByText('Chargement…')).toBeInTheDocument();
    expect(await screen.findByText('Brewery 1')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('affiche la ville, le pays et le type dans chaque élément', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse([makeBrewery(1, { city: 'Lille', country: 'France', brewery_type: 'brewpub' })]),
    );
    renderApp('/');
    const item = await screen.findByRole('listitem');
    expect(within(item).getByText(/Lille/)).toBeInTheDocument();
    expect(within(item).getByText(/France/)).toBeInTheDocument();
    expect(within(item).getByText('brewpub')).toBeInTheDocument();
  });

  it('affiche une erreur si l\'API échoue', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    renderApp('/');
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('affiche un message quand la liste est vide', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    renderApp('/');
    expect(await screen.findByText('Aucune brasserie trouvée.')).toBeInTheDocument();
  });
});
