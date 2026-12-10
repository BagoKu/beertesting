import { useState } from 'react';

interface Props {
  src: string | null;
  alt: string;
  className?: string;
}

/** Image d'une bière avec repli (emoji) quand elle est absente ou ne se charge pas. */
export function BeerImage({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div role="img" aria-label={`${alt} (pas d'image)`} className={`beer-image beer-image--placeholder ${className}`}>
        🍺
      </div>
    );
  }
  return (
    <img src={src} alt={alt} loading="lazy" className={`beer-image ${className}`} onError={() => setFailed(true)} />
  );
}
