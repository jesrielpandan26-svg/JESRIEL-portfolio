import { useEffect, useRef } from 'react'

/*
  Sparks that burst out wherever you click, adapted from React Bits "ClickSpark"
  (https://reactbits.dev, MIT). Drawn on one full-screen canvas that ignores the
  mouse, so links and buttons work as before. Turned off with "reduce motion".
*/
export default function ClickSpark({
  sparkColor, // default: the theme's accent (orange in dark mode, black in light mode)
  sparkSize = 10,
  sparkRadius = 18,
  sparkCount = 8,
  duration = 400,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let sparks = []
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const easeOut = (t) => t * (2 - t)

    const draw = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      const color =
        sparkColor || getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff7a2d'
      sparks = sparks.filter((s) => {
        const elapsed = now - s.start
        if (elapsed >= duration) return false
        const p = elapsed / duration
        const eased = easeOut(p)
        const distance = eased * sparkRadius
        const length = sparkSize * (1 - eased)
        const x1 = s.x + distance * Math.cos(s.angle)
        const y1 = s.y + distance * Math.sin(s.angle)
        const x2 = s.x + (distance + length) * Math.cos(s.angle)
        const y2 = s.y + (distance + length) * Math.sin(s.angle)
        ctx.strokeStyle = color
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
        return true
      })
      frame = sparks.length ? requestAnimationFrame(draw) : 0
    }

    const onClick = (e) => {
      const now = performance.now()
      for (let i = 0; i < sparkCount; i++) {
        sparks.push({ x: e.clientX, y: e.clientY, angle: (2 * Math.PI * i) / sparkCount, start: now })
      }
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick)
    }
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  )
}
