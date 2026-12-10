import { STRENGTH_OPTIONS, type Strength } from '../domain/beer';

interface Props {
  query: string;
  onQueryChange: (query: string) => void;
  strength: Strength | '';
  onStrengthChange: (strength: Strength | '') => void;
}

export function SearchBar({ query, onQueryChange, strength, onStrengthChange }: Props) {
  return (
    <form className="search-bar" role="search" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        aria-label="Rechercher une bière"
        placeholder="Rechercher une bière (ex : punk, hop…)"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <select
        aria-label="Force"
        value={strength}
        onChange={(event) => onStrengthChange(event.target.value as Strength | '')}
      >
        <option value="">Toutes les forces</option>
        {STRENGTH_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </form>
  );
}
