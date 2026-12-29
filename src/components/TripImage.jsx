import { useState } from 'react'

export default function TripImage({ src, alt, className }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-teal text-white ${className}`}>
        No photo
      </div>
    )
  }

  return <img src={src} alt={alt} onError={() => setFailedSrc(src)} className={`object-cover ${className}`} />
}