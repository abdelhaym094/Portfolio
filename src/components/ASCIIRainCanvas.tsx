import { useRef, useEffect } from 'react'

const FONT_SIZE = 14
const BASE_SPEED = 0.8
const SPEED_VARIATION = 0.4
const COLUMN_WIDTH = FONT_SIZE
const CHAR_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,./<>?/~`'

interface Column {
  x: number
  y: number
  speed: number
  length: number
  chars: { char: string; y: number }[]
  shimmerPhase: number
}

function createColumns(width: number, height: number): Column[] {
  const count = Math.ceil(width / COLUMN_WIDTH)
  const columns: Column[] = []
  for (let i = 0; i < count; i++) {
    columns.push({
      x: i * COLUMN_WIDTH,
      y: Math.random() * height,
      speed: BASE_SPEED + Math.random() * SPEED_VARIATION,
      length: 15 + Math.floor(Math.random() * 25),
      chars: [],
      shimmerPhase: Math.random() * Math.PI * 2,
    })
  }
  return columns
}

export default function ASCIIRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let columns: Column[] = []
    let isVisible = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
      columns = createColumns(w, h)
    }

    const draw = () => {
      if (!isVisible) {
        animationId = requestAnimationFrame(draw)
        return
      }

      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, w, h)

      // Update columns
      columns.forEach((col) => {
        col.y += col.speed
        if (col.y > h + col.length * FONT_SIZE) {
          col.y = -col.length * FONT_SIZE
        }

        // Rebuild chars
        col.chars = []
        for (let i = 0; i < col.length; i++) {
          const charY = col.y - i * FONT_SIZE
          if (charY < -FONT_SIZE || charY > h + FONT_SIZE) {
            col.chars.push(null as any)
          } else {
            col.chars.push({
              char: CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)],
              y: charY,
            })
          }
        }
      })

      // Draw columns
      columns.forEach((col) => {
        const shimmer = Math.sin((Date.now() / 1000) * 2 + col.shimmerPhase)

        // Head character
        const headY = col.y
        if (headY > 0 && headY < h) {
          const headOpacity = 0.8 + shimmer * 0.2
          const isGolden = Math.random() < 0.15

          ctx.font = `bold ${FONT_SIZE}px "JetBrains Mono", monospace`
          ctx.fillStyle = isGolden
            ? `rgba(255, 213, 79, ${headOpacity})`
            : `rgba(100, 255, 218, ${headOpacity})`
          ctx.fillText(CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)], col.x, headY)
        }

        // Tail characters
        ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`
        for (let i = 1; i < col.chars.length; i++) {
          const charObj = col.chars[i]
          if (!charObj) continue

          const tailRatio = i / col.length
          const baseOpacity = (1 - tailRatio) * 0.6
          const modulatedOpacity = baseOpacity + shimmer * 0.1 * (1 - tailRatio)
          const finalOpacity = Math.max(0, Math.min(0.7, modulatedOpacity))

          ctx.fillStyle = `rgba(100, 255, 218, ${finalOpacity})`
          ctx.fillText(charObj.char, col.x, charObj.y)
        }
      })

      animationId = requestAnimationFrame(draw)
    }

    // Wait for fonts then init
    document.fonts.ready.then(() => {
      resize()
      draw()
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0 }
    )
    observer.observe(canvas)

    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
