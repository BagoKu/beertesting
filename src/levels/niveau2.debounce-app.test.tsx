import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { jsonResponse, makeBeers } from '../test/fixtures';

const fetchMock = vi.fn();
const urlOf = (call: unknown[]) => new URL(call[0] as string);

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('Niveau 2 – debounce dans l\'application', () => {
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
});
