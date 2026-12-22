// Section ids double as URL paths: /home, /packages, /gallery, /reviews, /about-us, /contact-us
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'packages', label: 'Packages' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'excursions', label: 'Excursions' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
  
]

export const FOOTER_LINKS = SECTIONS.filter((s) => s.id !== 'reviews')

export const pathFor = (id) => `/${id}`

// Accepts "/gallery", "/contact-us", "/contact us", "/Contact%20Us" ...
export function idFromPath(pathname) {
  let raw = ''
  try {
    raw = decodeURIComponent(pathname)
  } catch {
    raw = pathname
  }
  const clean = raw.replace(/^\/+|\/+$/g, '').trim().toLowerCase().replace(/[\s_]+/g, '-')
  return SECTIONS.find((s) => s.id === clean)?.id ?? 'home'
}

// Tiny pub/sub so sections (e.g. About Us) know when a nav-click scroll starts/ends
export const NAV_EVENT = 'abhinuu:nav'
export const emitNav = (id, phase) =>
  window.dispatchEvent(new CustomEvent(NAV_EVENT, { detail: { id, phase } }))
