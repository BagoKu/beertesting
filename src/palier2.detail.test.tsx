import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './test/renderApp';
import { jsonResponse, makeBeer, makeBeers } from './test/fixtures';

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Palier 2 – page de détail', () => {
  it('affiche le détail à l\'URL /beers/:id', async () => {
    fetchMock.mockImplementation(async () =>
      jsonResponse(makeBeer(1, { name: 'La Bière', description: 'Une IPA tropicale', food_pairing: ['Tacos'] })),
    );
    renderApp('/beers/1');
    expect(await screen.findByRole('heading', { name: 'La Bière' })).toBeInTheDocument();
    expect(screen.getByText('Une IPA tropicale')).toBeInTheDocument();
    expect(screen.getByText('Tacos')).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/beers\/1$/);
  });

  it('navigue de la liste vers le détail puis revient', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith('/beers/2') ? jsonResponse(makeBeer(2, { name: 'Détail 2' })) : jsonResponse(makeBeers(3)),
    );
    const user = userEvent.setup();
    renderApp('/');
    await user.click(await screen.findByRole('link', { name: /Beer 2/ }));
    expect(await screen.findByRole('heading', { name: 'Détail 2' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Retour à la liste/ }));
    expect(await screen.findByText('Beer 3')).toBeInTheDocument();
  });

  it('affiche « Bière introuvable » pour un id inconnu (404)', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({}, 404));
    renderApp('/beers/999999');
    expect(await screen.findByRole('alert')).toHaveTextContent('Bière introuvable');
  });

  it('affiche une page 404 pour une route inconnue', () => {
    renderApp('/nimporte-quoi');
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument();
  });
});
