import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '../shared/ui/Pagination';
import { jsonResponse, makeBeerDtos } from '../test/fixtures';
import { renderApp } from '../test/renderApp';
import { DEFAULT_PER_PAGE } from '../features/beers/api/beersApi';

/** Niveau 1 — Pagination. Lancer une étape : npm run test:n1 -- -t "Étape 3" */

const renderPagination = (props: Partial<Parameters<typeof Pagination>[0]> = {}) =>
  render(<Pagination page={2} hasNextPage onPageChange={() => {}} {...props} />);

describe('Niveau 1 – Pagination', () => {
  describe('Étape 1 – structure', () => {
    it('affiche une navigation accessible nommée « Pagination »', () => {
      renderPagination();
      expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
    });

    it('affiche le numéro de la page courante', () => {
      renderPagination({ page: 4 });
      expect(screen.getByText('Page 4')).toBeInTheDocument();
    });

    it('affiche les boutons « Précédent » et « Suivant »', () => {
      renderPagination();
      expect(screen.getByRole('button', { name: 'Précédent' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Suivant' })).toBeInTheDocument();
    });
  });

  describe('Étape 2 – boutons désactivés', () => {
    it('désactive « Précédent » en page 1', () => {
      renderPagination({ page: 1 });
      expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled();
    });

    it('active « Précédent » à partir de la page 2', () => {
      renderPagination({ page: 2 });
      expect(screen.getByRole('button', { name: 'Précédent' })).toBeEnabled();
    });

    it('désactive « Suivant » quand il n\'y a pas de page suivante', () => {
      renderPagination({ hasNextPage: false });
      expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled();
    });

    it('active « Suivant » quand il y a une page suivante', () => {
      renderPagination({ hasNextPage: true });
      expect(screen.getByRole('button', { name: 'Suivant' })).toBeEnabled();
    });
  });

  describe('Étape 3 – interactions', () => {
    it('appelle onPageChange(page + 1) au clic sur « Suivant »', async () => {
      const onPageChange = vi.fn();
      renderPagination({ page: 2, onPageChange });
      await userEvent.click(screen.getByRole('button', { name: 'Suivant' }));
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3);
    });

    it('appelle onPageChange(page - 1) au clic sur « Précédent »', async () => {
      const onPageChange = vi.fn();
      renderPagination({ page: 2, onPageChange });
      await userEvent.click(screen.getByRole('button', { name: 'Précédent' }));
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(1);
    });
  });

  describe('Étape 4 – dans l\'application', () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      fetchMock.mockReset();
      fetchMock.mockImplementation(async () => jsonResponse(makeBeerDtos(DEFAULT_PER_PAGE)));
      vi.stubGlobal('fetch', fetchMock);
    });
    afterEach(() => vi.unstubAllGlobals());

    it('charge la page suivante au clic sur « Suivant »', async () => {
      renderApp('/');
      await screen.findByText('Beer 1');
      await userEvent.click(screen.getByRole('button', { name: 'Suivant' }));
      await screen.findByText('Page 2');
      expect(new URL(fetchMock.mock.calls.at(-1)![0] as string).searchParams.get('page')).toBe('2');
    });
  });
});
