import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { DiamondIcon, AsteriskIcon } from './Icons'

/**
 * Rotating circular text badge — pure SVG textPath + CSS spin.
 */
export function RotatingBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`rbadge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="rbadge__ring">
        <defs>
          <path
            id="rbadge-circle"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            fill="none"
          />
        </defs>
        <text className="rbadge__text">
          <textPath href="#rbadge-circle" startOffset="0">
            BUILD · BREAK · LEARN · REPEAT ·
          </textPath>
        </text>
      </svg>
      <span className="rbadge__center">
        <AsteriskIcon size={22} />
      </span>
    </div>
  )
}

/**
 * Live local clock, ticks every second. Uses the system locale / timezone.
 */
export function LocalClock({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [reduce])

  const time = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

  return (
    <span className={`clock mono ${className}`}>
      <DiamondIcon size={7} className="clock__dot" />
      {time} local
    </span>
  )
}
