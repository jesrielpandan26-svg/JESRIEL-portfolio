import { useEffect, useRef, useState } from 'react'
import useInView from '../useInView.js'
import { certificates } from '../data.js'

export default function Certificates() {
  const [sectionRef, isVisible] = useInView(0.15)
  const touchStartX = useRef(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const current = certificates[currentIndex]
  const imageSrc = `${import.meta.env.BASE_URL}${current.image}`
  const hasMultiple = certificates.length > 1

  // Close certificate preview with Escape
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const nextCertificate = () => {
    setCurrentIndex((index) => (index + 1) % certificates.length)
  }

  const previousCertificate = () => {
    setCurrentIndex(
      (index) => (index - 1 + certificates.length) % certificates.length
    )
  }

  // 3D tilt: the certificate leans toward the cursor, with a glare that follows it
  const handleTiltMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width // 0 → 1
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
    el.classList.add('is-tilting')
  }

  const handleTiltLeave = (event) => {
    const el = event.currentTarget
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.classList.remove('is-tilting')
  }

  // Swipe support for mobile
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (!hasMultiple || touchStartX.current === null) return

    const difference =
      touchStartX.current - event.changedTouches[0].clientX

    if (difference > 50) nextCertificate()
    if (difference < -50) previousCertificate()

    touchStartX.current = null
  }

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className={`certificates-section ${isVisible ? 'cert-visible' : ''}`}
    >
      <div className="certificates-content">
        <div className="certificates-heading">
          <span className="section-eyebrow">Continuous learning</span>

          <h2 className="section-title">
            My <span className="text-accent">certificates</span>
          </h2>

          <p className="section-intro">Every learning experience is a step forward.</p>
        </div>

        <div
          className="certificates-carousel"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="certificate-tilt"
            onPointerMove={handleTiltMove}
            onPointerLeave={handleTiltLeave}
          >
            <button
              type="button"
              className="certificate-image-button"
              onClick={() => setIsOpen(true)}
              aria-label={`View full certificate: ${current.title}`}
            >
              <img
                src={imageSrc}
                alt={current.title}
                className="certificate-image"
                width="1400"
                height="990"
                loading="lazy"
                decoding="async"
              />
              <span className="certificate-glare" aria-hidden="true" />
            </button>
          </div>

          <div className="certificate-details">
            <span className="certificate-date">{current.date}</span>

            <h3>{current.title}</h3>
            <p>{current.issuer}</p>
            <small>{current.type}</small>

            <button
              type="button"
              className="certificate-view"
              onClick={() => setIsOpen(true)}
            >
              View Full Certificate ↗
            </button>
          </div>
        </div>

        <div className="certificates-controls">
          {hasMultiple && (
            <button
              type="button"
              onClick={previousCertificate}
              aria-label="Previous certificate"
            >
              ←
            </button>
          )}

          <div className="certificates-pagination">
            {certificates.map((certificate, index) => (
              <button
                type="button"
                key={certificate.id}
                className={`certificate-dot ${
                  index === currentIndex ? 'active' : ''
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show certificate ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : undefined}
              />
            ))}
          </div>

          <span className="certificates-count">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(certificates.length).padStart(2, '0')}
          </span>

          {hasMultiple && (
            <button
              type="button"
              onClick={nextCertificate}
              aria-label="Next certificate"
            >
              →
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div
          className="certificate-modal"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="certificate-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certificate-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close certificate"
            >
              ×
            </button>

            <img src={imageSrc} alt={current.title} />
          </div>
        </div>
      )}
    </section>
  )
}
