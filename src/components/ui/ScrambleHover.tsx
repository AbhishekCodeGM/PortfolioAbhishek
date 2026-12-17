import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface ScrambleHoverProps {
  text: string
  className?: string
  /** Optional external trigger (e.g. when a parent row is hovered or focused). */
  active?: boolean
  scrambleSpeed?: number
  characters?: string
}

const DEFAULT_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789_-/'

/**
 * Decodes characters sequentially on hover while keeping layout and screen-reader
 * output stable.
 */
export function ScrambleHover({
  text,
  className = '',
  active,
  scrambleSpeed = 30,
  characters = DEFAULT_CHARS,
}: ScrambleHoverProps) {
  const reduce = useReducedMotion()
  const [selfActive, setSelfActive] = useState(false)
  const [displayText, setDisplayText] = useState(text)

  const isActive = active ?? selfActive

  useEffect(() => {
    if (reduce || !isActive) {
      setDisplayText(text)
      return
    }

    let revealed = 0
    let tick = 0
    const len = text.length

    const id = window.setInterval(() => {
      tick += 1
      if (tick % 2 === 0 && revealed < len) {
        revealed += 1
      }

      let next = ''
      for (let i = 0; i < len; i++) {
        const ch = text[i]
        if (ch === ' ' || i < revealed) {
          next += ch
        } else {
          next += characters[Math.floor(Math.random() * characters.length)]
        }
      }
      setDisplayText(next)

      if (revealed >= len) {
        window.clearInterval(id)
        setDisplayText(text)
      }
    }, scrambleSpeed)

    return () => {
      window.clearInterval(id)
      setDisplayText(text)
    }
  }, [isActive, reduce, text, scrambleSpeed, characters])

  const bindSelf = active === undefined

  return (
    <span
      className={className}
      aria-label={text}
      onPointerEnter={bindSelf ? () => setSelfActive(true) : undefined}
      onPointerLeave={bindSelf ? () => setSelfActive(false) : undefined}
    >
      <span aria-hidden="true">{reduce ? text : displayText}</span>
    </span>
  )
}
