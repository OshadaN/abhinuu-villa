import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { hasHover, prefersReducedMotion, useReveal } from '../lib/hooks'
import { EXCURSIONS, EXCURSIONS_INTRO } from '../lib/excursions'
import ExcursionPhoto from '../components/ExcursionPhoto'
import { ChevronRight } from '../components/Icons'
import './Excursions.css'

const ExcursionModal = lazy(() => import('../components/ExcursionModal'))

export default function Excursions() {
  const root = useRef(null)
  const cursor = useRef(null)
  const xTo = useRef(null)
  const yTo = useRef(null)
  const [open, setOpen] = useState(null)
  useReveal(root)

  // Scroll animation: a line draws, the category title rises, then the boxes float up one after another
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ex__row').forEach((row) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: 'top 82%', once: true } })
          .from(row.querySelector('.ex__line'), { scaleX: 0, duration: 1.1, ease: 'power3.inOut' })
          .from(row.querySelectorAll('.ex__num, .ex__cat, .ex__blurb'), { yPercent: 70, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '-=0.75')
          .from(row.querySelectorAll('.ex__cards > li'), { y: 70, autoAlpha: 0, duration: 1, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }, '-=0.8')
          .from(row.querySelectorAll('.ex__media > *'), { scale: 1.3, duration: 1.6, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' }, '<')
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // The cursor turns into a circle that says "Explore" while it is over a box
  useEffect(() => {
    xTo.current = gsap.quickTo(cursor.current, 'x', { duration: 0.4, ease: 'power3' })
    yTo.current = gsap.quickTo(cursor.current, 'y', { duration: 0.4, ease: 'power3' })
  }, [])
  const enter = (e) => {
    if (!hasHover()) return
    gsap.set(cursor.current, { x: e.clientX, y: e.clientY })
    gsap.to(cursor.current, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' })
  }
  const move = (e) => {
    if (!hasHover()) return
    xTo.current?.(e.clientX)
    yTo.current?.(e.clientY)
  }
  const leave = () => gsap.to(cursor.current, { autoAlpha: 0, scale: 0.4, duration: 0.25 })

  const openItem = (e, item, cat) => {
    leave()
    let { clientX: x, clientY: y } = e
    if (!e.detail) {
      // opened with the keyboard: grow from the middle of the box
      const r = e.currentTarget.getBoundingClientRect()
      x = r.left + r.width / 2
      y = r.top + r.height / 2
    }
    setOpen({ item, cat, x, y })
  }

  return (
    <section id="excursions" className="section ex" ref={root} aria-labelledby="excursions-title">
      <div className="section__inner">
        <div className="section__head">
          <h2 id="excursions-title" className="section__title" data-reveal="mask">{EXCURSIONS_INTRO.title}</h2>
          <p className="section__sub" data-reveal="fade" data-delay="0.15">{EXCURSIONS_INTRO.text}</p>
        </div>

        <div className="ex__rows">
          {EXCURSIONS.map((cat, ci) => (
            <div className="ex__row" key={cat.id}>
              <div className="ex__head">
                <span className="ex__line" aria-hidden="true" />
                <span className="ex__num" aria-hidden="true">{String(ci + 1).padStart(2, '0')}</span>
                <h3 className="ex__cat">{cat.title}</h3>
                <p className="ex__blurb">{cat.blurb}</p>
              </div>
              <ul className="ex__cards">
                {cat.items.map((item, i) => (
                  <li key={item.id}>
                    <button
                      className="ex__card"
                      onClick={(e) => openItem(e, item, cat)}
                      onPointerEnter={enter}
                      onPointerMove={move}
                      onPointerLeave={leave}
                      aria-haspopup="dialog"
                      aria-label={`${item.title} – explore`}
                    >
                      <span className="ex__media"><ExcursionPhoto item={item} tone={cat.tone} /></span>
                      <span className="ex__shade" aria-hidden="true" />
                      <span className="ex__ring" aria-hidden="true" />
                      <span className="ex__index" aria-hidden="true">{String(ci + 1).padStart(2, '0')}.{i + 1}</span>
                      <span className="ex__title">{item.title}</span>
                      <span className="ex__hint" aria-hidden="true">Explore <ChevronRight /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <span className="ex__cursor" ref={cursor} aria-hidden="true">Explore</span>

      {open && (
        <Suspense fallback={null}>
          <ExcursionModal data={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  )
}
