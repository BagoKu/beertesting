import { ApiError, getBrewery, searchBreweries } from './breweries';
import { jsonResponse, makeBrewery } from '../test/fixtures';

describe('api breweries', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('construit l\'URL avec recherche, page et type', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await searchBreweries({ query: ' dog ', page: 2, type: 'micro' });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.searchParams.get('by_name')).toBe('dog');
    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('by_type')).toBe('micro');
  });

  it('n\'envoie pas by_name quand la recherche est vide', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await searchBreweries({ query: '  ', page: 1 });
    expect(new URL(fetchMock.mock.calls[0][0]).searchParams.has('by_name')).toBe(false);
  });

  it('lève une ApiError si la réponse n\'est pas ok', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    await expect(searchBreweries({ query: '', page: 1 })).rejects.toBeInstanceOf(ApiError);
  });

  it('récupère une brasserie par id', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBrewery(1)));
    const b = await getBrewery('id-1');
    expect(b.name).toBe('Brewery 1');
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/id-1$/);
  });
});
