import type { ReactNode } from 'react';
import type { AsyncState } from '../hooks/useAsyncData';

interface Props<T> {
  state: AsyncState<T>;
  children: (data: T) => ReactNode;
  /** Si fourni et vrai, affiche `emptyMessage` à la place des enfants. */
  isEmpty?: (data: T) => boolean;
  emptyMessage?: string;
}

/** Rend les trois états d'un chargement : chargement, erreur, succès (+ vide). Composant pur. */
export function AsyncView<T>({ state, children, isEmpty, emptyMessage = 'Aucun résultat.' }: Props<T>) {
  switch (state.status) {
    case 'loading':
      return (
        <p role="status" className="status">
          Chargement…
        </p>
      );
    case 'error':
      return (
        <p role="alert" className="status status--error">
          {state.message}
        </p>
      );
    case 'success':
      return isEmpty?.(state.data) ? (
        <p role="status" className="status">
          {emptyMessage}
        </p>
      ) : (
        <>{children(state.data)}</>
      );
  }
}
