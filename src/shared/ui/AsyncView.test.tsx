import { render, screen } from '@testing-library/react';
import { AsyncView } from './AsyncView';

describe('AsyncView', () => {
  it('affiche le chargement', () => {
    render(<AsyncView state={{ status: 'loading' }}>{() => null}</AsyncView>);
    expect(screen.getByRole('status')).toHaveTextContent('Chargement…');
  });

  it('affiche l\'erreur', () => {
    render(<AsyncView state={{ status: 'error', message: 'Oups' }}>{() => null}</AsyncView>);
    expect(screen.getByRole('alert')).toHaveTextContent('Oups');
  });

  it('affiche le contenu en cas de succès', () => {
    render(<AsyncView state={{ status: 'success', data: 'salut' }}>{(data) => <p>{data}</p>}</AsyncView>);
    expect(screen.getByText('salut')).toBeInTheDocument();
  });

  it('affiche le message « vide » quand il n\'y a rien', () => {
    render(
      <AsyncView state={{ status: 'success', data: [] as string[] }} isEmpty={(d) => d.length === 0} emptyMessage="Rien">
        {() => <p>contenu</p>}
      </AsyncView>,
    );
    expect(screen.getByText('Rien')).toBeInTheDocument();
    expect(screen.queryByText('contenu')).not.toBeInTheDocument();
  });
});
