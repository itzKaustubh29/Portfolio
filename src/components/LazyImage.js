import { useState } from 'react';

/**
 * Image with native lazy loading and a soft fade-in once decoded.
 */
export default function LazyImage({ src, alt, className, ...rest }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${className ?? ''} lazy-image${loaded ? ' lazy-image--loaded' : ''}`.trim()}
      onLoad={() => setLoaded(true)}
      {...rest}
    />
  );
}
