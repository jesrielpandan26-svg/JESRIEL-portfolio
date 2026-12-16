import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false })

  const navRef = useRef(null)
  const linkRefs = useRef({})
  // While a nav click is smooth-scrolling, don't let the scroll tracker flicker through other sections
  const lockUntil = useRef(0)

  // Which section is on screen: the last one whose top has passed 35% of the viewport
  useEffect(() => {
    // Scroll events already fire at most once per frame, and React skips re-renders when nothing changed
    const update = () => {
      setScrolled(window.scrollY > 20)
      if (Date.now() < lockUntil.current) return

      const line = window.innerHeight * 0.35
      let current = 'home'
      for (const { id } of links) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= line) current = id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? 'contact' : current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Move the highlight pill under the hovered link, or back to the active one
  const placePill = useCallback(() => {
    const el = linkRefs.current[hovered ?? active]
    if (!el) return
    setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true })
  }, [hovered, active])

  useLayoutEffect(() => {
    placePill()
  }, [placePill])

  useEffect(() => {
    window.addEventListener('resize', placePill)
    // Web font loading changes link widths
    document.fonts?.ready.then(placePill)
    return () => window.removeEventListener('resize', placePill)
  }, [placePill])

  useEffect(() => {
    if (!menuOpen) return
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  // Light / dark theme. index.html already set it before the page drew; this keeps React in sync.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // private mode: the choice just won't be remembered
    }
    setTheme(next)
    setTimeout(() => root.classList.remove('theme-switching'), 350)
  }

  const handleLinkClick = (id) => {
    setActive(id)
    setMenuOpen(false)
    lockUntil.current = Date.now() + 900
  }

  return (
    <header className={`site-header floating-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" className="floating-logo" onClick={() => handleLinkClick('home')}>
        <span>R</span>ielzy<span className="logo-dot">.</span>
      </a>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      >
        <i className={theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun'} aria-hidden="true" />
      </button>

      <button
        className={`floating-menu-toggle ${menuOpen ? 'is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="floating-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="floating-navigation"
        ref={navRef}
        className={`floating-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        onMouseLeave={() => setHovered(null)}
      >
        <span
          className="nav-pill"
          aria-hidden="true"
          style={{
            transform: `translateX(${pill.left}px)`,
            width: pill.width,
            opacity: pill.ready ? 1 : 0,
          }}
        />
        {links.map(({ id, label }) => (
          <a
            key={id}
            ref={(el) => (linkRefs.current[id] = el)}
            href={`#${id}`}
            className={active === id ? 'active' : ''}
            aria-current={active === id ? 'location' : undefined}
            onMouseEnter={() => setHovered(id)}
            onFocus={() => setHovered(id)}
            onBlur={() => setHovered(null)}
            onClick={() => handleLinkClick(id)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
