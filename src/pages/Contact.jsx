import { useRef } from 'react'
import { useReveal } from '../lib/hooks'
import { SITE } from '../lib/config'
import { gmailComposeUrl, whatsappUrl } from '../lib/whatsapp'
import EnquiryForm from '../components/EnquiryForm'
import { Mail, Pin, WhatsApp } from '../components/Icons'
import './Contact.css'

export default function Contact() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="contact-us" className="section contact" ref={root} aria-labelledby="contact-title">
      <div className="section__inner contact__layout">
        <div className="contact__info">
          <h2 id="contact-title" className="section__title" data-reveal="mask">Let’s plan your stay</h2>
          <p className="section__sub" data-reveal="fade" data-delay="0.15">Share your dates and ideas and we’ll reply on WhatsApp with availability and next steps.</p>
          <ul className="contact__list" data-reveal="fade" data-delay="0.25">
            <li>
              <Mail />
              <div>
                <span>Email</span>
                <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer">{SITE.email}</a>
              </div>
            </li>
            <li>
              <WhatsApp />
              <div>
                <span>WhatsApp</span>
                <a href={whatsappUrl('Hello Abhinuu, I would like to know more about the villa.')} target="_blank" rel="noopener noreferrer">Chat with us</a>
              </div>
            </li>
            <li>
              <Pin />
              <div>
                <span>Find us</span>
                <p>{SITE.address}</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="contact__card" data-reveal="arch">
          <h3>Send us a message</h3>
          <EnquiryForm variant="contact" submitLabel="Send Now" idPrefix="contact" />
        </div>
      </div>
    </section>
  )
}
