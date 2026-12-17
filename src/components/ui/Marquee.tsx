import { useEffect, useRef, type ReactNode } from 'react'
import { useLenis } from 'lenis/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { DiamondIcon } from './Icons'

interface MarqueeProps {
  items: string[]
  speed?: number
  direction?: 1 | -1
  velocityFactor?: number
  className?: string
  separator?: ReactNode
  ariaLabel?: string
}

const COPIES = [0, 1, 2, 3]

/**
 * Seamless marquee that reacts to Lenis scroll velocity — it speeds up when
 * you scroll fast and settles back to its base speed.
 */
export function Marquee({
  items,
  speed = 60,
  direction = 1,
  velocityFactor = 0.25,
  className = '',
  separator,
  ariaLabel,
}: MarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track || reduce) return

    let raf = 0
    let last = performance.now()
    let position = 0
    let groupWidth = 0
    let visible = true
    let boost = 0

    const measure = () => {
      const first = track.querySelector<HTMLElement>('.marquee__group')
      groupWidth = first ? first.getBoundingClientRect().width : 0
    }

    const ro = new ResizeObserver(measure)
    ro.observe(track)
    measure()

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { rootMargin: '120px 0px' },
    )
    io.observe(wrap)

    const frame = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000
      last = now
      if (groupWidth > 0) {
        const velocity = Math.abs(lenis?.velocity ?? 0)
        const targetBoost = Math.min(velocity * velocityFactor, 1400)
        boost += (targetBoost - boost) * 0.08
        if (visible) {
          position += (speed + boost) * dt
          if (position >= groupWidth) position %= groupWidth
        }
      }
      const x = direction === 1 ? -position : position - groupWidth
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [direction, lenis, reduce, speed, velocityFactor])

  const group = (copy: number) => (
    <div className="marquee__group" key={copy} aria-hidden={copy !== 0 ? true : undefined}>
      {items.map((item, i) => (
        <span className="marquee__item" key={`${item}-${i}`}>
          <span className="marquee__text">{item}</span>
          <span className="marquee__sep" aria-hidden="true">
            {separator ?? <DiamondIcon size={10} />}
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      ref={wrapRef}
      className={`marquee ${className}`}
      role="marquee"
      aria-label={ariaLabel ?? items.join(', ')}
    >
      <div ref={trackRef} className="marquee__track">
        {COPIES.map((copy) => group(copy))}
      </div>
    </div>
  )
}
