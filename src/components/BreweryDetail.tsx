import { useBrewery } from '../hooks/useBrewery';

interface Props {
  id: string;
  onClose: () => void;
}

export function BreweryDetail({ id, onClose }: Props) {
  const { brewery, loading, error } = useBrewery(id);

  return (
    <aside className="detail" aria-label="Détail de la brasserie">
      <button type="button" onClick={onClose}>
        Fermer
      </button>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">{error}</p>}
      {brewery && (
        <>
          <h2>{brewery.name}</h2>
          <p>Type : {brewery.brewery_type}</p>
          <p>
            {[brewery.address_1, brewery.postal_code, brewery.city, brewery.state_province, brewery.country]
              .filter(Boolean)
              .join(', ')}
          </p>
          {brewery.phone && <p>Tél : {brewery.phone}</p>}
          {brewery.website_url && (
            <p>
              <a href={brewery.website_url} target="_blank" rel="noreferrer">
                Site web
              </a>
            </p>
          )}
        </>
      )}
    </aside>
  );
}
