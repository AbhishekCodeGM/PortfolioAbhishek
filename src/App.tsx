import { useCallback, useEffect, useState } from 'react'
import { useLenis } from 'lenis/react'
import { getPrefersReducedMotion, usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { SmoothScroll, ScrollLock } from './components/SmoothScroll'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { ScrollProgress } from './components/ScrollProgress'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Capabilities } from './components/Capabilities'
import { Stack } from './components/Stack'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function AppShell() {
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()
  // The intro replay on every load / refresh — unless reduced motion is on.
  const [showIntro, setShowIntro] = useState(() => !getPrefersReducedMotion())
  const [ready, setReady] = useState(() => getPrefersReducedMotion())
  const [introKey, setIntroKey] = useState(0)

  // Always begin at the top on a fresh load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  const handleReveal = useCallback(() => setReady(true), [])

  const handleComplete = useCallback(() => setShowIntro(false), [])

  const handleReplayIntro = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }
    setReady(false)
    setIntroKey((k) => k + 1)
    setShowIntro(true)
  }, [lenis])

  // If the visitor switches on reduced motion mid-intro, let them in immediately
  useEffect(() => {
    if (!reduce || !showIntro) return
    setReady(true)
    setShowIntro(false)
  }, [reduce, showIntro])

  return (
    <>
      <ScrollLock locked={showIntro} />
      <ScrollProgress />
      <Cursor />

      <div className="site" inert={showIntro}>
        <Navbar ready={ready} />
        <main>
          <Hero ready={ready} />
          <About />
          <Work />
          <Capabilities />
          <Stack />
          <Contact />
        </main>
        <Footer onReplayIntro={handleReplayIntro} />
      </div>

      <div className="site-grain" aria-hidden="true" />

      {showIntro ? (
        <Preloader key={introKey} onReveal={handleReveal} onComplete={handleComplete} />
      ) : null}
    </>
  )
}

export default function App() {
  return (
    <SmoothScroll>
      <AppShell />
    </SmoothScroll>
  )
}
