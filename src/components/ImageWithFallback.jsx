import { useState } from 'react'

/**
 * Renders an <img>, but if the source is missing/broken it swaps in a
 * soft gradient placeholder (with a faint ♡) instead of a broken-image icon.
 */
export default function ImageWithFallback({ src, alt = '', className = '', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return <div className={`photo-img img-fallback ${className}`} role="img" aria-label={alt} />
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`photo-img ${className}`}
      loading={loading}
      onError={() => setFailed(true)}
    />
  )
}
