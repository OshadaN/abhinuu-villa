import { lazy, Suspense, useRef, useState } from 'react'
import { useReveal } from '../lib/hooks'
import { GALLERY } from '../lib/content'
import { Plus } from '../components/Icons'
import Photo from '../components/Photo'
import './Gallery.css'

const Lightbox = lazy(() => import('../components/Lightbox'))

export default function Gallery() {
  const root = useRef(null)
  const [openIndex, setOpenIndex] = useState(null)
  useReveal(root)

  return (
    <section id="gallery" className="section gal" ref={root} aria-labelledby="gallery-title">
      <div className="section__inner">
        <div className="section__head">
          <h2 id="gallery-title" className="section__title" data-reveal="mask">A look inside Abhinuu</h2>
          <p className="section__sub" data-reveal="fade" data-delay="0.15">Pool, gardens and sea light. Select any photo to see it full size.</p>
        </div>
        <ul className="gal__grid">
          {GALLERY.map((item, i) => (
            <li key={item.id} className="gal__cell" data-reveal="arch" data-delay={(i % 3) * 0.12}>
              <button className="gal__tile" onClick={() => setOpenIndex(i)} aria-label={`Open photo ${i + 1} of ${GALLERY.length}`} aria-haspopup="dialog">
                <span className="gal__media"><Photo item={item} /></span>
                <span className="gal__frame" aria-hidden="true" />
                <span className="gal__veil" aria-hidden="true" />
                <span className="gal__view" aria-hidden="true"><Plus /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {openIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox items={GALLERY} index={openIndex} setIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
        </Suspense>
      )}
    </section>
  )
}
