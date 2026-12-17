import { useEffect, useRef } from 'react'
import { useFinePointer } from '../hooks/useFinePointer'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Cursor.css'

type CursorMode = 'default' | 'hover' | 'label'

/**
 * Custom trailing cursor. Grows on links/buttons and morphs into a labelled
 * acid disc over project visuals ("VIEW").
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const enabled = fine && !reduce

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label) return

    document.documentElement.classList.add('has-custom-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const setMode = (mode: CursorMode, text = '') => {
      ring.dataset.mode = mode
      if (mode === 'label') label.textContent = text || 'VIEW'
    }

    const onMove = (event: PointerEvent) => {
      mx = event.clientX
      my = event.clientY
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null
      if (!target || typeof target.closest !== 'function') return
      const view = target.closest<HTMLElement>('[data-cursor="view"]')
      if (view) {
        setMode('label', view.dataset.cursorLabel ?? 'VIEW')
        return
      }
      const hover = target.closest('a, button, [role="button"], [data-cursor="hover"]')
      setMode(hover ? 'hover' : 'default')
    }

    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => {
      dot.classList.add('is-hidden')
      ring.classList.add('is-hidden')
    }
    const onEnter = () => {
      dot.classList.remove('is-hidden')
      ring.classList.remove('is-hidden')
    }

    const frame = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`
      raf = requestAnimationFrame(frame)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.documentElement.addEventListener('pointerenter', onEnter)
    raf = requestAnimationFrame(frame)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.removeEventListener('pointerenter', onEnter)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={dotRef} className="cursor__dot" />
      <div ref={ringRef} className="cursor__ring" data-mode="default">
        <span className="cursor__shape">
          <span ref={labelRef} className="cursor__label" />
        </span>
      </div>
    </div>
  )
}
