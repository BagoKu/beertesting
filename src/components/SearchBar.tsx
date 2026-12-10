interface Props {
  value: string;
  onChange: (value: string) => void;
  type: string;
  onTypeChange: (type: string) => void;
}

const TYPES = ['micro', 'nano', 'regional', 'brewpub', 'large', 'planning', 'bar', 'contract', 'proprietor', 'closed'];

export function SearchBar({ value, onChange, type, onTypeChange }: Props) {
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        aria-label="Rechercher une brasserie"
        placeholder="Rechercher une brasserie (ex : dog, stone…)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <select aria-label="Type de brasserie" value={type} onChange={(e) => onTypeChange(e.target.value)}>
        <option value="">Tous les types</option>
        {TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </form>
  );
}
