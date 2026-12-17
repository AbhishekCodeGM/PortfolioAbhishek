import { useEffect, type ReactNode } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { easeOutExpo } from '../lib/ease'

gsap.registerPlugin(ScrollTrigger)

/**
 * Delegated smooth scrolling for every in-page anchor links (excluding ones
 * that already handled the click themselves, like the navbar). When reduced
 * motion is preferred the jump is instant instead of animated.
 */
function AnchorScroll() {
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (!lenis) return

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const target = event.target as Element | null
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      let destination: number | Element | null = 0
      if (hash !== '#top') {
        try {
          destination = document.querySelector(hash)
        } catch {
          return
        }
        if (!destination) return
      }

      event.preventDefault()
      lenis.scrollTo(
        destination,
        reduce
          ? { immediate: true, force: true, offset: 0 }
          : { offset: 0, duration: 1.45, easing: easeOutExpo, force: true },
      )
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis, reduce])

  return null
}

/**
 * Drives Lenis from GSAP's ticker (single RAF loop) and keeps ScrollTrigger
 * in sync with Lenis' smoothed scroll position.
 */
function GsapBridge() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Small debug hook: inspect / drive smooth scrolling from the console
    const debugWindow = window as unknown as { __lenis?: typeof lenis }
    debugWindow.__lenis = lenis

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tick)
      if (debugWindow.__lenis === lenis) delete debugWindow.__lenis
    }
  }, [lenis])

  useEffect(() => {
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
    }
  }, [])

  return null
}

/**
 * Pause / resume Lenis (used while the intro or mobile menu is open).
 */
export function ScrollLock({ locked }: { locked: boolean }) {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    if (locked) lenis.stop()
    else lenis.start()
  }, [lenis, locked])

  useEffect(() => {
    document.body.classList.toggle('is-locked', locked)
    return () => document.body.classList.remove('is-locked')
  }, [locked])

  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = usePrefersReducedMotion()

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: reduce ? 1 : 0.085,
        smoothWheel: !reduce,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        autoResize: true,
        overscroll: true,
        anchors: false,
      }}
    >
      <AnchorScroll />
      <GsapBridge />
      {children}
    </ReactLenis>
  )
}
