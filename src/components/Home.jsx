import { useRef } from 'react'
import Typing from './Typing.jsx'
import { roles, projects, skills, certificates } from '../data.js'

export default function Home() {
  const cardRef = useRef(null)

  // Trading card: tilts toward the cursor and the holographic foil follows it (mouse only)
  const handleTilt = (e) => {
    const card = cardRef.current
    if (!card || e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width // 0 → 1
    const y = (e.clientY - rect.top) / rect.height
    card.style.setProperty('--ry', `${(x - 0.5) * 16}deg`)
    card.style.setProperty('--rx', `${(0.5 - y) * 12}deg`)
    card.style.setProperty('--gx', `${x * 100}%`)
    card.style.setProperty('--gy', `${y * 100}%`)
    card.classList.add('is-tilting')
  }

  const resetTilt = () => {
    const card = cardRef.current
    if (!card) return
    card.classList.remove('is-tilting')
    card.style.setProperty('--ry', '0deg')
    card.style.setProperty('--rx', '0deg')
  }

  // Each word of the heading fades in one after another (see .hero-word in style.css)
  let wordIndex = 0
  const words = (text, className = '') =>
    text.split(' ').map((word) => (
      <span
        key={wordIndex}
        className={`hero-word ${className}`}
        style={{ '--d': wordIndex++ }}
      >
        {word}{' '}
      </span>
    ))

  return (
    <section id="home" className="home">
      <div className="home-text">
        <a href="#about" className="hero-badge hero-reveal" style={{ '--d': 0 }}>
          <span className="hero-badge-dot" aria-hidden="true" />
          2nd-year BSIT · Caraga State University
          <span className="hero-badge-arrow" aria-hidden="true">→</span>
        </a>

        <h1 className="hero-title" aria-label="Hi, I'm Jesriel Dave Pandan">
          <span aria-hidden="true">
            {words("Hi, I'm")}
            {words('Jesriel Dave Pandan', 'hero-word--accent')}
          </span>
        </h1>

        <p className="typing-line hero-reveal" style={{ '--d': 5 }}>
          <span className="typing-prompt" aria-hidden="true">~/</span>
          <Typing words={roles} />
        </p>

        <p className="hero-lede hero-reveal" style={{ '--d': 6 }}>
          I'm a second-year BSIT student learning to build complete, user-friendly web
          applications — from clean front-ends to the databases behind them. I turn ideas
          into working software, one project at a time.
        </p>

        <div className="buttons hero-reveal" style={{ '--d': 7 }}>
          <a
            href={`${import.meta.env.BASE_URL}JES.pdf`}
            className="btn btn-primary"
            download="Jesriel CV Resume.pdf"
          >
            Download my CV
          </a>
          <a href="#projects" className="btn btn-ghost">
            View projects <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        {/* These numbers update automatically from src/data.js */}
        <dl className="stats hero-reveal" style={{ '--d': 8 }}>
          <div className="stat">
            <dt>Projects built</dt>
            <dd>{projects.length}+</dd>
          </div>
          <div className="stat">
            <dt>Technologies</dt>
            <dd>{skills.length}</dd>
          </div>
          <div className="stat">
            <dt>{certificates.length === 1 ? 'Certificate' : 'Certificates'}</dt>
            <dd>{certificates.length}</dd>
          </div>
        </dl>
      </div>

      {/* Dev trading card. Keep the "id-card" class: the intro lands its photo on this one. */}
      <div className="dev-card-stage">
        <article
          ref={cardRef}
          className="id-card dev-card"
          aria-label="Jesriel Dave Pandan, full-stack developer card"
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >
          <div className="dev-card-top">
            <span className="dev-card-status">
              <span className="dev-card-status-dot" aria-hidden="true" />
              Open to opportunities
            </span>
            <span className="dev-card-no" aria-hidden="true">#001</span>
          </div>

          <div className="dev-card-photo">
            <img
              src={`${import.meta.env.BASE_URL}4r.webp`}
              alt="Jesriel Dave Pandan"
              width="600"
              height="900"
              fetchPriority="high"
            />
            <span className="dev-card-foil" aria-hidden="true" />
          </div>

          <div className="dev-card-name">
            <p>Jesriel Dave Pandan</p>
            <span>@jesrieldave · Full-stack in progress</span>
          </div>

          <dl className="dev-card-stats">
            <div>
              <dt>Class</dt>
              <dd>BSIT</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>Year 2</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>CSU</dd>
            </div>
          </dl>

          <span className="dev-card-glare" aria-hidden="true" />
        </article>
      </div>
    </section>
  )
}
