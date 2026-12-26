import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion, useEscape, useFocusTrap, useScrollLock } from '../lib/hooks'
import Photo from './Photo'
import { ChevronLeft, ChevronRight, Close } from './Icons'
import './Lightbox.css'

export default function Lightbox({ items, index, setIndex, onClose }) {
  const root = useRef(null)
  const stage = useRef(null)
  const item = items[index]
  const count = items.length

  useEscape(true, onClose) // Esc closes the pop-up
  useScrollLock(true)
  useFocusTrap(root, true)

  const prev = () => setIndex((index - 1 + count) % count)
  const next = () => setIndex((index + 1) % count)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + count) % count)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % count)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [count, setIndex])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35 })
    })
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !stage.current) return
    gsap.fromTo(stage.current, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'expo.out' })
  }, [index])

  return (
    <div className="lb" ref={root} role="dialog" aria-modal="true" aria-label={`Photo ${index + 1} of ${count}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lb__close" onClick={onClose} aria-label="Close photo (Esc)" data-autofocus><Close /></button>
      <button className="lb__nav lb__nav--prev" onClick={prev} aria-label="Previous photo"><ChevronLeft /></button>
      <figure className="lb__stage" ref={stage}>
        <div className={`lb__photo${item.src ? '' : ' is-ph'}`}><Photo item={item} large /></div>
        <figcaption>{index + 1} / {count}</figcaption>
      </figure>
      <button className="lb__nav lb__nav--next" onClick={next} aria-label="Next photo"><ChevronRight /></button>
    </div>
  )
}
