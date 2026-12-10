import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './test/renderApp';
import { jsonResponse, makeBrewery, makeBreweries } from './test/fixtures';

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Palier 2 – page de détail', () => {
  it('affiche le détail à l\'URL /breweries/:id', async () => {
    fetchMock.mockImplementation(async () =>
      jsonResponse(makeBrewery(1, { name: 'La Brasserie', phone: '0320000000', website_url: 'https://exemple.fr' })),
    );
    renderApp('/breweries/id-1');
    expect(await screen.findByRole('heading', { name: 'La Brasserie' })).toBeInTheDocument();
    expect(screen.getByText(/0320000000/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Site web' })).toHaveAttribute('href', 'https://exemple.fr');
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/id-1$/);
  });

  it('navigue de la liste vers le détail puis revient', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith('/id-2') ? jsonResponse(makeBrewery(2, { name: 'Détail 2' })) : jsonResponse(makeBreweries(3)),
    );
    const user = userEvent.setup();
    renderApp('/');
    await user.click(await screen.findByRole('link', { name: /Brewery 2/ }));
    expect(await screen.findByRole('heading', { name: 'Détail 2' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Retour à la liste/ }));
    expect(await screen.findByText('Brewery 3')).toBeInTheDocument();
  });

  it('affiche « Brasserie introuvable » pour un id inconnu (404)', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({}, 404));
    renderApp('/breweries/inconnu');
    expect(await screen.findByRole('alert')).toHaveTextContent('Brasserie introuvable');
  });

  it('affiche une page 404 pour une route inconnue', () => {
    renderApp('/nimporte-quoi');
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument();
  });
});
