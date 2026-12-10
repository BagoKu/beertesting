import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { jsonResponse, makeBreweries } from '../test/fixtures';

const fetchMock = vi.fn();

beforeEach(() => {
  window.localStorage.clear();
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () => jsonResponse(makeBreweries(3)));
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Niveau 3 – favoris', () => {
  it('ajoute et retire une brasserie des favoris (bouton aria-pressed)', async () => {
    const user = userEvent.setup();
    render(<App />);
    const add = await screen.findByRole('button', { name: 'Ajouter Brewery 1 aux favoris' });
    expect(add).toHaveAttribute('aria-pressed', 'false');

    await user.click(add);
    const remove = screen.getByRole('button', { name: 'Retirer Brewery 1 des favoris' });
    expect(remove).toHaveAttribute('aria-pressed', 'true');

    await user.click(remove);
    expect(screen.getByRole('button', { name: 'Ajouter Brewery 1 aux favoris' })).toBeInTheDocument();
  });

  it('persiste les favoris dans le localStorage et les restaure au rechargement', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(await screen.findByRole('button', { name: 'Ajouter Brewery 2 aux favoris' }));
    unmount();

    render(<App />);
    expect(
      await screen.findByRole('button', { name: 'Retirer Brewery 2 des favoris' }),
    ).toBeInTheDocument();
  });

  it('ne plante pas si le localStorage contient des données invalides', async () => {
    window.localStorage.setItem('beer-favorites', '{pas du json');
    render(<App />);
    expect(await screen.findByText('Brewery 1')).toBeInTheDocument();
  });

  it('filtre l\'affichage avec « Favoris uniquement »', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('button', { name: 'Ajouter Brewery 3 aux favoris' }));
    await user.click(screen.getByLabelText('Favoris uniquement'));

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByText('Brewery 3')).toBeInTheDocument();
  });
});
