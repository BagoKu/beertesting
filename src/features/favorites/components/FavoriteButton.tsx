interface Props {
  beerName: string;
  isFavorite: boolean;
  onToggle: () => void;
}

export function FavoriteButton({ beerName, isFavorite, onToggle }: Props) {
  const label = isFavorite ? `Retirer ${beerName} des favoris` : `Ajouter ${beerName} aux favoris`;
  return (
    <button type="button" className="fav-button" aria-pressed={isFavorite} aria-label={label} onClick={onToggle}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
