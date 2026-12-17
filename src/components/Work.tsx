import { useEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { experiments, projects } from '../data/portfolio'
import { SectionHead } from './ui/SectionHead'
import { FadeIn, LineReveal } from './ui/Reveal'
import { ScrambleHover } from './ui/ScrambleHover'
import { PROJECT_VISUALS } from './ProjectVisuals'
import './Work.css'

gsap.registerPlugin(ScrollTrigger)

export function Work() {
  const rootRef = useRef<HTMLElement>(null)
  const [hoveredLab, setHoveredLab] = useState<number | null>(null)

  // Scrub each project's visual in as it scrolls up behind the next card
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project__visual').forEach((visual) => {
        const card = visual.closest('.project')
        if (!card) return
        gsap.fromTo(
          visual,
          { y: 56, scale: 0.93, rotate: 1.6 },
          {
            y: 0,
            scale: 1,
            rotate: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'top 36%',
              scrub: true,
            },
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section work" id="work" ref={rootRef}>
      <div className="container">
        <SectionHead index="02" label="Selected work" note="Four systems · built end to end" />

        <div className="work__intro">
          <h2 className="sec-title work__title">
            <span className="sec-title__line">
              <LineReveal>Things I&apos;ve</LineReveal>
            </span>
            <span className="sec-title__line">
              <LineReveal delay={0.08}>
                built <em>from scratch.</em>
              </LineReveal>
            </span>
          </h2>
          <FadeIn delay={0.2} className="work__aside">
            <p>
              Every project below started as a blank file — models, tokenizers, agents and
              retrieval systems designed, trained and shipped end to end.
            </p>
            <span className="mono work__count">(04) projects — 2025 → 2026</span>
          </FadeIn>
        </div>

        <div className="work__stack">
          {projects.map((project, i) => {
            const Visual = PROJECT_VISUALS[project.visual]
            return (
              <div
                className="work__item"
                key={project.id}
                style={{ '--i': i } as CSSProperties}
              >
                <article
                  className="project on-light"
                  style={{ background: project.bg, color: project.fg } as CSSProperties}
                  aria-labelledby={`project-title-${project.id}`}
                >
                  <header className="project__top mono">
                    <span>
                      {project.index} <span className="project__slash">/</span> 04
                    </span>
                    <span className="project__year">{project.year}</span>
                  </header>

                  <div className="project__grid">
                    <div className="project__info">
                      <span className="mono project__kicker">{project.kicker}</span>
                      <h3 className="project__title" id={`project-title-${project.id}`}>
                        {project.title}
                      </h3>
                      <p className="project__desc">{project.description}</p>

                      <ul className="project__highlights">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <div className="project__meta mono">
                        {project.meta.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <footer className="project__foot">
                        <ul className="project__tags" aria-label="Tech stack">
                          {project.tags.map((tag) => (
                            <li key={tag} className="chip">
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <a
                          className="project__link"
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <span>Explore the build</span>
                          <ArrowUpRight size={16} />
                        </a>
                      </footer>
                    </div>

                    <div className="project__visual" data-cursor="view" data-cursor-label="View">
                      {Visual ? <Visual /> : null}
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>

        <div className="work__more">
          <div className="work__more-head">
            <h3 className="work__more-title">
              More experiments <em>/ in the lab</em>
            </h3>
            <span className="mono muted">(04) side quests</span>
          </div>
          <ul className="lab">
            {experiments.map((exp, i) => (
              <li key={exp.title}>
                <a
                  className="lab__row"
                  href={exp.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onPointerEnter={() => setHoveredLab(i)}
                  onPointerLeave={() => setHoveredLab(null)}
                  onFocus={() => setHoveredLab(i)}
                  onBlur={() => setHoveredLab(null)}
                >
                  <span className="lab__idx mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="lab__title">
                    <ScrambleHover text={exp.title} active={hoveredLab === i} />
                  </span>
                  <span className="lab__desc">{exp.description}</span>
                  <span className="lab__tag mono">{exp.tag}</span>
                  <span className="lab__year mono">{exp.year}</span>
                  <span className="lab__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
