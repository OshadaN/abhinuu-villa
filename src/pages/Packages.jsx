import { lazy, Suspense, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { hasHover, useReveal } from '../lib/hooks'
import { PACKAGES } from '../lib/content'
import mark from '../assets/images/logo-mark.webp'
import './Packages.css'

const PackageModal = lazy(() => import('../components/PackageModal'))

function Card({ pkg, onOpen }) {
  const ref = useRef(null)
  const rx = useRef(null)
  const ry = useRef(null)

  const move = (e) => {
    if (!hasHover()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    rx.current ??= gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' })
    ry.current ??= gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' })
    rx.current((0.5 - py) * 9)
    ry.current((px - 0.5) * 11)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  const leave = () => {
    rx.current?.(0)
    ry.current?.(0)
  }

  return (
    <div className="pk__slot" data-reveal="arch">
      <button
        ref={ref}
        className="pk"
        style={{ '--a': pkg.tone.a, '--b': pkg.tone.b }}
        onClick={() => onOpen(pkg)}
        onPointerMove={move}
        onPointerLeave={leave}
        aria-haspopup="dialog"
        aria-label={`${pkg.name} package – view details`}
      >
        <span className="pk__arch">
          <span className="pk__sheen" aria-hidden="true" />
          <img src={mark} alt="" aria-hidden="true" className="pk__mark" loading="lazy" width="420" height="260" />
          <span className="pk__name">{pkg.name}</span>
        </span>
        <span className="pk__body">
          <span className="pk__summary">{pkg.summary}</span>
          <span className="pk__price">{pkg.price} <small>{pkg.unit}</small></span>
          <span className="pk__more">View details</span>
        </span>
      </button>
    </div>
  )
}

export default function Packages() {
  const root = useRef(null)
  const [open, setOpen] = useState(null)
  useReveal(root)

  return (
    <section id="packages" className="section section--cream pks" ref={root} aria-labelledby="packages-title">
      <img className="pks__watermark" src={mark} alt="" aria-hidden="true" loading="lazy" width="420" height="260" />
      <div className="section__inner">
        <div className="section__head">
          <h2 id="packages-title" className="section__title" data-reveal="mask">Choose how you’d like to stay</h2>
          <p className="section__sub" data-reveal="fade" data-delay="0.15">Three ways to enjoy Abhinuu. Select a package to see what is included, then send us your preferred date.</p>
        </div>
        <div className="pks__grid">
          {PACKAGES.map((p) => (
            <Card key={p.id} pkg={p} onOpen={setOpen} />
          ))}
        </div>
      </div>
      {open && (
        <Suspense fallback={null}>
          <PackageModal pkg={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  )
}
