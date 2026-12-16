import { useState } from 'react'
import { socials, FORM_ENDPOINT } from '../data.js'

// "https://github.com/jesrielpandan26-svg" → "@jesrielpandan26-svg"
const handleFrom = (url) => {
  const last = new URL(url).pathname.split('/').filter(Boolean).pop()
  return last ? `@${last}` : null
}

const STATUS_TEXT = {
  sending: 'Sending…',
  sent: 'Thanks! Your message was sent — I\'ll get back to you soon.',
  error: 'Something went wrong. Please try again.',
  network: 'Network error. Please check your connection and try again.',
  offline: 'The form isn\'t connected yet. Please reach me on the links instead.',
}

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target

    if (!FORM_ENDPOINT) {
      setStatus('offline')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('network')
    }
  }

  const tone = status === 'sent' ? 'success' : status === 'sending' ? 'info' : 'error'

  return (
    <section id="contact" className="contact-section">
      <div className="contact-layout">
        <div className="contact-info">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title contact-title">
            Let's <span className="text-accent">work together</span>
          </h2>
          <p className="contact-lede">
            Have a project, a question, or just want to say hi? Send a message, or find me on
            the links below.
          </p>

          <ul className="contact-links">
            {socials.map((s) => {
              const handle = handleFrom(s.url)
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <span className={`contact-link-icon ${s.className}`} aria-hidden="true">
                      <i className={`fab ${s.icon}`} />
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

        <form className="contact-card" onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Juan Dela Cruz"
                autoComplete="name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me a bit about what you have in mind…"
              required
            />
          </div>

          <button type="submit" className="contact-submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <span aria-hidden="true">→</span>
          </button>

          <p className={`form-status form-status--${tone}`} role="status" aria-live="polite">
            {status !== 'idle' && status !== 'sending' && STATUS_TEXT[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
