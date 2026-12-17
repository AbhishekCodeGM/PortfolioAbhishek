import { ArrowUpRight } from 'lucide-react'
import { capabilities } from '../data/portfolio'
import { SectionHead } from './ui/SectionHead'
import { FadeIn, LineReveal } from './ui/Reveal'
import './Capabilities.css'

export function Capabilities() {
  return (
    <section className="section craft" id="craft">
      <div className="container">
        <SectionHead index="03" label="What I do" note="Tensors → agents → interfaces" />

        <div className="craft__head">
          <h2 className="sec-title">
            <span className="sec-title__line">
              <LineReveal>Full stack,</LineReveal>
            </span>
            <span className="sec-title__line">
              <LineReveal delay={0.08}>
                from gradients to <em>UI.</em>
              </LineReveal>
            </span>
          </h2>
        </div>

        <div className="craft__list">
          {capabilities.map((cap, i) => (
            <FadeIn key={cap.index} delay={i * 0.04} className="craft__row">
              <span className="craft__index mono">{cap.index}</span>

              <h3 className="craft__flip" aria-label={cap.title}>
                <span className="craft__persp" aria-hidden="true">
                  <span className="craft__text">{cap.title}</span>
                  <span className="craft__text craft__text--clone">{cap.title}</span>
                </span>
              </h3>

              <div className="craft__detail">
                <p>{cap.description}</p>
                <ul className="craft__tags">
                  {cap.tags.map((tag) => (
                    <li key={tag} className="mono">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="craft__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
