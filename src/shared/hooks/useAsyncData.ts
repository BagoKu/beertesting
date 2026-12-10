import { useEffect, useState, type DependencyList } from 'react';

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

const isAbortError = (error: unknown) => error instanceof DOMException && error.name === 'AbortError';

/**
 * Charge des données de façon asynchrone et relance le chargement quand `deps` change.
 * La requête précédente est annulée : une réponse lente ne peut pas écraser une plus récente.
 */
export function useAsyncData<T>(
  load: (signal: AbortSignal) => Promise<T>,
  deps: DependencyList,
): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    load(controller.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return;
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : 'Erreur inconnue',
        });
      });

    return () => controller.abort();
    // `load` est recréée à chaque rendu : seules les `deps` explicites déclenchent un rechargement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
