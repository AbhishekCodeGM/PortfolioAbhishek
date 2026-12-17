import { useEffect, useRef } from 'react'
import { useLenis } from 'lenis/react'

/**
 * Thin acid progress bar pinned to the top of the viewport, driven directly
 * by Lenis' progress value.
 */
export function ScrollProgress() {
  const lenis = useLenis()
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!lenis || !bar) return

    const update = () => {
      bar.style.transform = `scaleX(${lenis.progress.toFixed(4)})`
    }
    update()
    lenis.on('scroll', update)
    return () => {
      lenis.off('scroll', update)
    }
  }, [lenis])

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />
}
