import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion, useEscape, useFocusTrap, useScrollLock } from '../lib/hooks'
import { Check, Close } from './Icons'
import EnquiryForm from './EnquiryForm'

export default function PackageModal({ pkg, onClose }) {
  const [step, setStep] = useState('details') // 'details' | 'form'
  const panel = useRef(null)
  const backdrop = useRef(null)

  useEscape(true, onClose)
  useScrollLock(true)
  useFocusTrap(panel, true)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      gsap.fromTo(panel.current, { clipPath: 'inset(12% 22% 12% 22% round 400px)', opacity: 0, y: 30 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', clearProps: 'clipPath' })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="pm" role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <div className="pm__backdrop" ref={backdrop} onClick={onClose} />
      <div className="pm__panel" ref={panel} style={{ '--a': pkg.tone.a, '--b': pkg.tone.b }}>
        <button className="pm__close" onClick={onClose} aria-label="Close package details"><Close /></button>
        <div className="pm__side">
          <h3 id="pm-title">{pkg.name}</h3>
          <p>{pkg.summary}</p>
        </div>
        <div className="pm__main">
          {step === 'details' ? (
            <>
              <p className="pm__desc">{pkg.description}</p>
              <ul className="pm__list">
                {pkg.includes.map((item) => (
                  <li key={item}><Check /> <span>{item}</span></li>
                ))}
              </ul>
              <div className="pm__price">{pkg.price} <small>{pkg.unit}</small></div>
              <div>
                <button className="btn btn--solid" data-autofocus onClick={() => setStep('form')}>Get Package</button>
              </div>
              <p className="pm__note">Next, tell us who you are and when you’d like to visit. We’ll continue on WhatsApp.</p>
            </>
          ) : (
            <>
              <p className="pm__desc">Request the <strong>{pkg.name}</strong> package. We’ll check availability for your preferred date and time.</p>
              <EnquiryForm variant="package" packageName={pkg.name} submitLabel="Send on WhatsApp" onBack={() => setStep('details')} idPrefix="pkg" />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
