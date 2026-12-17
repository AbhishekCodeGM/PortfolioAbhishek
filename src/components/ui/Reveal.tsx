import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT_EXPO } from '../../lib/ease'

interface LineRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Masked line reveal — content slides up from behind an overflow-hidden line.
 * With reduced motion the content is rendered already in place.
 */
export function LineReveal({ children, delay = 0, className = '' }: LineRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <span className={`line-reveal ${className}`}>
        <span className="line-reveal__inner">{children}</span>
      </span>
    )
  }

  return (
    // The mask (outer span) is what we observe; the clipped inner span then
    // slides up from behind it once the mask enters the viewport.
    <motion.span
      className={`line-reveal ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      <motion.span
        className="line-reveal__inner"
        variants={{
          hidden: { y: '112%' },
          show: { y: '0%', transition: { duration: 1.05, ease: EASE_OUT_EXPO, delay } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

interface FadeInProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function FadeIn({ children, delay = 0, y = 24, className = '' }: FadeInProps) {
  const reduce = useReducedMotion()

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  )
}
