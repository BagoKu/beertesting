import { screen } from '@testing-library/react';
import { jsonResponse, makeBeerDtos } from '../../../test/fixtures';
import { renderApp } from '../../../test/renderApp';

const fetchMock = vi.fn();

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
});
