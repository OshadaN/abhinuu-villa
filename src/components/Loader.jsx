import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/hooks'
import { useApp } from '../context/AppContext'
import { SITE } from '../lib/config'
import mark from '../assets/images/logo-mark.webp'
import waves from '../assets/images/logo-waves.webp'
import './Loader.css'

export default function Loader() {
  const { setPhase } = useApp()
  const root = useRef(null)
  const [gone, setGone] = useState(false)

  useLayoutEffect(() => {
    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const fontsReady = document.fonts?.ready ?? Promise.resolve()
      const pageReady = new Promise((res) =>
        document.readyState === 'complete' ? res() : window.addEventListener('load', res, { once: true })
      )

      const exit = () => {
        const out = gsap.timeline({ onComplete: () => setGone(true) })
        out
          .to('.loader__center', { y: -24, autoAlpha: 0, duration: 0.55, ease: 'power2.in' })
          .add(() => setPhase('revealing'), '-=0.1')
          .to('.loader__panel', { clipPath: 'inset(0 0 100% 0)', duration: 1.15, ease: 'power4.inOut' }, '<0.1')
          .add(() => setPhase('ready'))
      }

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      if (reduce) {
        tl.fromTo('.loader__center', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }).to({}, { duration: 0.4 })
      } else {
        tl.set('.loader__center', { autoAlpha: 1 })
          .fromTo('.loader__mark', { clipPath: 'inset(100% 0 0 0)', y: 30 }, { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.2, ease: 'power3.inOut' })
          .fromTo('.loader__letter', { yPercent: 80, rotationX: -85, autoAlpha: 0, filter: 'blur(8px)' },
            { yPercent: 0, rotationX: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95, stagger: 0.11, ease: 'expo.out' }, 0.55)
          .fromTo('.loader__wave', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'power2.inOut' }, 1.5)
          .fromTo('.loader__line--l', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 2.1)
          .fromTo('.loader__line--r', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 2.1)
          .fromTo('.loader__word', { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.16, ease: 'expo.out' }, 2.25)
          .to({}, { duration: 0.6 })
      }

      gsap.set('.loader__center', { autoAlpha: 0 })
      tl.play()
      Promise.all([new Promise((r) => tl.eventCallback('onComplete', r)), fontsReady, pageReady]).then(exit)
    }, root)
    return () => ctx.revert()
  }, [setPhase])

  if (gone) return null
  return (
    <div className="loader" ref={root} role="status" aria-label="Loading Abhinuu">
      <div className="loader__panel">
        <div className="loader__center">
          <img className="loader__mark" src={mark} alt="" width="420" height="260" />
          <div className="loader__name" aria-hidden="true">
            {SITE.name.split('').map((l, i) => (
              <span className="loader__letter" key={i}>{l}</span>
            ))}
          </div>
          <img className="loader__wave" src={waves} alt="" width="600" height="104" />
          <div className="loader__tag">
            <span className="loader__line loader__line--l" />
            <p>
              {SITE.tagline.map((w) => (
                <span className="loader__wordmask" key={w}><span className="loader__word">{w}</span></span>
              ))}
            </p>
            <span className="loader__line loader__line--r" />
          </div>
        </div>
      </div>
    </div>
  )
}
