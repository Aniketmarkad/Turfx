import { useState } from 'react';

/** Image that degrades to a styled placeholder if the URL fails to load. */
export default function SafeImage({ src, alt, className = '', eager = false, fallback = null }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        {fallback}
      </div>
    );
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
