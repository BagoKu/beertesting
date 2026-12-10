import { ApiError } from '../../../shared/api/httpClient';
import { jsonResponse, makeBeerDto } from '../../../test/fixtures';
import { API_BASE_URL, fetchBeer, fetchBeers } from './beersApi';

describe('beersApi', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  const calledUrl = () => new URL(fetchMock.mock.calls[0][0] as string);

  it('construit l\'URL de liste avec recherche, page et filtres ABV', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await fetchBeers({ name: ' punk ipa ', page: 2, abvGt: 7 });
    expect(calledUrl().pathname.endsWith('/beers')).toBe(true);
    expect(calledUrl().searchParams.get('beer_name')).toBe('punk_ipa');
    expect(calledUrl().searchParams.get('page')).toBe('2');
    expect(calledUrl().searchParams.get('abv_gt')).toBe('7');
  });

  it('n\'envoie pas beer_name pour une recherche vide', async () => {
    fetchMock.mockResolvedValue(jsonResponse([]));
    await fetchBeers({ name: '  ' });
    expect(calledUrl().searchParams.has('beer_name')).toBe(false);
  });

  it('renvoie des bières du modèle métier', async () => {
    fetchMock.mockResolvedValue(jsonResponse([makeBeerDto(1, { image: '001.png' })]));
    const [beer] = await fetchBeers();
    expect(beer.imageUrl).toBe(`${API_BASE_URL}/images/001.png`);
  });

  it('lève une ApiError sur une réponse en erreur', async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 500));
    await expect(fetchBeers()).rejects.toMatchObject({ status: 500 });
    await expect(fetchBeers()).rejects.toBeInstanceOf(ApiError);
  });

  it('récupère une bière par id', async () => {
    fetchMock.mockResolvedValue(jsonResponse(makeBeerDto(7)));
    const beer = await fetchBeer(7);
    expect(beer.name).toBe('Beer 7');
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/beers\/7$/);
  });
});
