import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('désactive « Précédent » en page 1', () => {
    render(<Pagination page={1} hasNextPage onPageChange={() => {}} />);
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled();
  });

  it('désactive « Suivant » sans page suivante', () => {
    render(<Pagination page={3} hasNextPage={false} onPageChange={() => {}} />);
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled();
  });

  it('notifie la nouvelle page au clic', async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} hasNextPage onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    await userEvent.click(screen.getByRole('button', { name: 'Précédent' }));
    expect(onPageChange).toHaveBeenNthCalledWith(1, 3);
    expect(onPageChange).toHaveBeenNthCalledWith(2, 1);
  });
});
