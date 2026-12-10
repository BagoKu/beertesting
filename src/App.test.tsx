import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { jsonResponse, makeBrewery, makeBreweries } from './test/fixtures';

const fetchMock = vi.fn();

const urlOf = (call: unknown[]) => new URL(call[0] as string);

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('App', () => {
  it('affiche un état de chargement puis la liste', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBreweries(3)));
    render(<App />);
    expect(screen.getByText('Chargement…')).toBeInTheDocument();
    expect(await screen.findByText('Brewery 1')).toBeInTheDocument();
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
    expect(await screen.findByText('Aucune brasserie trouvée.')).toBeInTheDocument();
  });

  it('filtre par type', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBreweries(1)));
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Brewery 1');
    await user.selectOptions(screen.getByLabelText('Type de brasserie'), 'brewpub');
    await waitFor(() =>
      expect(urlOf(fetchMock.mock.calls.at(-1)!).searchParams.get('by_type')).toBe('brewpub'),
    );
  });

  it('ouvre le détail d\'une brasserie', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.endsWith('/id-1')
        ? jsonResponse(makeBrewery(1, { phone: '0320000000' }))
        : jsonResponse(makeBreweries(2)),
    );
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('button', { name: /^Brewery 1\b/ }));
    expect(await screen.findByText('Tél : 0320000000')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByLabelText('Détail de la brasserie')).not.toBeInTheDocument();
  });
});
