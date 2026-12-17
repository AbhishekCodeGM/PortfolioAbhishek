import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stackCategories, stackMarquee } from '../data/portfolio'
import { SectionHead } from './ui/SectionHead'
import { FadeIn, LineReveal } from './ui/Reveal'
import { Marquee } from './ui/Marquee'
import { ScrambleHover } from './ui/ScrambleHover'
import { AsteriskIcon, DiamondIcon } from './ui/Icons'
import './Stack.css'

gsap.registerPlugin(ScrollTrigger)

const CARD_THEMES = [
  {
    accent: 'var(--acid)',
    glow: 'rgba(201, 241, 88, 0.14)',
    border: 'rgba(201, 241, 88, 0.42)',
  },
  {
    accent: 'var(--violet)',
    glow: 'rgba(176, 162, 255, 0.15)',
    border: 'rgba(176, 162, 255, 0.44)',
  },
  {
    accent: 'var(--blue)',
    glow: 'rgba(111, 200, 255, 0.14)',
    border: 'rgba(111, 200, 255, 0.42)',
  },
] as const

export function Stack() {
  const rootRef = useRef<HTMLElement>(null)
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const cards = gsap.utils.toArray<HTMLElement>('.stack-card')

      // Desktop: 3-card staircase + subtle deck fan-in scrubbed by scroll
      mm.add('(min-width: 981px)', () => {
        const starts = [
          { y: 96, x: -18, rotate: -2.4, opacity: 0.2 },
          { y: 48, x: 0, rotate: 0, scale: 0.95, opacity: 0.2 },
          { y: 140, x: 18, rotate: 2.4, opacity: 0.2 },
        ]

        cards.forEach((card, i) => {
          const from = starts[i] ?? { y: 60, opacity: 0.2 }
          gsap.fromTo(
            card,
            from,
            {
              y: 0,
              x: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '.stack__grid',
                start: 'top 92%',
                end: 'top 34%',
                scrub: true,
              },
            },
          )
        })
      })

      // Compact screens: clean vertical scroll rise per card
      mm.add('(max-width: 980px)', () => {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 42, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 58%',
                scrub: true,
              },
            },
          )
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    card.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section className="section stack" id="stack" ref={rootRef}>
      <div className="container">
        <SectionHead index="04" label="Stack & tools" note="Daily drivers · always learning" />

        <div className="stack__head">
          <h2 className="sec-title">
            <span className="sec-title__line">
              <LineReveal>The tools</LineReveal>
            </span>
            <span className="sec-title__line">
              <LineReveal delay={0.08}>
                behind the <em>tokens.</em>
              </LineReveal>
            </span>
          </h2>
          <FadeIn delay={0.16} className="stack__aside">
            <p>
              I pick tools that stay out of the way — fast, inspectable and boring in
              production. Scroll fast and the wall below picks up the pace with you.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="stack__tickers" role="group" aria-label="Technologies I work with">
        <Marquee
          items={stackMarquee}
          speed={54}
          velocityFactor={0.5}
          separator={<AsteriskIcon size={30} strokeWidth={1.8} />}
          className="stack__mq stack__mq--solid"
          ariaLabel="PyTorch, Python, CUDA, Triton, Transformers, vLLM, FastAPI, React, Docker, Redis, Postgres, Weights and Biases"
        />
        <Marquee
          items={stackMarquee}
          speed={62}
          direction={-1}
          velocityFactor={0.5}
          separator={<DiamondIcon size={22} />}
          className="stack__mq stack__mq--outline"
          ariaLabel="PyTorch, Python, CUDA, Triton, Transformers, vLLM, FastAPI, React, Docker, Redis, Postgres, Weights and Biases"
        />
      </div>

      <div className="container">
        <div className="stack__grid">
          {stackCategories.map((cat, i) => {
            const theme = CARD_THEMES[i % CARD_THEMES.length]
            return (
              <article
                key={cat.index}
                className="stack-card"
                onPointerMove={handleCardPointerMove}
                style={
                  {
                    '--card-accent': theme.accent,
                    '--card-glow': theme.glow,
                    '--card-border': theme.border,
                  } as CSSProperties
                }
              >
                <span className="stack-card__spot" aria-hidden="true" />
                <span className="stack-card__ring" aria-hidden="true" />

                <header className="stack-card__head">
                  <span className="mono stack-card__letter">({cat.index})</span>
                  <h3 className="stack-card__title">{cat.label}</h3>
                  <span className="mono stack-card__count">
                    {String(cat.items.length).padStart(2, '0')}
                  </span>
                </header>
                <ul className="stack-card__list">
                  {cat.items.map((item, j) => {
                    const rowId = `${cat.index}-${j}`
                    return (
                      <li
                        key={item}
                        onPointerEnter={() => setHoveredRow(rowId)}
                        onPointerLeave={() => setHoveredRow(null)}
                      >
                        <span className="mono stack-card__idx">
                          {String(j + 1).padStart(2, '0')}
                        </span>
                        <span className="stack-card__item">
                          <ScrambleHover
                            text={item}
                            active={hoveredRow === rowId}
                            scrambleSpeed={24}
                          />
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
