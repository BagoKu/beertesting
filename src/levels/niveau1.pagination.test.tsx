import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { jsonResponse, makeBeers } from '../test/fixtures';
import { PER_PAGE } from '../api/beers';

const fetchMock = vi.fn();
const urlOf = (call: unknown[]) => new URL(call[0] as string);

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Niveau 1 – pagination', () => {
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
});
