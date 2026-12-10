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
});
