import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'
import { easeOutExpo, EASE_IN_OUT, EASE_OUT_EXPO } from '../lib/ease'
import { DiamondIcon, socialIcons } from './ui/Icons'
import './Navbar.css'

const SECTION_IDS = navItems.map((item) => item.href.slice(1))

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return active
}

export function Navbar({ ready }: { ready: boolean }) {
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const menuWasOpen = useRef(false)

  useEffect(() => {
    if (!lenis) return
    if (open) {
      menuWasOpen.current = true
      lenis.stop()
    } else if (menuWasOpen.current) {
      menuWasOpen.current = false
      if (ready) lenis.start()
    }
  }, [open, lenis, ready])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = useCallback(
    (hash: string) => {
      setOpen(false)
      if (!lenis) {
        window.location.hash = hash
        return
      }
      lenis.start()
      const target = hash === '#top' ? 0 : hash
      lenis.scrollTo(
        target,
        reduce
          ? { offset: 0, immediate: true, force: true }
          : { offset: 0, duration: 1.5, easing: easeOutExpo, force: true },
      )
    },
    [lenis, reduce],
  )

  const onAnchor = (hash: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    go(hash)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${ready ? 'is-ready' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: ready ? 0.55 : 0 }}
      >
        <div className="nav__inner container">
          <a
            className="nav__logo"
            href="#top"
            onClick={onAnchor('#top')}
            aria-label={`${profile.name} — back to top`}
          >
            <DiamondIcon size={13} className="nav__logo-mark" />
            <span className="nav__logo-text">{profile.shortName}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onAnchor(item.href)}
                className={`nav__link ${active === item.href.slice(1) ? 'is-active' : ''}`}
                aria-current={active === item.href.slice(1) ? 'true' : undefined}
              >
                <span className="nav__link-index mono">{item.index}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a href="#contact" className="glow-btn nav__cta" onClick={onAnchor('#contact')}>
              Let's talk <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="nav__menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.75, ease: EASE_IN_OUT }}
          >
            <span className="menu__ghost" aria-hidden="true">
              {profile.shortName}
            </span>
            <div className="menu__inner container">
              <span className="menu__label mono">(Navigation)</span>
              <nav className="menu__links" aria-label="Mobile">
                {navItems.map((item, i) => (
                  <div className="menu__line" key={item.href}>
                    <motion.a
                      href={item.href}
                      onClick={onAnchor(item.href)}
                      className="menu__link"
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '110%', transition: { duration: 0.36, ease: EASE_IN_OUT, delay: 0 } }}
                      transition={{
                        duration: 0.85,
                        ease: EASE_OUT_EXPO,
                        delay: 0.16 + i * 0.055,
                      }}
                    >
                      <span className="menu__index mono">({item.index})</span>
                      <span className="menu__link-text">{item.label}</span>
                      <ArrowUpRight size={26} className="menu__arrow" />
                    </motion.a>
                  </div>
                ))}
              </nav>

              <div className="menu__footer">
                <a className="menu__email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <div className="menu__socials">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.icon]
                    return (
                      <a
                        key={social.label}
                        className="menu__social"
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                      >
                        <Icon size={16} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
