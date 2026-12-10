import { ApiError, beerImageUrl, BASE_URL, fetchBeer, fetchBeers } from './beers';
import { jsonResponse, makeBeer } from '../test/fixtures';

describe('api beers', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('construit l\'URL avec recherche, page et filtres ABV', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await fetchBeers({ name: ' punk ipa ', page: 2, abvGt: 7 });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.pathname.endsWith('/beers')).toBe(true);
    expect(url.searchParams.get('beer_name')).toBe('punk_ipa');
    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('abv_gt')).toBe('7');
  });

  it('n\'envoie pas beer_name quand la recherche est vide', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await fetchBeers({ name: '  ' });
    expect(new URL(fetchMock.mock.calls[0][0]).searchParams.has('beer_name')).toBe(false);
  });

  it('lève une ApiError si la réponse n\'est pas ok', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    await expect(fetchBeers()).rejects.toBeInstanceOf(ApiError);
  });

  it('récupère une bière par id', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeer(1)));
    const b = await fetchBeer(1);
    expect(b.name).toBe('Beer 1');
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/beers\/1$/);
  });

  it('construit l\'URL de l\'image', () => {
    expect(beerImageUrl({ image: '001.png' })).toBe(`${BASE_URL}/images/001.png`);
    expect(beerImageUrl({ image: null })).toBeNull();
  });
});
