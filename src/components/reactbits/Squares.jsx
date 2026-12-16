import { useEffect, useRef } from 'react'
import './Squares.css'

/*
  Animated grid background, adapted from React Bits "Squares" (https://reactbits.dev, MIT).
  - the grid slowly drifts diagonally
  - the square under the cursor lights up in the accent color
  - with "reduce motion" turned on, the grid stays still
*/
export default function Squares({
  direction = 'diagonal', // 'right' | 'left' | 'up' | 'down' | 'diagonal'
  speed = 0.25,
  squareSize = 45,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const offset = { x: 0, y: 0 }
    let hovered = null
    let frame = 0
    let width = 0
    let height = 0

    // Colors come from the theme tokens in style.css, and update when the theme changes
    let borderColor, hoverFillColor, bgRgb
    const readColors = () => {
      const css = getComputedStyle(document.documentElement)
      const ink = css.getPropertyValue('--ink-rgb').trim() || '255, 255, 255'
      const light = document.documentElement.dataset.theme === 'light'
      bgRgb = css.getPropertyValue('--bg-rgb').trim() || '8, 8, 10'
      borderColor = `rgba(${ink}, ${light ? 0.05 : 0.04})`
      hoverFillColor = light ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.09)'
    }
    readColors()
    const themeWatcher = new MutationObserver(() => {
      readColors()
      draw()
    })
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const startX = Math.floor(offset.x / squareSize) * squareSize
      const startY = Math.floor(offset.y / squareSize) * squareSize

      ctx.lineWidth = 1
      for (let x = startX; x < width + squareSize; x += squareSize) {
        for (let y = startY; y < height + squareSize; y += squareSize) {
          const sx = x - (offset.x % squareSize)
          const sy = y - (offset.y % squareSize)

          if (
            hovered &&
            Math.floor((x - startX) / squareSize) === hovered.x &&
            Math.floor((y - startY) / squareSize) === hovered.y
          ) {
            ctx.fillStyle = hoverFillColor
            ctx.fillRect(sx, sy, squareSize, squareSize)
          }
          ctx.strokeStyle = borderColor
          ctx.strokeRect(sx + 0.5, sy + 0.5, squareSize, squareSize)
        }
      }

      // fade the edges into the page background
      const fade = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.hypot(width, height) / 2
      )
      fade.addColorStop(0, `rgba(${bgRgb}, 0)`)
      fade.addColorStop(1, `rgba(${bgRgb}, 0.85)`)
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, width, height)
    }

    const tick = () => {
      const s = Math.max(speed, 0.1)
      const wrap = (v) => (v + squareSize) % squareSize
      if (direction === 'right') offset.x = wrap(offset.x - s)
      if (direction === 'left') offset.x = wrap(offset.x + s)
      if (direction === 'up') offset.y = wrap(offset.y + s)
      if (direction === 'down') offset.y = wrap(offset.y - s)
      if (direction === 'diagonal') {
        offset.x = wrap(offset.x - s)
        offset.y = wrap(offset.y - s)
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    // The canvas sits behind the content, so listen on the window for the hover square
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const startX = Math.floor(offset.x / squareSize) * squareSize
      const startY = Math.floor(offset.y / squareSize) * squareSize
      hovered = {
        x: Math.floor((e.clientX + offset.x - startX) / squareSize),
        y: Math.floor((e.clientY + offset.y - startY) / squareSize),
      }
      if (reduceMotion) draw()
    }
    const onLeave = () => {
      hovered = null
      if (reduceMotion) draw()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    if (!reduceMotion) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      themeWatcher.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [direction, speed, squareSize])

  return <canvas ref={canvasRef} className="squares-bg" aria-hidden="true" />
}
