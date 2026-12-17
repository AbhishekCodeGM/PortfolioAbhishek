import { useRef, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT_EXPO } from '../../lib/ease'

interface TextHighlighterProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'subtle' | 'acid'
}

/**
 * Quiet left-to-right marker highlight triggered once as the phrase enters view.
 */
export function TextHighlighter({
  children,
  className = '',
  delay = 0.12,
  variant = 'subtle',
}: TextHighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()

  return (
    <span ref={ref} className={`hl hl--${variant} ${className}`}>
      <motion.span
        className="hl__bg"
        aria-hidden="true"
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={inView || reduce ? { scaleX: 1 } : { scaleX: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.85, ease: EASE_OUT_EXPO, delay }
        }
      />
      <span className="hl__text">{children}</span>
    </span>
  )
}
