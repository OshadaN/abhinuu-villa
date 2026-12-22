import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useApp } from '../context/AppContext'
import { SECTIONS, pathFor } from '../lib/navigation'
import { useEscape, useScrollLock } from '../lib/hooks'
import logo from '../assets/images/logo-full.webp'
import './Navbar.css'

export default function Navbar() {
  const { activeId, goTo, phase } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)

  useEscape(open, () => setOpen(false))
  useScrollLock(open)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Close the mobile menu if the viewport grows past the breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)')
    const on = () => mq.matches && setOpen(false)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (!open || !menu.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo('.nav__mlink span', { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out', delay: 0.15 })
    }, menu)
    return () => ctx.revert()
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    // wait a tick so the scroll lock is released before scrolling
    requestAnimationFrame(() => goTo(id))
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${phase === 'loading' ? ' is-hidden' : ''}`}>
      <div className="nav__bar">
        <a className="nav__logo" href={pathFor('home')} onClick={(e) => go(e, 'home')} aria-label="Abhinuu – home">
          <img src={logo} alt="Abhinuu" width="720" height="454" />
        </a>

        <nav className="nav__links" aria-label="Primary">
          {SECTIONS.map((s) => (
            <a key={s.id} href={pathFor(s.id)} onClick={(e) => go(e, s.id)} className={`nav__link${activeId === s.id ? ' is-active' : ''}`} aria-current={activeId === s.id ? 'page' : undefined}>
              <span className="nav__roll" data-text={s.label}>{s.label}</span>
            </a>
          ))}
        </nav>

        <button className={`nav__burger${open ? ' is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          <span /><span />
        </button>
      </div>

      <div id="mobile-menu" ref={menu} className={`nav__menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open ? '' : undefined}>
        <nav aria-label="Mobile">
          {SECTIONS.map((s) => (
            <a key={s.id} className={`nav__mlink${activeId === s.id ? ' is-active' : ''}`} href={pathFor(s.id)} onClick={(e) => go(e, s.id)}>
              <span>{s.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
