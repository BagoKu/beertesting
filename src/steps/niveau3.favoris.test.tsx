import { act, render, renderHook, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FavoriteButton } from '../features/favorites/components/FavoriteButton';
import { useFavorites } from '../features/favorites/hooks/useFavorites';
import { useLocalStorage } from '../shared/hooks/useLocalStorage';
import { jsonResponse, makeBeerDtos } from '../test/fixtures';
import { renderApp } from '../test/renderApp';

/**
 * Niveau 3 — Favoris. Lancer une étape : npm run test:n3 -- -t "Étape 4"
 * Contrat des fichiers à créer : voir EXERCICE.md.
 */

beforeEach(() => window.localStorage.clear());

describe('Niveau 3 – Favoris', () => {
  describe('Étape 1 – FavoriteButton', () => {
    it('propose d\'ajouter aux favoris quand la bière n\'en est pas une', () => {
      render(<FavoriteButton beerName="Punk IPA" isFavorite={false} onToggle={() => {}} />);
      expect(screen.getByRole('button', { name: 'Ajouter Punk IPA aux favoris' })).toHaveAttribute('aria-pressed', 'false');
    });

    it('propose de retirer des favoris quand la bière en est une', () => {
      render(<FavoriteButton beerName="Punk IPA" isFavorite onToggle={() => {}} />);
      expect(screen.getByRole('button', { name: 'Retirer Punk IPA des favoris' })).toHaveAttribute('aria-pressed', 'true');
    });

    it('appelle onToggle au clic', async () => {
      const onToggle = vi.fn();
      render(<FavoriteButton beerName="Punk IPA" isFavorite={false} onToggle={onToggle} />);
      await userEvent.click(screen.getByRole('button'));
      expect(onToggle).toHaveBeenCalledOnce();
    });
  });

  describe('Étape 2 – useLocalStorage', () => {
    it('renvoie la valeur initiale quand rien n\'est stocké', () => {
      const { result } = renderHook(() => useLocalStorage('k', ['défaut']));
      expect(result.current[0]).toEqual(['défaut']);
    });

    it('lit la valeur déjà stockée', () => {
      window.localStorage.setItem('k', JSON.stringify([1, 2]));
      const { result } = renderHook(() => useLocalStorage<number[]>('k', []));
      expect(result.current[0]).toEqual([1, 2]);
    });

    it('écrit dans le localStorage quand la valeur change', () => {
      const { result } = renderHook(() => useLocalStorage<number[]>('k', []));
      act(() => result.current[1]([3]));
      expect(result.current[0]).toEqual([3]);
      expect(JSON.parse(window.localStorage.getItem('k')!)).toEqual([3]);
    });

    it('retombe sur la valeur initiale si le contenu stocké est du JSON invalide', () => {
      window.localStorage.setItem('k', '{pas du json');
      const { result } = renderHook(() => useLocalStorage<number[]>('k', []));
      expect(result.current[0]).toEqual([]);
    });
  });

  describe('Étape 3 – useFavorites', () => {
    it('démarre sans favoris', () => {
      const { result } = renderHook(() => useFavorites());
      expect(result.current.favoriteIds).toEqual([]);
      expect(result.current.isFavorite(1)).toBe(false);
    });

    it('ajoute puis retire un favori avec toggleFavorite', () => {
      const { result } = renderHook(() => useFavorites());
      act(() => result.current.toggleFavorite(7));
      expect(result.current.isFavorite(7)).toBe(true);
      act(() => result.current.toggleFavorite(7));
      expect(result.current.isFavorite(7)).toBe(false);
    });

    it('conserve les favoris d\'un montage à l\'autre', () => {
      const first = renderHook(() => useFavorites());
      act(() => first.result.current.toggleFavorite(5));
      first.unmount();

      const second = renderHook(() => useFavorites());
      expect(second.result.current.isFavorite(5)).toBe(true);
    });
  });

  describe('Étape 4 – dans l\'application', () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      fetchMock.mockReset();
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(3)));
      vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('affiche un bouton favori sur chaque carte et le fait basculer', async () => {
      renderApp('/');
      await userEvent.click(await screen.findByRole('button', { name: 'Ajouter Beer 1 aux favoris' }));
      expect(screen.getByRole('button', { name: 'Retirer Beer 1 des favoris' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Ajouter Beer 2 aux favoris' })).toBeInTheDocument();
    });

    it('retrouve les favoris après rechargement de la page', async () => {
      const first = renderApp('/');
      await userEvent.click(await screen.findByRole('button', { name: 'Ajouter Beer 2 aux favoris' }));
      first.unmount();

      renderApp('/');
      expect(await screen.findByRole('button', { name: 'Retirer Beer 2 des favoris' })).toBeInTheDocument();
    });

    it('ne plante pas si le stockage contient des données invalides', async () => {
      window.localStorage.setItem('beer-favorites', '{pas du json');
      renderApp('/');
      expect(await screen.findByText('Beer 1')).toBeInTheDocument();
    });

    it('« Favoris uniquement » n\'affiche que les favoris', async () => {
      renderApp('/');
      await userEvent.click(await screen.findByRole('button', { name: 'Ajouter Beer 3 aux favoris' }));
      await userEvent.click(screen.getByLabelText('Favoris uniquement'));

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(1);
      expect(within(items[0]).getByText('Beer 3')).toBeInTheDocument();
    });
  });
});
