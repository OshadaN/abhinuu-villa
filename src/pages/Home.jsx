import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/hooks'
import { useApp } from '../context/AppContext'
import { SLIDES } from '../lib/content'
import { SITE } from '../lib/config'
import { pathFor } from '../lib/navigation'
import './Home.css'

const DELAY = 6.5 // seconds each slide stays on screen
const TRANSITION = 1.6

export default function Home() {
  const { phase, goTo } = useApp()
  const root = useRef(null)
  const slideEls = useRef([])
  const innerEls = useRef([])
  const imgEls = useRef([])
  const idx = useRef(0)
  const busy = useRef(false)
  const timer = useRef(null)
  const goRef = useRef(null)
  const [active, setActive] = useState(0)
  const reduce = useRef(prefersReducedMotion())
  const introPlayed = useRef(false)

  const kenBurns = (i) => {
    if (reduce.current) return
    const s = SLIDES[i]
    gsap.fromTo(imgEls.current[i], { ...s.from, transformOrigin: s.origin }, { ...s.to, duration: DELAY + TRANSITION + 2, ease: 'none' })
  }

  const arm = useCallback(() => {
    timer.current?.kill()
    timer.current = gsap.delayedCall(DELAY, () => goRef.current((idx.current + 1) % SLIDES.length))
  }, [])

  goRef.current = (next) => {
    if (busy.current || next === idx.current) return
    busy.current = true
    timer.current?.kill()
    const cur = idx.current
    const [nEl, cEl] = [slideEls.current[next], slideEls.current[cur]]
    gsap.set(nEl, { zIndex: 2, clipPath: 'inset(100% 0 0 0)' })
    gsap.set(cEl, { zIndex: 1 })
    kenBurns(next)
    setActive(next)
    const dur = reduce.current ? 0.01 : TRANSITION
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(cEl, { clipPath: 'inset(100% 0 0 0)' })
          gsap.set(innerEls.current[cur], { clearProps: 'all' })
          idx.current = next
          busy.current = false
          arm()
        }
      })
      .to(nEl, { clipPath: 'inset(0% 0 0 0)', duration: dur, ease: 'power4.inOut' }, 0)
      .fromTo(innerEls.current[next], { yPercent: 14 }, { yPercent: 0, duration: dur, ease: 'power4.inOut' }, 0)
      .to(innerEls.current[cur], { yPercent: -12, duration: dur, ease: 'power4.inOut' }, 0)
  }

  // Initial slide state
  useLayoutEffect(() => {
    slideEls.current.forEach((el, i) => gsap.set(el, { clipPath: i === 0 ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)', zIndex: i === 0 ? 1 : 0 }))
    gsap.set(root.current.querySelectorAll('.hero__ch'), { yPercent: 120 })
    gsap.set(root.current.querySelectorAll('.hero__fade'), { autoAlpha: 0, y: 24 })
    const s0 = SLIDES[0]
    gsap.set(imgEls.current[0], { ...s0.from, transformOrigin: s0.origin })
    return () => { timer.current?.kill(); gsap.killTweensOf(imgEls.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Intro: tagline letters rise in once the loader lifts
  useEffect(() => {
    if (phase === 'loading' || introPlayed.current) return
    introPlayed.current = true
    const el = root.current
    kenBurns(0) // start the first photo's pan now, not while the loader is still showing
    arm() // first change happens DELAY seconds after the page is revealed
    const tl = gsap.timeline({ delay: 0.35 })
    if (reduce.current) {
      tl.set(el.querySelectorAll('.hero__ch'), { yPercent: 0 }).set(el.querySelectorAll('.hero__fade'), { autoAlpha: 1, y: 0 })
    } else {
      tl.to(el.querySelectorAll('.hero__ch'), { yPercent: 0, rotate: 0, duration: 1.25, stagger: { each: 0.035, from: 'start' }, ease: 'expo.out' })
        .to(el.querySelectorAll('.hero__fade'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.7')
    }
  }, [phase, arm])

  // Settle animation when the "back to top" button lands here
  useEffect(() => {
    const onTop = () => {
      if (reduce.current) return
      gsap.fromTo('.hero__content', { y: 22 }, { y: 0, duration: 1.4, ease: 'elastic.out(1, 0.45)' })
    }
    window.addEventListener('abhinuu:top', onTop)
    return () => window.removeEventListener('abhinuu:top', onTop)
  }, [])

  // Pause the slideshow while the tab is hidden
  useEffect(() => {
    const on = () => (document.hidden ? timer.current?.pause() : timer.current?.resume())
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const link = (id) => ({ href: pathFor(id), onClick: (e) => { e.preventDefault(); goTo(id) } })

  return (
    <section id="home" className="hero" ref={root} aria-label="Home">
      <div className="hero__slides" aria-roledescription="carousel" aria-label="Villa photos">
        {SLIDES.map((s, i) => (
          <div className="hero__slide" key={i} ref={(el) => (slideEls.current[i] = el)} aria-hidden={active !== i}>
            <div className="hero__inner" ref={(el) => (innerEls.current[i] = el)}>
              <img ref={(el) => (imgEls.current[i] = el)} src={s.src} alt={s.alt} style={{ objectPosition: s.pos }} decoding="async" fetchpriority={i === 0 ? 'high' : 'auto'} draggable="false" />
            </div>
          </div>
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title" aria-label={SITE.tagline.join(' ')}>
          {SITE.tagline.map((word) => (
            <span className="hero__word" key={word} aria-hidden="true">
              {word.split('').map((c, i) => (
                <span className="hero__ch" key={i}>{c}</span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero__lead hero__fade">A private villa by the sea, made for slow mornings and long, golden evenings.</p>
        <div className="hero__cta hero__fade">
          <a className="btn btn--light" {...link('packages')}>View packages</a>
          <a className="btn btn--ghost" {...link('contact-us')}>Contact us</a>
        </div>
      </div>

      <div className="hero__dots hero__fade" role="group" aria-label="Choose photo">
        {SLIDES.map((_, i) => (
          <button key={i} className={`hero__dot${active === i ? ' is-active' : ''}`} onClick={() => goRef.current(i)} aria-label={`Show photo ${i + 1} of ${SLIDES.length}`} aria-current={active === i}>
            <i key={active === i ? `on-${active}` : 'off'} style={{ '--dur': `${DELAY + TRANSITION}s` }} />
          </button>
        ))}
      </div>
    </section>
  )
}
