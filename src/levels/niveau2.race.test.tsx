import { renderHook, waitFor } from '@testing-library/react';
import { useBreweries } from '../hooks/useBreweries';
import { jsonResponse, makeBreweries } from '../test/fixtures';

describe('useBreweries – résultats obsolètes', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('ignore une réponse lente d\'une ancienne recherche', async () => {
    const resolvers: Record<string, (r: Response) => void> = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (url: string, init?: RequestInit) =>
          new Promise<Response>((resolve, reject) => {
            const name = new URL(url).searchParams.get('by_name') ?? '';
            resolvers[name] = resolve;
            init?.signal?.addEventListener('abort', () =>
              reject(new DOMException('Aborted', 'AbortError')),
            );
          }),
      ),
    );

    const { result, rerender } = renderHook(({ q }) => useBreweries(q, 1, ''), {
      initialProps: { q: 'a' },
    });
    rerender({ q: 'ab' });

    // La réponse de "ab" arrive d'abord, celle de "a" (plus lente) arrive après.
    resolvers['ab'](jsonResponse(makeBreweries(1, 100)));
    await waitFor(() => expect(result.current.breweries[0]?.name).toBe('Brewery 100'));
    resolvers['a']?.(jsonResponse(makeBreweries(1, 1)));
    await new Promise((r) => setTimeout(r, 20));

    expect(result.current.breweries[0].name).toBe('Brewery 100');
  });
});
