import { useEffect, useMemo, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion, useReveal } from '../lib/hooks'
import { NAV_EVENT } from '../lib/navigation'
import { ABOUT_PARTS, ABOUT_FACTS } from '../lib/content'
import './About.css'

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))

export default function About() {
  const root = useRef(null)
  const block = useRef(null)
  const words = useRef([])
  const frozen = useRef(false)
  const proxy = useRef({ p: 0 })
  const lastP = useRef(-1)
  useReveal(root)

  const list = useMemo(
    () => ABOUT_PARTS.flatMap((part, pi) => part.text.split(' ').map((w) => ({ w, accent: part.accent, pi }))),
    []
  )

  const paint = (p) => {
    if (Math.abs(p - lastP.current) < 0.004 && (p === 0 || p === 1 || lastP.current === p)) return
    lastP.current = p
    const n = words.current.length
    words.current.forEach((el, i) => el?.style.setProperty('--o', clamp(p * (n + 2) - i).toFixed(3)))
  }

  useEffect(() => {
    const reduce = prefersReducedMotion()
    let raf = 0
    // Scroll-linked: words light up as you scroll down, and switch off again, in reverse order, as you scroll up.
    const fromScroll = () => {
      raf = 0
      if (frozen.current || !block.current) return
      const vh = window.innerHeight
      const top = block.current.getBoundingClientRect().top
      const p = reduce ? 1 : clamp((vh * 0.95 - top) / (vh * 0.55))
      proxy.current.p = p
      paint(p)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(fromScroll) }

    // Arriving through the navigation bar: reset the text, then highlight it automatically.
    let tween
    const onNav = (e) => {
      const { id, phase } = e.detail
      if (id !== 'about-us') { frozen.current = false; tween?.kill(); return }
      if (phase === 'start') {
        tween?.kill()
        frozen.current = true
        proxy.current.p = 0
        paint(0)
      } else if (reduce) {
        frozen.current = false
        fromScroll()
      } else {
        tween?.kill()
        tween = gsap.to(proxy.current, {
          p: 1, duration: 2.6, ease: 'power1.inOut', delay: 0.15,
          onUpdate: () => paint(proxy.current.p),
          onComplete: () => { frozen.current = false }
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener(NAV_EVENT, onNav)
    fromScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener(NAV_EVENT, onNav)
      cancelAnimationFrame(raf)
      tween?.kill()
    }
  }, [])

  return (
    <section id="about-us" className="section section--dark about" ref={root} aria-labelledby="about-title">
      <div className="section__inner about__inner">
        <h2 id="about-title" className="about__label" data-reveal="mask">About Us</h2>
        <p className="about__text" ref={block}>
          <span className="vh">{ABOUT_PARTS.map((p) => p.text).join(' ')}</span>
          <span aria-hidden="true">
            {list.map((it, i) => (
              <span key={i}>
                <span className={`about__w${it.accent ? ' is-accent' : ''}`} ref={(el) => (words.current[i] = el)}>{it.w}</span>{' '}
              </span>
            ))}
          </span>
        </p>
        <ul className="about__facts" data-reveal="fade">
          {ABOUT_FACTS.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </section>
  )
}
