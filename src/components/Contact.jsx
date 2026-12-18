import { useEffect, useRef, useState } from 'react'
import { socials, CONTACT_EMAIL } from '../data.js'
import Icon from './Icon.jsx'

// "https://github.com/jesrielpandan26-svg" → "@jesrielpandan26-svg"
const handleFrom = (url) => {
  const last = new URL(url).pathname.split('/').filter(Boolean).pop()
  return last ? `@${last}` : null
}

const MAIL_SUBJECT = 'Hello from your portfolio'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      // older browsers: select-and-copy fallback
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-layout">
        <div className="contact-info">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title contact-title">
            Let's <span className="text-accent">work together</span>
          </h2>
          <p className="contact-lede">
            Have a project, a question, or just want to say hi? Send me an email, or find me on
            the links below.
          </p>

          <ul className="contact-links">
            {socials.map((s) => {
              const handle = s.handle || handleFrom(s.url)
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <span className={`contact-link-icon ${s.className}`} aria-hidden="true">
                      <Icon name={s.icon} />
                    </span>
                    <span className="contact-link-text">
                      <strong>{s.name}</strong>
                      {handle && <small>{handle}</small>}
                    </span>
                    <span className="contact-link-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="contact-card email-card">
          <span className="email-card-icon" aria-hidden="true">
            <Icon name="envelope" />
          </span>

          <div className="email-card-head">
            <p className="email-card-label">Email me</p>
            <p className="email-card-text">
              The best way to reach me — for internships, projects or a quick hello.
            </p>
          </div>

          <div className="email-card-address">
            <a href={`mailto:${CONTACT_EMAIL}`} className="email-card-value">
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              className={`email-copy ${copied ? 'is-copied' : ''}`}
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
            >
              <Icon name={copied ? 'check' : 'copy'} />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="email-card-actions">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`}
              className="contact-submit"
            >
              <Icon name="paper-plane" /> Send an email
            </a>
            <a
              href={`${import.meta.env.BASE_URL}JES.pdf`}
              download="Jesriel CV Resume.pdf"
              className="btn btn-ghost email-card-cv"
            >
              <Icon name="download" /> Download CV
            </a>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </p>
        </div>
      </div>
    </section>
  )
}
