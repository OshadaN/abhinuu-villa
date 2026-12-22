import { useRef, useState } from 'react'
import { clean, validate, packageMessage, contactMessage, whatsappUrl } from '../lib/whatsapp'
import { WhatsApp, Check } from './Icons'
import './EnquiryForm.css'

const EMPTY = { firstName: '', lastName: '', phone: '', email: '', date: '', time: '', message: '' }
const LIMITS = { firstName: 40, lastName: 40, phone: 20, email: 120, date: 10, time: 5, message: 800 }
const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// variant="package"  -> asks for date & time, sends a "PACKAGE BOOKING REQUEST" WhatsApp message
// variant="contact"  -> asks for a message,   sends a "GENERAL ENQUIRY" WhatsApp message
export default function EnquiryForm({ variant, packageName, submitLabel, onBack, tone = 'light', idPrefix = 'f' }) {
  const isPackage = variant === 'package'
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const lastSend = useRef(0)

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value.slice(0, LIMITS[name]) }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (Date.now() - lastSend.current < 3000) return
    const v = {
      firstName: clean(values.firstName, 40),
      lastName: clean(values.lastName, 40),
      phone: clean(values.phone, 20),
      email: clean(values.email, 120),
      date: clean(values.date, 10),
      time: clean(values.time, 5),
      message: clean(values.message, 800)
    }
    const found = validate(v, { needsSchedule: isPackage })
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`${idPrefix}-${Object.keys(found)[0]}`)?.focus()
      return
    }
    lastSend.current = Date.now()
    const url = whatsappUrl(isPackage ? packageMessage(packageName, v) : contactMessage(v))
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(url)
    setValues(EMPTY)
  }

  const field = (name, label, props = {}) => (
    <div className={`ef__field${errors[name] ? ' has-error' : ''}`}>
      <input id={`${idPrefix}-${name}`} name={name} value={values[name]} onChange={set(name)} placeholder=" " aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${idPrefix}-${name}-err` : undefined} required maxLength={LIMITS[name]} {...props} />
      <label htmlFor={`${idPrefix}-${name}`}>{label}</label>
      <span className="ef__bar" />
      {errors[name] && <small id={`${idPrefix}-${name}-err`} role="alert">{errors[name]}</small>}
    </div>
  )

  if (sent) {
    return (
      <div className={`ef ef--${tone} ef__done`} role="status">
        <span className="ef__tick"><Check /></span>
        <h3>WhatsApp is opening</h3>
        <p>Your {isPackage ? 'booking request' : 'message'} is ready to send. Press send in WhatsApp to deliver it to the villa team.</p>
        <a className="btn btn--outline" href={sent} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
      </div>
    )
  }

  return (
    <form className={`ef ef--${tone}`} onSubmit={submit} noValidate autoComplete="on">
      <div className="ef__row">
        {field('firstName', 'First name', { autoComplete: 'given-name' })}
        {field('lastName', 'Last name', { autoComplete: 'family-name' })}
      </div>
      <div className="ef__row">
        {field('phone', 'Contact number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
        {field('email', 'Email', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
      </div>
      {isPackage ? (
        <div className="ef__row">
          {field('date', 'Requested date', { type: 'date', min: todayISO(), placeholder: undefined, className: 'is-filled' })}
          {field('time', 'Requested time', { type: 'time', placeholder: undefined, className: 'is-filled' })}
        </div>
      ) : (
        <div className={`ef__field${errors.message ? ' has-error' : ''}`}>
          <textarea id={`${idPrefix}-message`} name="message" rows={4} value={values.message} onChange={set('message')} placeholder=" " required maxLength={LIMITS.message} aria-invalid={!!errors.message} />
          <label htmlFor={`${idPrefix}-message`}>Message</label>
          <span className="ef__bar" />
          {errors.message && <small role="alert">{errors.message}</small>}
        </div>
      )}
      <div className="ef__actions">
        {onBack && <button type="button" className="ef__back" onClick={onBack}>Back to details</button>}
        <button type="submit" className="btn btn--solid ef__submit"><WhatsApp /> {submitLabel}</button>
      </div>
    </form>
  )
}
