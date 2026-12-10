import { useState } from 'react';

// TODO (niveau 3, étape 2) : voir EXERCICE.md
export function useLocalStorage<T>(_key: string, initialValue: T) {
  return useState<T>(initialValue);
}
