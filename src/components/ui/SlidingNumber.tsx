import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT_EXPO } from '../../lib/ease'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

interface SlidingNumberProps {
  /** Formatted number string, e.g. "10.6" or "04" */
  value: string
  className?: string
  delay?: number
}

/**
 * Animate UI–inspired sliding digit counter. Each digit is an odometer strip
 * that rolls into place when scrolled into view.
 */
export function SlidingNumber({ value, className = '', delay = 0 }: SlidingNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  let digitIndex = 0

  return (
    <span ref={ref} className={`sliding-number ${className}`} aria-label={value}>
      {value.split('').map((char, i) => {
        if (!/\d/.test(char)) {
          return (
            <span key={i} className="sliding-number__static" aria-hidden="true">
              {char}
            </span>
          )
        }
        const target = Number(char)
        const order = digitIndex++
        return (
          <span key={i} className="sliding-number__digit" aria-hidden="true">
            <motion.span
              className="sliding-number__strip"
              initial={{ y: '0%' }}
              animate={inView ? { y: `-${target * 10}%` } : { y: '0%' }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 1.5, ease: EASE_OUT_EXPO, delay: delay + order * 0.07 }
              }
            >
              {DIGITS.map((d) => (
                <span key={d} className="sliding-number__cell">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
