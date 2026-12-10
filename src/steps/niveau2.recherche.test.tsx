import { act, renderHook, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useAsyncData } from '../shared/hooks/useAsyncData';
import { useDebounce } from '../shared/hooks/useDebounce';
import { jsonResponse, makeBeerDtos } from '../test/fixtures';
import { renderApp } from '../test/renderApp';

/** Niveau 2 — Recherche fiable. Lancer une étape : npm run test:n2 -- -t "Étape 2" */

describe('Niveau 2 – Recherche fiable', () => {
  describe('Étape 1 – useDebounce : la valeur', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('renvoie la valeur initiale immédiatement', () => {
      const { result } = renderHook(() => useDebounce('a', 300));
      expect(result.current).toBe('a');
    });

    it('ne change pas la valeur avant la fin du délai', () => {
      const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
      rerender({ value: 'ab' });
      act(() => void vi.advanceTimersByTime(299));
      expect(result.current).toBe('a');
    });

    it('propage la nouvelle valeur après le délai', () => {
      const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
      rerender({ value: 'ab' });
      act(() => void vi.advanceTimersByTime(300));
      expect(result.current).toBe('ab');
    });
  });

  describe('Étape 2 – useDebounce : les changements rapides', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('redémarre le délai à chaque changement', () => {
      const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
      rerender({ value: 'ab' });
      act(() => void vi.advanceTimersByTime(200));
      rerender({ value: 'abc' });
      act(() => void vi.advanceTimersByTime(200));
      expect(result.current).toBe('a');
      act(() => void vi.advanceTimersByTime(100));
      expect(result.current).toBe('abc');
    });

    it('ne laisse aucun timer actif après le démontage', () => {
      const { rerender, unmount } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
      rerender({ value: 'ab' });
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });
  });

  describe('Étape 3 – debounce dans l\'application', () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      fetchMock.mockReset();
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(1)));
      vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('n\'émet qu\'une seule requête de recherche pour une frappe rapide', async () => {
      renderApp('/');
      await screen.findByText('Beer 1');
      fetchMock.mockClear();

      await userEvent.type(screen.getByRole('searchbox'), 'dog');
      await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
      expect(new URL(fetchMock.mock.calls[0][0] as string).searchParams.get('beer_name')).toBe('dog');
    });
  });

  describe('Étape 4 – résultats obsolètes (race condition)', () => {
    it('ignore la réponse tardive d\'une ancienne requête', async () => {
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

      // La réponse de "b" arrive d'abord, celle de "a" (plus lente) arrive après.
      resolvers.b('réponse b');
      await waitFor(() => expect(result.current).toEqual({ status: 'success', data: 'réponse b' }));
      resolvers.a('réponse a (tardive)');
      await new Promise((resolve) => setTimeout(resolve, 20));

      expect(result.current).toEqual({ status: 'success', data: 'réponse b' });
    });
  });
});
