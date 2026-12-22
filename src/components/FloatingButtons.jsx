import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/hooks'
import { useApp } from '../context/AppContext'
import { mapsDirectionsUrl } from '../lib/whatsapp'
import { ArrowUp, MapsPin } from './Icons'
import './FloatingButtons.css'

export default function FloatingButtons() {
  const { phase, goTo } = useApp()
  const [visible, setVisible] = useState(false)
  const up = useRef(null)

  useEffect(() => {
    const on = () => setVisible(window.scrollY > window.innerHeight * 0.55)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const toTop = () => {
    const btn = up.current
    if (!prefersReducedMotion()) {
      gsap.timeline()
        .to(btn, { y: 6, scaleY: 0.88, duration: 0.12, ease: 'power2.out' })
        .to(btn, { y: -14, scaleY: 1.08, duration: 0.25, ease: 'power2.out' })
        .to(btn, { y: 0, scaleY: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' })
    }
    goTo('home')
    const done = () => window.dispatchEvent(new CustomEvent('abhinuu:top'))
    const onEnd = (e) => {
      if (e.detail.id === 'home' && e.detail.phase === 'end') {
        window.removeEventListener('abhinuu:nav', onEnd)
        done()
      }
    }
    window.addEventListener('abhinuu:nav', onEnd)
  }

  return (
    <div className={`fab${visible && phase !== 'loading' ? ' is-visible' : ''}`} aria-hidden={!visible}>
      <a className="fab__btn fab__btn--map" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" aria-label="Get directions to the villa on Google Maps" title="Directions on Google Maps" tabIndex={visible ? 0 : -1}>
        <MapsPin />
      </a>
      <button ref={up} className="fab__btn fab__btn--up" onClick={toTop} aria-label="Back to top" title="Back to top" tabIndex={visible ? 0 : -1}>
        <ArrowUp />
      </button>
    </div>
  )
}
