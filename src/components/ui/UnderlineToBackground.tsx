import type { MouseEventHandler, ReactNode } from 'react'

interface UnderlineToBackgroundProps {
  children: ReactNode
  href: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  className?: string
  ariaLabel?: string
  target?: string
  rel?: string
}

/**
 * Editorial link whose 1px baseline expands upward into an acid highlight
 * on hover or keyboard focus.
 */
export function UnderlineToBackground({
  children,
  href,
  onClick,
  className = '',
  ariaLabel,
  target,
  rel,
}: UnderlineToBackgroundProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      target={target}
      rel={rel}
      data-cursor="hover"
      className={`utb ${className}`}
    >
      <span className="utb__line" aria-hidden="true" />
      <span className="utb__fill" aria-hidden="true" />
      <span className="utb__content">{children}</span>
    </a>
  )
}
