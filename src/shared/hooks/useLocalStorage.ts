import { useEffect, useState } from 'react';

function readStoredValue<T>(key: string, initialValue: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? initialValue : (JSON.parse(raw) as T);
  } catch {
    // JSON invalide ou stockage indisponible (mode privé) : on repart de la valeur initiale.
    return initialValue;
  }
}

/** `useState` persisté dans le localStorage (lecture paresseuse à l'initialisation). */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStoredValue(key, initialValue));

  // L'écriture est un effet de bord : elle vit dans un effet, pas dans l'updater de setState (qui doit rester pur).
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota dépassé ou stockage indisponible : l'état reste en mémoire */
    }
  }, [key, value]);

  return [value, setValue] as const;
}
