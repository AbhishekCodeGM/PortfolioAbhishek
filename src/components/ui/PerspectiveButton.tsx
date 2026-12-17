import type { MouseEventHandler, ReactNode } from 'react'

type Variant = 'acid' | 'bone' | 'ink' | 'ghost'

interface PerspectiveButtonProps {
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  variant?: Variant
  size?: 'md' | 'lg'
  className?: string
  ariaLabel?: string
}

/**
 * Animate UI–inspired 3D perspective text roll on hover.
 */
export function PerspectiveButton({
  children,
  href = '#',
  onClick,
  variant = 'acid',
  size = 'md',
  className = '',
  ariaLabel,
}: PerspectiveButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor="hover"
      className={`pbtn pbtn--${variant} pbtn--${size} ${className}`}
    >
      <span className="pbtn__inner">
        <span className="pbtn__face pbtn__face--front">{children}</span>
        <span className="pbtn__face pbtn__face--back" aria-hidden="true">
          {children}
        </span>
      </span>
    </a>
  )
}
