import { useState } from 'react'

export default function ResponsiveImage({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-video',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
}) {
  const [failed, setFailed] = useState(false)

  if (!src) return null

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      {failed ? (
        <div
          className="absolute inset-0 bg-gradient-to-br from-accent/25 via-violet/20 to-cyan/15"
          role="img"
          aria-label={alt}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          sizes={sizes}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  )
}
