import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, makeBeerDtos } from '../../../test/fixtures';
import { renderApp } from '../../../test/renderApp';
import { DEFAULT_PER_PAGE } from '../api/beersApi';

const fetchMock = vi.fn();
const lastUrl = () => new URL(fetchMock.mock.calls.at(-1)![0] as string);

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('BeerListPage', () => {
  it('affiche le chargement puis la liste', async () => {
    fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(3)));
    renderApp('/');
    expect(screen.getByText('Chargement…')).toBeInTheDocument();
    expect(await screen.findByText('Beer 1')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('affiche une erreur si l\'API échoue', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({}, 500));
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('Erreur API (500)');
  });

  it('affiche un message quand il n\'y a aucune bière', async () => {
    fetchMock.mockImplementation(async () => jsonResponse([]));
    renderApp('/');
    expect(await screen.findByText('Aucune bière trouvée.')).toBeInTheDocument();
  });

  it('recherche avec debounce : un seul appel pour une frappe rapide', async () => {
    fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(1)));
    renderApp('/');
    await screen.findByText('Beer 1');
    fetchMock.mockClear();

    await userEvent.type(screen.getByRole('searchbox'), 'dog');
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(lastUrl().searchParams.get('beer_name')).toBe('dog');
  });

  it('pagine : page suivante puis retour en page 1 quand on filtre', async () => {
    fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(DEFAULT_PER_PAGE)));
    renderApp('/');
    await screen.findByText('Beer 1');
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled();

    await userEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    await screen.findByText('Page 2');
    expect(lastUrl().searchParams.get('page')).toBe('2');

    await userEvent.selectOptions(screen.getByLabelText('Force'), 'strong');
    await screen.findByText('Page 1');
    expect(lastUrl().searchParams.get('abv_gt')).toBe('7');
  });

  it('désactive « Suivant » sur la dernière page', async () => {
    fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(2)));
    renderApp('/');
    await screen.findByText('Beer 1');
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled();
  });
});
