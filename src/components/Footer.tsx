import { useEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'
import { LocalClock } from './ui/Badges'
import { DiamondIcon, socialIcons } from './ui/Icons'
import { ScrambleHover } from './ui/ScrambleHover'
import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

interface FooterProps {
  onReplayIntro: () => void
}

export function Footer({ onReplayIntro }: FooterProps) {
  const rootRef = useRef<HTMLElement>(null)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Continuous curtain parallax on the outer wrapper
      gsap.fromTo(
        '.footer__parallax-wrap',
        { yPercent: -10 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      )

      // Desktop: one-step-at-a-time staircase sequence on entry
      mm.add('(min-width: 1081px)', () => {
        const stairs = gsap.utils.toArray<HTMLElement>('.footer__stair')
        const ticks = gsap.utils.toArray<HTMLElement>('.footer__stair-tick')
        const bodies = gsap.utils.toArray<HTMLElement>('.footer__stair-body')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            once: true,
          },
        })

        stairs.forEach((stair, i) => {
          const at = i * 0.17
          tl.fromTo(
            stair,
            {
              y: -56,
              clipPath: 'inset(0% 0% 100% 0%)',
              opacity: 0,
            },
            {
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              ease: 'power3.out',
              duration: 0.38,
            },
            at,
          )

          if (bodies[i]) {
            tl.fromTo(
              bodies[i],
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                ease: 'power3.out',
                duration: 0.32,
              },
              at + 0.08,
            )
          }

          if (ticks[i]) {
            tl.fromTo(
              ticks[i],
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'power2.out',
                duration: 0.26,
              },
              at + 0.1,
            )
          }
        })

        const afterStairs = stairs.length * 0.17

        tl.fromTo(
          '.footer__wordmark',
          { yPercent: 45, scaleY: 1.15, opacity: 0 },
          {
            yPercent: 0,
            scaleY: 1,
            opacity: 1,
            ease: 'power3.out',
            duration: 0.6,
          },
          afterStairs - 0.05,
        )

        tl.fromTo(
          '.footer__base',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            duration: 0.4,
          },
          afterStairs + 0.12,
        )
      })

      // Compact screens: sequential step-by-step card reveal
      mm.add('(max-width: 1080px)', () => {
        const stairs = gsap.utils.toArray<HTMLElement>('.footer__stair')
        const ticks = gsap.utils.toArray<HTMLElement>('.footer__stair-tick')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 88%',
            once: true,
          },
        })

        stairs.forEach((stair, i) => {
          const at = i * 0.15
          tl.fromTo(
            stair,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, ease: 'power3.out', duration: 0.36 },
            at,
          )
          if (ticks[i]) {
            tl.fromTo(
              ticks[i],
              { scaleX: 0 },
              { scaleX: 1, ease: 'power2.out', duration: 0.24 },
              at + 0.1,
            )
          }
        })

        const afterStairs = stairs.length * 0.15

        tl.fromTo(
          '.footer__wordmark',
          { yPercent: 30, opacity: 0 },
          { yPercent: 0, opacity: 1, ease: 'power3.out', duration: 0.5 },
          afterStairs - 0.05,
        )

        tl.fromTo(
          '.footer__base',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out', duration: 0.35 },
          afterStairs + 0.1,
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <footer className="footer" ref={rootRef} aria-label="Footer">
      <div className="footer__parallax-wrap">
        <div className="container">
        <div className="footer__stairs">
          {/* Step 01 — Brand & manifesto */}
          <div className="footer__stair footer__stair--brand" style={{ '--step': 0 } as CSSProperties}>
            <span className="footer__stair-tick" aria-hidden="true" />
            <div className="footer__stair-body">
              <div className="footer__stair-head mono" aria-hidden="true">
                <span>01</span>
              </div>
              <a className="footer__brand" href="#top" aria-label="Back to top">
                <DiamondIcon size={12} className="acid" />
                <span>{profile.shortName}</span>
              </a>
              <p className="footer__tagline">
                Transformers, multi-agent systems &amp; interfaces — built from first principles.
              </p>
            </div>
          </div>

          {/* Step 02 — Index navigation */}
          <nav
            className="footer__stair"
            style={{ '--step': 1 } as CSSProperties}
            aria-label="Footer sections"
          >
            <span className="footer__stair-tick" aria-hidden="true" />
            <div className="footer__stair-body">
              <div className="footer__stair-head mono">
                <span>02 / Index</span>
              </div>
              <ul className="footer__list">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      className="footer__link"
                      href={item.href}
                      onPointerEnter={() => setHoveredNav(item.href)}
                      onPointerLeave={() => setHoveredNav(null)}
                      onFocus={() => setHoveredNav(item.href)}
                      onBlur={() => setHoveredNav(null)}
                    >
                      <span className="footer__link-idx mono">{item.index}</span>
                      <ScrambleHover text={item.label} active={hoveredNav === item.href} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Step 03 — Elsewhere */}
          <div className="footer__stair" style={{ '--step': 2 } as CSSProperties}>
            <span className="footer__stair-tick" aria-hidden="true" />
            <div className="footer__stair-body">
              <div className="footer__stair-head mono">
                <span>03 / Elsewhere</span>
              </div>
              <ul className="footer__list">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.icon]
                  return (
                    <li key={social.label}>
                      <a
                        className="footer__link"
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{social.label}</span>
                        <ArrowUpRight size={12} className="footer__link-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          {/* Step 04 — Status */}
          <div className="footer__stair" style={{ '--step': 3 } as CSSProperties}>
            <span className="footer__stair-tick" aria-hidden="true" />
            <div className="footer__stair-body">
              <div className="footer__stair-head mono">
                <span>04 / Status</span>
              </div>
              <p className="footer__avail">{profile.availability}</p>
              <LocalClock className="footer__clock" />
            </div>
          </div>

          {/* Step 05 — Controls */}
          <div className="footer__stair footer__stair--actions" style={{ '--step': 4 } as CSSProperties}>
            <span className="footer__stair-tick" aria-hidden="true" />
            <div className="footer__stair-body">
              <div className="footer__stair-head mono">
                <span>05 / Controls</span>
              </div>
              <div className="footer__actions">
                <button type="button" className="footer__btn mono" onClick={onReplayIntro}>
                  <RotateCcw size={13} aria-hidden="true" />
                  Replay intro
                </button>
                <a className="footer__top mono" href="#top">
                  <span>Back to top</span>
                  <span className="footer__top-icon" aria-hidden="true">
                    <ArrowUp size={14} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__wordmark-wrap" aria-hidden="true">
          <span className="footer__wordmark">
            {profile.shortName}
            <em>.</em>
          </span>
        </div>

        <div className="footer__base mono">
          <span>© 2026 {profile.name}</span>
          <span className="footer__credit">Built with React · Motion · GSAP · Lenis</span>
        </div>
        </div>
      </div>
    </footer>
  )
}
