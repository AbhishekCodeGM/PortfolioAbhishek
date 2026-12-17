import { useEffect, useRef } from 'react'
import { motion, type Variants } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile, tickerItems } from '../data/portfolio'
import { EASE_IN_OUT, EASE_OUT_EXPO } from '../lib/ease'
import { WavyBackground } from './WavyBackground'
import { Marquee } from './ui/Marquee'
import { PerspectiveButton } from './ui/PerspectiveButton'
import { DiamondIcon } from './ui/Icons'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const lineVariants: Variants = {
  hidden: { y: '114%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 1.3, ease: EASE_OUT_EXPO, delay: 0.06 + i * 0.11 },
  }),
}

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease: EASE_OUT_EXPO, delay },
  }),
}

export function Hero({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const wavesRef = useRef<HTMLDivElement>(null)

  // Lenis-driven scroll parallax: content drifts up and fades, waves lag behind
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: -12,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to(wavesRef.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={rootRef} aria-label="Introduction">
      <div className="hero__waves" ref={wavesRef} aria-hidden="true">
        <WavyBackground
          colors={['#c9f158', '#b0a2ff', '#6fc8ff', '#ecebe4', '#c9f158', '#b0a2ff']}
          layers={6}
          speed={1}
          amplitude={1.08}
          strokeWidth={1.4}
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner container" ref={contentRef}>
        <div className="hero__meta mono">
          <motion.span
            className="hero__meta-left"
            variants={fadeVariants}
            custom={0.62}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
          >
            <DiamondIcon size={9} className="acid" />
            {profile.role} — {profile.firstName}
          </motion.span>
          <motion.span
            className="hero__meta-right"
            variants={fadeVariants}
            custom={0.74}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
          >
            Portfolio — Vol. 2026
          </motion.span>
        </div>

        <h1 className="hero__title" aria-label="Building AI from first principles.">
          <span className="hero__line" aria-hidden="true">
            <motion.span
              className="hero__line-inner"
              variants={lineVariants}
              custom={0}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
            >
              Building AI
            </motion.span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <motion.span
              className="hero__line-inner"
              variants={lineVariants}
              custom={1}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
            >
              from first
            </motion.span>
          </span>
          <span className="hero__line hero__line--accent" aria-hidden="true">
            <motion.span
              className="hero__line-inner"
              variants={lineVariants}
              custom={2}
              initial="hidden"
              animate={ready ? 'show' : 'hidden'}
            >
              <em>principles.</em>
            </motion.span>
          </span>
        </h1>

        <div className="hero__bottom">
          <motion.div
            className="hero__copy"
            variants={fadeVariants}
            custom={0.7}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
          >
            <p>
              I'm <strong>{profile.name}</strong> — I train transformers from scratch, orchestrate
              multi-agent systems, and ship AI that works beyond the demo.
            </p>
            <div className="hero__ctas">
              <PerspectiveButton href="#work" variant="acid" size="lg">
                See selected work <ArrowDown size={17} />
              </PerspectiveButton>
              <PerspectiveButton href="#about" variant="ghost" size="lg">
                More about me <ArrowUpRight size={17} />
              </PerspectiveButton>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__ticker"
        initial={{ y: '100%' }}
        animate={ready ? { y: '0%' } : { y: '100%' }}
        transition={{ duration: 1.15, ease: EASE_IN_OUT, delay: 0.96 }}
      >
        <Marquee
          items={tickerItems}
          speed={68}
          velocityFactor={0.32}
          ariaLabel="Focus areas"
        />
      </motion.div>
    </section>
  )
}
