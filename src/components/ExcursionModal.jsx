import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion, useEscape, useFocusTrap, useScrollLock } from '../lib/hooks'
import { Close } from './Icons'
import ExcursionPhoto from './ExcursionPhoto'
import './ExcursionModal.css'

export default function ExcursionModal({ data, onClose }) {
  const { item, cat, x, y } = data
  const panel = useRef(null)
  const backdrop = useRef(null)

  useEscape(true, onClose) // Esc closes the pop-up
  useScrollLock(true)
  useFocusTrap(panel, true)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const reach = Math.hypot(window.innerWidth, window.innerHeight) * 1.05 // radius that covers the whole screen
    const ctx = gsap.context(() => {
      // the pop-up opens as a circle that grows out of the box you clicked
      gsap.fromTo(backdrop.current, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${reach}px at ${x}px ${y}px)`, duration: 0.95, ease: 'power3.inOut', clearProps: 'clipPath' })
      gsap.fromTo(panel.current, { autoAlpha: 0, y: 40, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, delay: 0.3, ease: 'expo.out', clearProps: 'transform' })
      gsap.from('.xm__in', { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.09, delay: 0.5, ease: 'power3.out' })
    })
    return () => ctx.revert()
  }, [x, y])

  return (
    <div className="xm" role="dialog" aria-modal="true" aria-labelledby="xm-title">
      <div className="xm__backdrop" ref={backdrop} onClick={onClose} />
      <div className="xm__panel" ref={panel}>
        <button className="xm__close" onClick={onClose} aria-label="Close (Esc)" data-autofocus><Close /></button>
        <div className="xm__media"><ExcursionPhoto item={item} tone={cat.tone} large /></div>
        <div className="xm__body">
          <p className="xm__kicker xm__in">{cat.title}</p>
          <h3 id="xm-title" className="xm__title xm__in">{item.title}</h3>
          <p className="xm__desc xm__in">{item.description}</p>
          <p className="xm__travel xm__in">{item.travel}</p>
        </div>
      </div>
    </div>
  )
}
