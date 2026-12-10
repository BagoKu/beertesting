interface Props {
  value: string;
  onChange: (value: string) => void;
  strength: string;
  onStrengthChange: (strength: string) => void;
}

export const STRENGTHS = [
  { value: 'light', label: 'Légères (< 5 %)' },
  { value: 'medium', label: 'Moyennes (5 – 7 %)' },
  { value: 'strong', label: 'Fortes (> 7 %)' },
];

export function SearchBar({ value, onChange, strength, onStrengthChange }: Props) {
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        aria-label="Rechercher une bière"
        placeholder="Rechercher une bière (ex : punk, stout…)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <select aria-label="Force" value={strength} onChange={(e) => onStrengthChange(e.target.value)}>
        <option value="">Toutes les forces</option>
        {STRENGTHS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </form>
  );
}
