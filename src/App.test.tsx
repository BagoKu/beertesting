import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { jsonResponse, makeBeer, makeBeers } from './test/fixtures';
import { PER_PAGE } from './api/beers';

const fetchMock = vi.fn();

const urlOf = (call: unknown[]) => new URL(call[0] as string);

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('App', () => {
  it('affiche un état de chargement puis la liste', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(3)));
    render(<App />);
    expect(screen.getByText('Chargement…')).toBeInTheDocument();
    expect(await screen.findByText('Beer 1')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('affiche une erreur si l\'API échoue', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    render(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Erreur API (500)');
  });

  it('affiche un message quand il n\'y a aucun résultat', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    render(<App />);
    expect(await screen.findByText('Aucune bière trouvée.')).toBeInTheDocument();
  });

  it('recherche avec debounce : un seul appel pour une frappe rapide', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(1)));
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Beer 1');
    fetchMock.mockClear();

    await user.type(screen.getByRole('searchbox'), 'dog');
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(urlOf(fetchMock.mock.calls[0]).searchParams.get('beer_name')).toBe('dog');
  });

  it('pagination : passe à la page suivante', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(PER_PAGE)));
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Beer 1');
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Suivant' }));
    await screen.findByText('Page 2');
    await waitFor(() =>
      expect(urlOf(fetchMock.mock.calls.at(-1)!).searchParams.get('page')).toBe('2'),
    );
  });

  it('désactive "Suivant" sur la dernière page', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(2)));
    render(<App />);
    await screen.findByText('Beer 1');
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled();
  });

  it('filtre par force (ABV)', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeers(1)));
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Beer 1');
    await user.selectOptions(screen.getByLabelText('Force'), 'strong');
    await waitFor(() =>
      expect(urlOf(fetchMock.mock.calls.at(-1)!).searchParams.get('abv_gt')).toBe('7'),
    );
  });

  it('ouvre le détail d\'une bière', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith('/beers/1')
        ? jsonResponse(makeBeer(1, { description: 'Une IPA tropicale' }))
        : jsonResponse(makeBeers(2)),
    );
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('button', { name: /Beer 1/ }));
    expect(await screen.findByText('Une IPA tropicale')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByLabelText('Détail de la bière')).not.toBeInTheDocument();
  });
});
