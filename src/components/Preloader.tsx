import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { WavyBackground } from './WavyBackground'
import { AsteriskIcon, DiamondIcon } from './ui/Icons'
import './Preloader.css'

interface PreloaderProps {
  /** Fired when the exit wipe starts — the hero can begin revealing underneath */
  onReveal: () => void
  /** Fired when the overlay is fully gone and can be unmounted */
  onComplete: () => void
}

const BAR_COUNT = 5
const REPEATS = Array.from({ length: 16 }, (_, i) => i)

const STATUS = [
  { at: 0, text: 'Loading weights' },
  { at: 28, text: 'Warming attention' },
  { at: 55, text: 'Spawning agents' },
  { at: 82, text: 'Aligning tokens' },
  { at: 100, text: 'Ready' },
]

function PreMarquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`pre-marquee ${reverse ? 'pre-marquee--reverse' : ''}`} aria-hidden="true">
      <div className="pre-marquee__track">
        {[0, 1].map((copy) =>
          REPEATS.map((i) => (
            <span className="pre-mq__item" key={`${copy}-${i}`}>
              <DiamondIcon size={11} />
              abhishek
            </span>
          )),
        )}
      </div>
    </div>
  )
}

/**
 * Zain-inspired intro: five bone bars wipe in, a framed visual expands in the
 * centre while a counter runs 0 → 100, then everything wipes away as the hero
 * reveals underneath. Skippable with Esc or the skip button.
 */
export function Preloader({ onReveal, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const onRevealRef = useRef(onReveal)
  const onCompleteRef = useRef(onComplete)
  onRevealRef.current = onReveal
  onCompleteRef.current = onComplete

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const countEl = root.querySelector<HTMLElement>('[data-count]')
    const statusEl = root.querySelector<HTMLElement>('[data-status]')
    const skipBtn = root.querySelector<HTMLButtonElement>('.pre-skip')
    let finished = false
    let currentStatus = -1
    let tl: gsap.core.Timeline | null = null

    if (countEl) countEl.textContent = '000'
    if (statusEl) statusEl.textContent = STATUS[0].text

    const finish = () => {
      if (finished) return
      finished = true
      onCompleteRef.current()
    }

    const skip = () => {
      if (finished) return
      tl?.kill()
      onRevealRef.current()
      gsap.to(root, { autoAlpha: 0, duration: 0.35, ease: 'power2.out', onComplete: finish })
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip()
    }

    const ctx = gsap.context(() => {
      tl = gsap.timeline({
        defaults: { ease: 'power4.inOut' },
        onComplete: finish,
      })

      const counter = { v: 0 }
      const updateCounter = () => {
        const value = Math.round(counter.v)
        if (countEl) countEl.textContent = String(value).padStart(3, '0')
        let idx = 0
        for (let i = 0; i < STATUS.length; i++) {
          if (value >= STATUS[i].at) idx = i
        }
        if (idx !== currentStatus) {
          currentStatus = idx
          if (statusEl) statusEl.textContent = STATUS[idx].text
        }
      }

      // 1 — bars wipe in from the bottom
      tl!.to(
        '.pre-bar',
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, stagger: 0.07 },
        0.05,
      )

      // 2 — HUD + skip fade in
      tl!.to(['.pre-hud', '.pre-skip'], { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.5)

      // 3 — central frame expands from a slit
      tl!.to('.pre-frame', { opacity: 1, duration: 0.15, ease: 'none' }, 0.5)
      tl!.to(
        '.pre-frame',
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power4.inOut' },
        0.5,
      )
      tl!.fromTo(
        '.pre-frame__inner',
        { scale: 1.1 },
        { scale: 1, duration: 2.0, ease: 'power3.out' },
        0.5,
      )

      // 4 — counter 000 → 100 drives the status copy
      tl!.to(
        counter,
        { v: 100, duration: 1.35, ease: 'power2.inOut', onUpdate: updateCounter },
        0.5,
      )

      // 5 — reveal hero underneath while the frame + bars wipe away
      tl!.call(() => onRevealRef.current(), undefined, 2.2)
      tl!.to(['.pre-hud', '.pre-skip'], { opacity: 0, duration: 0.3, ease: 'power2.in' }, 2.2)
      tl!.to(
        '.pre-frame',
        { scale: 0.9, opacity: 0, duration: 0.5, ease: 'power3.inOut' },
        2.25,
      )
      tl!.to(
        '.pre-bar',
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.75,
          stagger: { each: 0.055, from: 'end' },
        },
        2.3,
      )
    }, root)

    window.addEventListener('keydown', onKey)
    skipBtn?.addEventListener('click', skip)

    return () => {
      window.removeEventListener('keydown', onKey)
      skipBtn?.removeEventListener('click', skip)
      tl?.kill()
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader__bars" aria-hidden="true">
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <div className="pre-bar" key={i}>
            {i === 0 ? <PreMarquee /> : null}
            {i === 3 ? <PreMarquee reverse /> : null}
          </div>
        ))}
      </div>

      <div className="pre-frame" aria-hidden="true">
        <div className="pre-frame__waves">
          <WavyBackground
            colors={['#c9f158', '#b0a2ff', '#6fc8ff', '#ecebe4']}
            layers={5}
            speed={1.5}
            amplitude={1.05}
            strokeWidth={1.3}
            interactive={false}
          />
        </div>
        <div className="pre-frame__inner">
          <div className="pre-frame__row mono">
            <span>Portfolio — 2026</span>
            <span>AI · ML · Agents</span>
          </div>
          <div className="pre-frame__center">
            <span className="pre-frame__name">
              abhishek<span className="pre-frame__dot">.</span>
            </span>
          </div>
          <div className="pre-frame__row mono">
            <span>From first principles</span>
            <span>Scroll to explore ↓</span>
          </div>
        </div>
      </div>

      <div className="pre-hud mono" aria-hidden="true">
        <span className="pre-hud__left">
          <AsteriskIcon size={12} className="pre-hud__spin" />
          <span data-status>Loading weights</span>
        </span>
        <span className="pre-hud__right">
          <span data-count>000</span>
          <span className="pre-hud__pct">%</span>
        </span>
      </div>

      <button type="button" className="pre-skip mono">
        Skip intro [esc]
      </button>
    </div>
  )
}
