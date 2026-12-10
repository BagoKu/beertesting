interface Props {
  page: number;
  hasNextPage: boolean;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, hasNextPage, onPageChange }: Props) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Précédent
      </button>
      <span>Page {page}</span>
      <button type="button" disabled={!hasNextPage} onClick={() => onPageChange(page + 1)}>
        Suivant
      </button>
    </nav>
  );
}
