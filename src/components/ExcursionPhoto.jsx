import mark from '../assets/images/logo-mark.webp'

// Shows the real photo when `item.image` is set, otherwise a tinted "Photo coming soon" placeholder.
export default function ExcursionPhoto({ item, tone, large = false }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.alt || item.title}
        style={large ? undefined : { objectPosition: item.pos }}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    )
  }
  return (
    <span className="ex__ph" style={{ '--a': tone.a, '--b': tone.b }} role="img" aria-label={`${item.title} – photo coming soon`}>
      <img src={mark} alt="" aria-hidden="true" width="420" height="260" />
      <span>Photo coming soon</span>
    </span>
  )
}
