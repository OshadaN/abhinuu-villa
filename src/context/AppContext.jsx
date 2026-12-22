import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { SECTIONS, emitNav, idFromPath, pathFor } from '../lib/navigation'
import { prefersReducedMotion } from '../lib/hooks'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export function AppProvider({ children }) {
  // 'loading' -> 'revealing' (loader wipes away) -> 'ready'
  const [phase, setPhase] = useState('loading')
  const [activeId, setActiveId] = useState(() => idFromPath(window.location.pathname))
  const navigating = useRef(false)
  const activeRef = useRef(activeId)
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  const goTo = useCallback((id, { push = true, instant = false } = {}) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = Math.round(el.getBoundingClientRect().top + window.scrollY)
    const path = pathFor(id)
    if (push && window.location.pathname !== path) window.history.pushState({ id }, '', path)
    activeRef.current = id
    setActiveId(id)
    emitNav(id, 'start')
    gsap.killTweensOf(window)
    const finish = () => {
      navigating.current = false
      emitNav(id, 'end')
    }
    if (instant || prefersReducedMotion()) {
      window.scrollTo(0, top)
      finish()
      return
    }
    navigating.current = true

    // Touch devices (iPhone / Android): use the browser's own smooth scrolling, which runs off the main thread and
    // doesn't fight with finger momentum. A safety net jumps to the target if the browser ever stalls.
    if (window.matchMedia('(pointer: coarse)').matches) {
      let raf = 0
      let done = false
      let moved = false
      let still = 0
      let last = window.scrollY
      const t0 = performance.now()
      const end = (force) => {
        if (done) return
        done = true
        cancelAnimationFrame(raf)
        window.removeEventListener('touchstart', onTouch)
        window.removeEventListener('wheel', onTouch)
        if (force) window.scrollTo(0, top)
        finish()
      }
      const onTouch = () => end(false) // the person grabbed the page: let them take over
      window.addEventListener('touchstart', onTouch, { passive: true })
      window.addEventListener('wheel', onTouch, { passive: true })
      const tick = () => {
        const y = window.scrollY
        const elapsed = performance.now() - t0
        if (Math.abs(y - top) <= 1) return end(false)
        if (y !== last) { moved = true; still = 0; last = y } else if (moved || elapsed > 500) still += 1
        if (still > 20 || elapsed > 3500) return end(true) // stalled: jump straight to the target
        raf = requestAnimationFrame(tick)
      }
      window.scrollTo({ top, behavior: 'smooth' })
      raf = requestAnimationFrame(tick)
      return
    }

    const distance = Math.abs(top - window.scrollY)
    gsap.to(window, {
      scrollTo: { y: top, autoKill: true },
      duration: Math.min(1.9, 0.9 + distance / 3500),
      ease: 'power3.inOut',
      onComplete: finish,
      onAutoKill: finish
    })
  }, [])

  // Start: normalise "/" to "/home"; on reveal jump to the section in the URL
  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({ id: 'home' }, '', '/home')
    }
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    if (phase !== 'revealing') return
    const id = idFromPath(window.location.pathname)
    ScrollTrigger.refresh()
    if (id !== 'home') goTo(id, { push: false, instant: true })
  }, [phase, goTo])

  // Back / forward buttons
  useEffect(() => {
    const onPop = () => goTo(idFromPath(window.location.pathname), { push: false })
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [goTo])

  // Track the section in view while the user scrolls (also keeps the URL in sync, without "#")
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      if (navigating.current || phaseRef.current === 'loading') return
      let current = SECTIONS[0].id
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = s.id
      }
      if (current !== activeRef.current) {
        activeRef.current = current
        setActiveId(current)
        window.history.replaceState({ id: current }, '', pathFor(current))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Lock scrolling while the loader plays
  useEffect(() => {
    document.documentElement.style.overflow = phase === 'loading' ? 'hidden' : ''
  }, [phase])

  const value = useMemo(() => ({ phase, setPhase, activeId, goTo }), [phase, activeId, goTo])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
