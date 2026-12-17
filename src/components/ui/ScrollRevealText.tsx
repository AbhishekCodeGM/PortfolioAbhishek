import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

interface ScrollRevealTextProps {
  text: string
  className?: string
}

/**
 * Words start dim and light up one by one as you scroll through the paragraph.
 */
export function ScrollRevealText({ text, className = '' }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.82', 'end 0.52'],
  })
  const words = text.split(' ')

  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        )
      })}
    </p>
  )
}

function Word({
  children,
  progress,
  range,
}: {
  children: ReactNode
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="scroll-text__word">
      <span className="scroll-text__ghost" aria-hidden="true">
        {children}
      </span>
      <motion.span className="scroll-text__live" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  )
}
