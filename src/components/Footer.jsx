import { useApp } from '../context/AppContext'
import { FOOTER_LINKS, pathFor } from '../lib/navigation'
import { SITE } from '../lib/config'
import { Facebook, Instagram } from './Icons'
import PoweredBy from './PoweredBy'
import logo from '../assets/images/logo-full-cream.webp'
import { Facebook, Instagram, TikTok } from './Icons'
import './Footer.css'

export default function Footer() {
  const { goTo } = useApp()
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <img src={logo} alt="Abhinuu" width="720" height="454" loading="lazy" />
          <p>{SITE.tagline.join(' ')}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {FOOTER_LINKS.map((l) => (
            <a key={l.id} href={pathFor(l.id)} onClick={(e) => { e.preventDefault(); goTo(l.id) }}>{l.label}</a>
          ))}
        </nav>

        <div className="footer__social">
          <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Abhinuu on Facebook"><Facebook /></a>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Abhinuu on Instagram"><Instagram /></a>
          <a href={SITE.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="Abhinuu on TikTok"><TikTok /></a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Abhinuu. All rights reserved.</p>
        <PoweredBy />
      </div>
    </footer>
  )
}
