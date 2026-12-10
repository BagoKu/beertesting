import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, makeBeerDto, makeBeerDtos } from '../../../test/fixtures';
import { renderApp } from '../../../test/renderApp';

const fetchMock = vi.fn();
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('BeerDetailPage', () => {
  it('affiche le détail à l\'URL /beers/:id', async () => {
    fetchMock.mockImplementation(async () =>
      jsonResponse(makeBeerDto(1, { name: 'Punk IPA', description: 'Une IPA tropicale', ibu: 60, food_pairing: ['Tacos'] })),
    );
    renderApp('/beers/1');
    expect(await screen.findByRole('heading', { name: 'Punk IPA' })).toBeInTheDocument();
    expect(screen.getByText('Une IPA tropicale')).toBeInTheDocument();
    expect(screen.getByText('60 IBU')).toBeInTheDocument();
    expect(screen.getByText('Tacos')).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/beers\/1$/);
  });

  it('navigue de la liste vers le détail puis revient', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith('/beers/2') ? jsonResponse(makeBeerDto(2, { name: 'Détail 2' })) : jsonResponse(makeBeerDtos(3)),
    );
    renderApp('/');
    await userEvent.click(await screen.findByRole('link', { name: /Beer 2/ }));
    expect(await screen.findByRole('heading', { name: 'Détail 2' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /Retour à la liste/ }));
    expect(await screen.findByText('Beer 3')).toBeInTheDocument();
  });

  it('affiche « Bière introuvable » sur une 404', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({}, 404));
    renderApp('/beers/999999');
    expect(await screen.findByRole('alert')).toHaveTextContent('Bière introuvable');
  });

  it('affiche la page 404 pour une route inconnue', () => {
    renderApp('/nimporte-quoi');
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument();
  });
});
