import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

export function getPrefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia(QUERY).matches
}

export function usePrefersReducedMotion() {
  const [prefers, setPrefers] = useState(getPrefersReducedMotion)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const onChange = () => setPrefers(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return prefers
}
