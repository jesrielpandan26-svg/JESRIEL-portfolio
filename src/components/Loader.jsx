import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import './loader.css'

/*
  Student ID intro
  1. drop  – the ID card falls in on a lanyard and swings to a stop
  2. scan  – an orange scan line passes over it; the blacked-out fields decode
  3. stamp – a VERIFIED stamp lands on the card
  4. fly   – the card flies into its place on the hero, and the page appears

  Edit the text on the card here.
  To replay the intro while testing, open the site with ?intro at the end of the URL.
*/
const ID = {
  school: 'Caraga State University',
  name: 'Jesriel Dave Pandan',
  course: 'BS Information Technology · 2nd Year',
  fields: [
    ['Handle', '@jesrieldave'],
    ['Campus', 'Cabadbaran'],
    ['Goal', 'Full-Stack Dev'],
    ['Status', 'Always learning'],
  ],
  code: 'RIELZY · BSIT',
}

const SEEN_KEY = 'rielzy-seen'
// When each phase starts (ms after page load)
const AT = { scan: 1000, stamp: 2250, fly: 2900 }
const FLY_MS = 850

const STATUS = {
  drop: 'Reading student ID…',
  scan: 'Scanning…',
  stamp: 'Access granted — welcome in.',
  fly: 'Access granted — welcome in.',
}

function shouldPlay() {
  if (new URLSearchParams(window.location.search).has('intro')) return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return sessionStorage.getItem(SEEN_KEY) !== 'yes'
}

export default function Loader() {
  const [play] = useState(shouldPlay)
  const [phase, setPhase] = useState('drop')
  const cardRef = useRef(null)
  const doneRef = useRef(false)

  const reveal = () => document.documentElement.classList.remove('intro-active')

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    sessionStorage.setItem(SEEN_KEY, 'yes')
    reveal()
    setPhase('done')
  }, [])

  // Hide the hero card and lock scrolling while the intro plays
  useLayoutEffect(() => {
    if (!play) return
    const root = document.documentElement
    root.classList.add('intro-active')
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    return () => root.classList.remove('intro-active')
  }, [play])

  // Block scrolling while the intro plays. (Not with overflow: hidden: that removes the
  // scrollbar, so the page gets wider and the hero card moves right as the photo lands.)
  const running = play && phase !== 'done'
  useEffect(() => {
    if (!running) return
    const stop = (e) => e.preventDefault()
    const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']
    const stopKeys = (e) => {
      if (scrollKeys.includes(e.key)) e.preventDefault()
    }
    window.addEventListener('wheel', stop, { passive: false })
    window.addEventListener('touchmove', stop, { passive: false })
    window.addEventListener('keydown', stopKeys)
    return () => {
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      window.removeEventListener('keydown', stopKeys)
    }
  }, [running])

  // Phase timeline + skip with Esc / Enter / Space
  useEffect(() => {
    if (!play) return
    const timers = [
      setTimeout(() => setPhase('scan'), AT.scan),
      setTimeout(() => setPhase('stamp'), AT.stamp),
      setTimeout(() => setPhase('fly'), AT.fly),
    ]
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        finish()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', onKey)
    }
  }, [play, finish])

  // Fly the card onto the hero ID card
  useEffect(() => {
    if (phase !== 'fly') return
    const card = cardRef.current
    const target = document.querySelector('.home .id-card')
    if (!card || !target) return finish()

    const from = card.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const onScreen = targetRect.bottom > 0 && targetRect.top < window.innerHeight

    // Line up PHOTO with PHOTO (not card with card): the rest of the ID card fades away in CSS.
    const photo = card.querySelector('.intro-photo img')
    const heroImg = target.querySelector('img')
    let frames = [{ opacity: 1 }, { opacity: 0 }]

    if (onScreen && photo && heroImg) {
      const p = photo.getBoundingClientRect()
      const h = heroImg.getBoundingClientRect()
      // the hero image has a border; land on the picture inside it
      const cs = getComputedStyle(heroImg)
      const bl = parseFloat(cs.borderLeftWidth) || 0
      const bt = parseFloat(cs.borderTopWidth) || 0
      const br = parseFloat(cs.borderRightWidth) || 0
      const toLeft = h.left + bl
      const toTop = h.top + bt
      const scale = (h.width - bl - br) / p.width

      // card scales from its top-left corner, so account for where the photo sits inside it
      const tx = toLeft - from.left - (p.left - from.left) * scale
      const ty = toTop - from.top - (p.top - from.top) * scale
      const end = `translate(${tx}px, ${ty}px) scale(${scale})`

      frames = [
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: end, opacity: 1, offset: 0.86 },
        { transform: end, opacity: 0 },
      ]
    }

    const anim = card.animate(frames, {
      duration: FLY_MS,
      easing: 'cubic-bezier(0.7, 0, 0.25, 1)',
      fill: 'forwards',
    })
    // Bring the real hero card in just before the flying one lands
    const revealTimer = setTimeout(reveal, FLY_MS * 0.7)
    anim.onfinish = finish
    // Safety net: browsers pause animations in background tabs, so never leave the intro stuck
    const fallbackTimer = setTimeout(finish, FLY_MS + 600)

    return () => {
      clearTimeout(revealTimer)
      clearTimeout(fallbackTimer)
      anim.onfinish = null
    }
  }, [phase, finish])

  if (!play || phase === 'done') return null

  const scanned = phase !== 'drop'
  const photo = `${import.meta.env.BASE_URL}4r.webp`

  return (
    <div
      className={`intro intro--${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Intro"
      onClick={finish}
    >
      <div className="intro-grid" aria-hidden="true" />

      <div className="intro-stage">
        <div className="intro-badge">
          <div className="intro-strap" aria-hidden="true" />
          <div className="intro-clip" aria-hidden="true" />

          <div
            ref={cardRef}
            className={`intro-card ${scanned ? 'is-scanned' : ''}`}
            aria-hidden="true"
          >
            <div className="intro-card-head">
              <span>{ID.school}</span>
              <span className="intro-card-tag">Student ID</span>
            </div>

            <div className="intro-photo">
              <img
                src={photo}
                alt=""
                onLoad={(e) => {
                  // match the hero photo's real shape (e.g. 1200×1800 → 2/3)
                  const { naturalWidth: w, naturalHeight: hgt } = e.currentTarget
                  if (w && hgt) e.currentTarget.style.setProperty('--photo-ratio', `${w} / ${hgt}`)
                }}
              />
            </div>

            <div className="intro-data">
              <p className="intro-row intro-name" style={{ '--d': '0.5s' }}>
                {ID.name}
              </p>
              <p className="intro-row intro-course" style={{ '--d': '0.6s' }}>
                {ID.course}
              </p>

              <dl className="intro-fields">
                {ID.fields.map(([label, value], i) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className="intro-row" style={{ '--d': `${0.72 + i * 0.06}s` }}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="intro-barcode">
                <span />
                <small className="intro-row" style={{ '--d': '0.98s' }}>
                  {ID.code}
                </small>
              </div>
            </div>

            <span className="intro-scanline" />

            <div className="intro-stamp">
              Verified
              <small>BSIT · CSU</small>
            </div>
          </div>
        </div>

        <p className="intro-status" aria-live="polite">
          <span className="intro-status-dot" aria-hidden="true" />
          {STATUS[phase]}
        </p>
      </div>

      <button
        type="button"
        className="intro-skip"
        onClick={(e) => {
          e.stopPropagation()
          finish()
        }}
      >
        Skip intro <kbd>Esc</kbd>
      </button>
    </div>
  )
}
