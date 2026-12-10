import { renderHook, waitFor } from '@testing-library/react';
import { useAsyncData } from './useAsyncData';

describe('useAsyncData', () => {
  it('passe de chargement à succès', async () => {
    const { result } = renderHook(() => useAsyncData(async () => 42, []));
    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => expect(result.current).toEqual({ status: 'success', data: 42 }));
  });

  it('passe à l\'état d\'erreur avec le message', async () => {
    const { result } = renderHook(() => useAsyncData(async () => Promise.reject(new Error('boom')), []));
    await waitFor(() => expect(result.current).toEqual({ status: 'error', message: 'boom' }));
  });

  it('ignore la réponse d\'une requête obsolète (race condition)', async () => {
    const resolvers: Record<string, (value: string) => void> = {};
    const load = (key: string) => (signal: AbortSignal) =>
      new Promise<string>((resolve, reject) => {
        resolvers[key] = resolve;
        signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      });

    const { result, rerender } = renderHook(({ key }) => useAsyncData(load(key), [key]), {
      initialProps: { key: 'a' },
    });
    rerender({ key: 'b' });

    resolvers.b('réponse b');
    await waitFor(() => expect(result.current).toEqual({ status: 'success', data: 'réponse b' }));
    resolvers.a('réponse a (tardive)');
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(result.current).toEqual({ status: 'success', data: 'réponse b' });
  });
});
