import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { hasHover } from '../lib/hooks'
import { SITE, DEVELOPER } from '../lib/config'
import './PoweredBy.css'

// "Developed by MegaDevelops" – an Apple-Intelligence-style glow on hover, and the cursor becomes a "Click Us" label.
export default function PoweredBy() {
  const pill = useRef(null)
  const xTo = useRef(null)
  const yTo = useRef(null)

  useEffect(() => {
    if (!pill.current) return
    xTo.current = gsap.quickTo(pill.current, 'x', { duration: 0.35, ease: 'power3' })
    yTo.current = gsap.quickTo(pill.current, 'y', { duration: 0.35, ease: 'power3' })
  }, [])

  const enter = (e) => {
    if (!hasHover()) return
    gsap.set(pill.current, { x: e.clientX, y: e.clientY })
    gsap.to(pill.current, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' })
  }
  const move = (e) => {
    if (!hasHover()) return
    xTo.current?.(e.clientX)
    yTo.current?.(e.clientY)
  }
  const leave = () => gsap.to(pill.current, { autoAlpha: 0, scale: 0.6, duration: 0.25 })

  return (
    <>
      <a
        className="pb"
        href={SITE.developerUrl}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={enter}
        onPointerMove={move}
        onPointerLeave={leave}
        aria-label={`Developed by ${DEVELOPER.name} (opens in a new tab)`}
      >
        <span className="pb__glow" aria-hidden="true" />
        <span className="pb__ring" aria-hidden="true" />
        <span className="pb__inner">
          <span className="pb__lead">Developed by</span> <strong>{DEVELOPER.name}</strong>
        </span>
      </a>
      <span className="pb__cursor" ref={pill} aria-hidden="true">Click Us</span>
    </>
  )
}
