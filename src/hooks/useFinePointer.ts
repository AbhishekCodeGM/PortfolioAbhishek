import { useEffect, useState } from 'react'

const QUERY = '(hover: hover) and (pointer: fine)'

export function getFinePointer() {
  if (typeof window === 'undefined') return false
  return window.matchMedia(QUERY).matches
}

export function useFinePointer() {
  const [fine, setFine] = useState(getFinePointer)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const onChange = () => setFine(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return fine
}
