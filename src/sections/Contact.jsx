import { useRef, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { useLang } from '../hooks'
import { Reveal, Section } from '../components/ui'
import { email, secondaryEmail } from '../data/profile'
const key = import.meta.env.VITE_WEB3FORMS_KEY
export default function Contact() {
  const { t } = useLang(),
    ref = useRef(null),
    [errors, setErrors] = useState({}),
    [status, setStatus] = useState('')
  async function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(ref.current)),
      er = {}
    if (!d.name.trim()) er.name = 'eName'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = 'eEmail'
    if (d.message.trim().length < 10) er.message = 'eMsg'
    setErrors(er)
    const bad = Object.keys(er)[0]
    if (bad) return ref.current.elements[bad].focus()
    if (!key) {
      location.href = `mailto:${email}?subject=${encodeURIComponent('Portfolio: ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.email)}`
      return setStatus('mail')
    }
    setStatus('sending')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, ...d })
      })
      if (!(await r.json()).success) throw 0
      ref.current.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <Section id="contact" title={t('contact')}>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-5 lg:items-center">
        <div className="grid gap-4">
          <Reveal delay={0.08} className="glass p-6 md:p-10">
            <h3 className="font-bold text-lg mb-5">{t('directContact')}</h3>
            <div className="grid gap-5">
              <a href={`mailto:${email}`} className="contact-item">
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="contact-label">{t('email')}</span>
                  <strong className="block break-all">{email}</strong>
                </span>
              </a>
              <a href={`mailto:${secondaryEmail}`} className="contact-item">
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="contact-label">{t('additionalEmail')}</span>
                  <strong className="block break-all">{secondaryEmail}</strong>
                </span>
              </a>
              <a
                href="https://wa.me/963935694650"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-4A8.2 8.2 0 1 1 20.2 11.6Z" />
                    <path d="M8.2 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.6-.7c.2-.2.4-.3.7-.1l1.5.7c.3.1.4.3.4.5 0 .3-.1.8-.5 1.1-.4.4-1 .6-1.6.5-1-.2-2.1-.7-3.3-1.8-1.2-1.1-2-2.4-2.2-3.4-.2-.9.1-1.7.5-2.2Z" />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">{t('contactWhatsapp')}</span>
                  <strong className="block" dir="ltr">
                    +963 935 694 650
                  </strong>
                </span>
              </a>
              <a href="tel:+963980864152" className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="contact-label">{t('contactPhone')}</span>
                  <strong className="block" dir="ltr">
                    +963 980 864 152
                  </strong>
                </span>
              </a>
              <a
                href="https://github.com/OdaiSamara"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.8-.26.8-.58v-2.16c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.82.57A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">{t('social')}</span>
                  <strong className="block">GitHub</strong>
                </span>
              </a>
              <a
                href="https://www.facebook.com/share/1AR6X9VRgC/"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.2v3.1H10v8h3.5Z" />
                  </svg>
                </span>
                <span>
                  <span className="contact-label">{t('social')}</span>
                  <strong className="block">Facebook</strong>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal
          as="form"
          ref={ref}
          onSubmit={submit}
          noValidate
          delay={0.16}
          className="glass p-6 md:p-8 grid gap-4"
        >
          {[
            ['name', 'yourName', 'text'],
            ['email', 'email', 'email'],
            ['message', 'message']
          ].map(([n, label, type]) => {
            const Tag = type ? 'input' : 'textarea'
            return (
              <label key={n} className="grid gap-1">
                {t(label)}
                <Tag
                  name={n}
                  type={type}
                  rows={type ? undefined : 5}
                  className="field"
                  aria-invalid={!!errors[n]}
                  aria-describedby={errors[n] ? n + '-e' : undefined}
                />
                {errors[n] && (
                  <span id={n + '-e'} className="text-sm text-cyan" role="alert">
                    {t(errors[n])}
                  </span>
                )}
              </label>
            )
          })}
          <button className="btn btn-main justify-center" disabled={status === 'sending'}>
            {t(status === 'sending' ? 'sending' : 'send')}
          </button>
          <p aria-live="polite">{status && status !== 'sending' && t(status)}</p>
        </Reveal>
      </div>
    </Section>
  )
}
