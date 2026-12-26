import { SITE } from './config'

// ---------- Sanitising & validation ----------
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

export function clean(value, max = 200) {
  return String(value ?? '')
    .replace(CONTROL, '')
    .replace(/[<>]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max)
}

const NAME_RE = /^[\p{L}][\p{L}\p{M}' .-]{0,39}$/u
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/

export function validate(values, { needsSchedule }) {
  const errors = {}
  if (!NAME_RE.test(values.firstName)) errors.firstName = 'Enter your first name'
  if (!NAME_RE.test(values.lastName)) errors.lastName = 'Enter your last name'
  const digits = values.phone.replace(/\D/g, '')
  if (!PHONE_RE.test(values.phone) || digits.length < 7 || digits.length > 15)
    errors.phone = 'Enter a valid contact number'
  if (!EMAIL_RE.test(values.email) || values.email.length > 120) errors.email = 'Enter a valid email address'
  if (needsSchedule) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const d = values.date ? new Date(`${values.date}T00:00:00`) : null
    if (!d || Number.isNaN(d.getTime())) errors.date = 'Choose a date'
    else if (d < today) errors.date = 'Choose a date from today onwards'
    if (!values.time) errors.time = 'Choose a time'
  } else if (values.message.length < 3) {
    errors.message = 'Tell us a little about your plans'
  }
  return errors
}

// ---------- Message builders ----------
const prettyDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`)
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

const prettyTime = (t) => {
  const [h, m] = t.split(':').map(Number)
  if (Number.isNaN(h)) return t
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`
}

// Package messages start with 🏷️ PACKAGE BOOKING; contact-form messages start with 💬 GENERAL ENQUIRY,
// so the client can tell them apart at a glance.
export function packageMessage(pkg, v) {
  return [
    `🏷️ *PACKAGE BOOKING REQUEST*`,
    `_Sent from the website – "Get Package" button_`,
    ``,
    `Hello Abhinuu, I would like to select the *${pkg} package*. Could you please confirm availability for the date and time below?`,
    ``,
    `*Package:* ${pkg}`,
    `*First name:* ${v.firstName}`,
    `*Last name:* ${v.lastName}`,
    `*Contact number:* ${v.phone}`,
    `*Email:* ${v.email}`,
    `*Requested date:* ${prettyDate(v.date)}`,
    `*Requested time:* ${prettyTime(v.time)}`
  ].join('\n')
}

export function contactMessage(v) {
  return [
    `💬 *GENERAL ENQUIRY*`,
    `_Sent from the website – "Contact Us" form_`,
    ``,
    `*First name:* ${v.firstName}`,
    `*Last name:* ${v.lastName}`,
    `*Contact number:* ${v.phone}`,
    `*Email:* ${v.email}`,
    ``,
    `*Message:*`,
    v.message
  ].join('\n')
}

export const whatsappUrl = (text = '') => {
  const number = SITE.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

const EMAIL_SUBJECT = 'Enquiry about Abhinuu Villa'
const EMAIL_BODY = 'Hello Abhinuu team,\n\nI would like to know more about staying at the villa.\n\nName:\nContact number:\nPreferred date:\n\nThank you.'

// Desktop: opens Gmail in the browser with subject and body filled in
export const gmailComposeUrl = (subject = EMAIL_SUBJECT, body = EMAIL_BODY) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

// Phones / tablets: a standard "mailto:" link. Mail apps fill in the subject and body from it.
export const mailtoUrl = (subject = EMAIL_SUBJECT, body = EMAIL_BODY) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

// Desktop -> Gmail web in a new tab; touch devices -> let the "mailto:" link open the phone's mail app
export const openEmail = (e) => {
  const touch = window.matchMedia('(pointer: coarse)').matches
  if (touch) return
  e.preventDefault()
  window.open(gmailComposeUrl(), '_blank', 'noopener,noreferrer')
}

const GOOGLE_MAPS_LINK = /^https:\/\/((www\.|maps\.)?google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/i

export const mapsDirectionsUrl = () => {
  const { mapsPlaceId, mapsPlaceName, mapsLink, mapsDestination } = SITE
  if (mapsPlaceId) {
    const q = new URLSearchParams({
      api: '1',
      destination: mapsPlaceName || mapsDestination,
      destination_place_id: mapsPlaceId,
      travelmode: 'driving'
    })
    return `https://www.google.com/maps/dir/?${q.toString()}`
  }
  if (mapsLink && GOOGLE_MAPS_LINK.test(mapsLink)) return mapsLink
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsDestination)}&travelmode=driving`
}
