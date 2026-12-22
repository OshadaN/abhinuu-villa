import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from './gsap'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

// Escape key – listens on `document` in the capture phase so nothing can swallow it.
export function useEscape(active, handler) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => {
    if (!active) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Esc' || e.code === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        ref.current(e)
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  }, [active])
}

let lockCount = 0
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined
    lockCount += 1
    document.documentElement.style.overflow = 'hidden'
    return () => {
      lockCount -= 1
      if (lockCount <= 0) {
        lockCount = 0
        document.documentElement.style.overflow = ''
      }
    }
  }, [active])
}

// Moves focus into a dialog, traps Tab inside it, and restores focus on close.
export function useFocusTrap(ref, active) {
  useEffect(() => {
    if (!active || !ref.current) return undefined
    const node = ref.current
    const previous = document.activeElement
    const sel = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'
    const first = node.querySelector('[data-autofocus]') || node.querySelector(sel)
    first?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key !== 'Tab') return
      const items = [...node.querySelectorAll(sel)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const a = items[0]
      const z = items[items.length - 1]
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault()
        z.focus()
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault()
        a.focus()
      }
    }
    node.addEventListener('keydown', onKey)
    return () => {
      node.removeEventListener('keydown', onKey)
      previous?.focus?.({ preventScroll: true })
    }
  }, [ref, active])
}

// Scroll-reveal for any descendant with data-reveal="mask" | "arch" | "fade".
export function useReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-reveal]').forEach((el) => {
        const type = el.dataset.reveal
        const delay = Number(el.dataset.delay || 0)
        const from =
          type === 'mask'
            ? { clipPath: 'inset(0 0 100% 0)', y: 36 }
            : type === 'arch'
              ? { clipPath: 'inset(100% 0 0 0)' }
              : { autoAlpha: 0, y: 24 }
        const to =
          type === 'mask'
            ? { clipPath: 'inset(0 0 0% 0)', y: 0 }
            : type === 'arch'
              ? { clipPath: 'inset(0% 0 0 0)' }
              : { autoAlpha: 1, y: 0 }
        gsap.fromTo(el, from, {
          ...to,
          duration: type === 'arch' ? 1.3 : 1,
          delay,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity,visibility',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        })
      })
    }, root)
    return () => ctx.revert()
  }, [rootRef])
}

export function useInView(ref, options = { threshold: 0.2 }) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
  }, [ref, options])
  return inView
}

export { ScrollTrigger }
