import { ArrowUpRight } from 'lucide-react'
import { aboutText, stats } from '../data/portfolio'
import { ScrollRevealText } from './ui/ScrollRevealText'
import { SectionHead } from './ui/SectionHead'
import { SlidingNumber } from './ui/SlidingNumber'
import { FadeIn } from './ui/Reveal'
import { RotatingBadge } from './ui/Badges'
import { TextHighlighter } from './ui/TextHighlighter'
import { UnderlineToBackground } from './ui/UnderlineToBackground'
import './About.css'

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHead index="01" label="About" note="Research mindset · product instinct" />

        <div className="about__lead">
          <ScrollRevealText text={aboutText} />
        </div>

        <div className="about__below">
          <FadeIn className="about__now">
            <span className="mono about__kicker">// Currently</span>
            <p>
              Building open-source tools for <TextHighlighter delay={0.15}>LLM training</TextHighlighter>{' '}
              and <TextHighlighter delay={0.28}>agent orchestration</TextHighlighter>. Open to
              research collaborations and AI/ML roles.
            </p>
            <UnderlineToBackground className="text-link" href="#contact">
              <span>Start a conversation</span>
              <ArrowUpRight size={15} />
            </UnderlineToBackground>
            <RotatingBadge className="about__badge" />
          </FadeIn>

          <div className="about__stats">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08} className="stat">
                <div className="stat__num">
                  <SlidingNumber value={stat.value} delay={0.1 + i * 0.05} />
                  {stat.suffix ? <span className="stat__suffix">{stat.suffix}</span> : null}
                </div>
                <span className="stat__rule" aria-hidden="true" />
                <p className="stat__label">{stat.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
