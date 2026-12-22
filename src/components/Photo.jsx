import mark from '../assets/images/logo-mark.webp'

export default function Photo({ item, large = false }) {
  if (item.src) return <img src={item.src} alt={item.alt} style={large ? undefined : { objectPosition: item.pos }} loading="lazy" decoding="async" />
  return (
    <span className={`ph${large ? ' ph--large' : ''}`} role="img" aria-label="Photo coming soon">
      <img src={mark} alt="" aria-hidden="true" width="420" height="260" />
      <span>Photos coming soon</span>
    </span>
  )
}
