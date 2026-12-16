import { useEffect, useRef } from 'react'

/*
  Scroll effects for the whole page:
  - a thin orange progress line at the top that fills as you scroll
  - section content that rises in (fade + slight blur) one piece after another
    the first time it comes into view

  To make something else reveal on scroll, add its selector to REVEAL below.
  The project cards and the About tiles have their own entrance, so they aren't listed.
*/
const REVEAL = [
  // section headings
  'section:not(#home) .section-eyebrow',
  'section:not(#home) .section-title',
  'section:not(#home) .section-intro',
  // tech stack
  '.stack-section .marquee',
  '.stack-index',
  // certificates
  '.certificates-carousel',
  '.certificates-controls',
  // contact
  '.contact-lede',
  '.contact-link',
  '.contact-card',
]

export default function ScrollEffects() {
  const barRef = useRef(null)

  // Progress line
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Reveal on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const els = [...document.querySelectorAll(REVEAL.join(','))]
    // stagger the pieces inside each section: 0, 1, 2…
    const order = new Map()
    els.forEach((el) => {
      const section = el.closest('section')
      const i = order.get(section) ?? 0
      order.set(section, i + 1)
      el.style.setProperty('--sr-i', Math.min(i, 6))
      // already on screen (e.g. page reloaded halfway down): show it without hiding first
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) return
      el.classList.add('sr')
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('sr-in')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => el.classList.contains('sr') && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  )
}
