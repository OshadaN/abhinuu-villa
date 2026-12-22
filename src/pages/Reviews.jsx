import { useRef, useState } from 'react'
import { useReveal } from '../lib/hooks'
import { REVIEWS } from '../lib/content'
import { Star } from '../components/Icons'
import './Reviews.css'

function Card({ r, hidden = false, onPause }) {
  return (
    <article className="rv__card" tabIndex={hidden ? -1 : 0} aria-hidden={hidden} onPointerEnter={() => onPause(true)} onPointerLeave={() => onPause(false)} onFocus={() => onPause(true)} onBlur={() => onPause(false)}>
      <header>
        <h3>{r.name}</h3>
        <div className="rv__stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => <Star key={i} className={i < r.stars ? 'on' : ''} />)}
        </div>
      </header>
      <p>{r.text}</p>
    </article>
  )
}

export default function Reviews() {
  const root = useRef(null)
  const [paused, setPaused] = useState(false)
  useReveal(root)

  return (
    <section id="reviews" className="section rv" ref={root} aria-labelledby="reviews-title">
      <div className="rv__glow" aria-hidden="true" />
      <div className="rv__layout">
        <div className="rv__intro">
          <h2 id="reviews-title" className="section__title" data-reveal="mask">Stays our guests still talk about</h2>
          <p className="section__sub" data-reveal="fade" data-delay="0.15">Honest words from couples and families who celebrated, rested and made memories at Abhinuu.</p>
        </div>
        <div className="rv__viewport" data-reveal="fade" data-delay="0.2">
          <div className={`rv__track${paused ? ' is-paused' : ''}`}>
            {[false, true].map((hidden) => (
              <div className="rv__set" key={String(hidden)} aria-hidden={hidden}>
                {REVIEWS.map((r) => <Card key={r.name} r={r} hidden={hidden} onPause={setPaused} />)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
