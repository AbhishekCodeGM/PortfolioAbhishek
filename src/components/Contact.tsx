import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/portfolio'
import { WavyBackground } from './WavyBackground'
import { SectionHead } from './ui/SectionHead'
import { FadeIn, LineReveal } from './ui/Reveal'
import { Magnetic } from './ui/Magnetic'
import { socialIcons } from './ui/Icons'
import { UnderlineToBackground } from './ui/UnderlineToBackground'
import './Contact.css'

async function copyToClipboard(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  const handleCopy = async () => {
    const ok = await copyToClipboard(profile.email)
    if (!ok) return
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__waves" aria-hidden="true">
        <WavyBackground
          colors={['#c9f158', '#b0a2ff', '#6fc8ff', '#ecebe4', '#c9f158']}
          layers={6}
          speed={1.15}
          amplitude={1.2}
          strokeWidth={1.4}
        />
      </div>
      <div className="contact__shade" aria-hidden="true" />

      <div className="container contact__inner">
        <SectionHead index="05" label="Contact" note="Usually replies within a day" />

        <h2 className="contact__title" aria-label="Let's build something intelligent.">
          <span className="contact__title-line" aria-hidden="true">
            <LineReveal>Let&apos;s build</LineReveal>
          </span>
          <span className="contact__title-line" aria-hidden="true">
            <LineReveal delay={0.08}>something</LineReveal>
          </span>
          <span className="contact__title-line contact__title-line--accent" aria-hidden="true">
            <LineReveal delay={0.16}>
              <em>intelligent.</em>
            </LineReveal>
          </span>
        </h2>

        <div className="contact__row">
          <FadeIn className="contact__copy" delay={0.1}>
            <span className="mono contact__avail">
              <i aria-hidden="true" />
              {profile.availability}
            </span>
            <p>
              Have a hard ML problem, an agent idea, or a role where shipping matters? Tell me
              what you&apos;re building — I&apos;ll bring the gradients.
            </p>

            <div className="contact__email-row">
              <UnderlineToBackground className="contact__email" href={`mailto:${profile.email}`}>
                <span>{profile.email}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </UnderlineToBackground>
              <button
                type="button"
                className={`contact__copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopy}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            <div className="contact__socials">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.icon]
                return (
                  <a
                    key={social.label}
                    className="contact__social"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Icon size={15} />
                    <span>{social.label}</span>
                    <ArrowUpRight size={13} className="contact__social-arrow" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </FadeIn>

          <FadeIn className="contact__cta-wrap" delay={0.2}>
            <Magnetic strength={0.32}>
              <a
                className="contact__circle"
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
              >
                <span className="contact__circle-ring" aria-hidden="true" />
                <span className="mono contact__circle-kicker">Say hello</span>
                <ArrowUpRight size={34} className="contact__circle-arrow" aria-hidden="true" />
                <span className="mono contact__circle-sub">Open to work</span>
              </a>
            </Magnetic>
            <span className="mono contact__circle-note">No recruiters? Still say hi.</span>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
