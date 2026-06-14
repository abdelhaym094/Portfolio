import { useRef, useEffect } from 'react'

interface Star {
  x: number
  y: number
  z: number
  speed: number
  trail: { x: number; y: number }[]
}

const GRID_SIZE = 40
const DOT_SIZE = 1.5
const PERSPECTIVE = 800
const MAX_DEPTH = 2000

export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let isVisible = false
    let stars: Star[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }

    const initStars = () => {
      stars = []
      for (let i = 0; i < 8; i++) {
        stars.push({
          x: (Math.random() - 0.5) * 600,
          y: (Math.random() - 0.5) * 400,
          z: Math.random() * MAX_DEPTH,
          speed: 2 + Math.random() * 3,
          trail: [],
        })
      }
    }

    const animate = () => {
      if (!isVisible) {
        animationId = requestAnimationFrame(animate)
        return
      }

      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      // Trailing clear for motion blur
      ctx.fillStyle = 'rgba(5, 5, 7, 0.3)'
      ctx.fillRect(0, 0, w, h)

      const time = Date.now() * 0.001
      const r = Math.sin(time * 0.5) * 50 + 200
      const g = Math.sin(time * 0.3) * 30 + 100
      const b = Math.cos(time * 0.4) * 50 + 150

      // Grid dots
      const cols = Math.ceil(w / GRID_SIZE) + 4
      const rows = Math.ceil(h / GRID_SIZE) + 4
      const offsetX = (w % GRID_SIZE) / 2
      const offsetY = (h % GRID_SIZE) / 2

      for (let row = -2; row < rows; row++) {
        for (let col = -2; col < cols; col++) {
          const gridX = col - cols / 2
          const gridY = row - rows / 2
          const z = 0

          const scale = PERSPECTIVE / (PERSPECTIVE + z)
          const screenX = gridX * GRID_SIZE * scale + w / 2 + offsetX
          const screenY = gridY * GRID_SIZE * scale + h / 2 + offsetY

          const pulse = Math.sin(Date.now() * 0.003 + col * 0.1) * 0.5 + 0.5
          const alpha = pulse * 0.25

          const gradient = ctx.createRadialGradient(
            screenX, screenY, 0,
            screenX, screenY, DOT_SIZE * scale * 3
          )
          gradient.addColorStop(0, `rgba(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)}, ${alpha})`)
          gradient.addColorStop(1, `rgba(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)}, 0)`)

          ctx.fillStyle = gradient
          ctx.fillRect(screenX - DOT_SIZE * scale * 3, screenY - DOT_SIZE * scale * 3, DOT_SIZE * scale * 6, DOT_SIZE * scale * 6)
        }
      }

      // Shooting stars
      stars.forEach((star) => {
        star.z += star.speed
        if (star.z > MAX_DEPTH) {
          star.z = 0
          star.x = (Math.random() - 0.5) * 600
          star.y = (Math.random() - 0.5) * 400
          star.trail = []
        }

        const scale = PERSPECTIVE / (PERSPECTIVE + star.z)
        const sx = star.x * scale + w / 2
        const sy = star.y * scale + h / 2

        star.trail.push({ x: sx, y: sy })
        if (star.trail.length > 10) star.trail.shift()

        // Draw trail
        if (star.trail.length > 1) {
          for (let i = 1; i < star.trail.length; i++) {
            const t1 = star.trail[i - 1]
            const t2 = star.trail[i]
            const trailAlpha = (i / star.trail.length) * 0.5

            ctx.beginPath()
            ctx.moveTo(t1.x, t1.y)
            ctx.lineTo(t2.x, t2.y)
            ctx.strokeStyle = `rgba(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)}, ${trailAlpha})`
            ctx.lineWidth = 2 * scale
            ctx.stroke()
          }
        }

        // Draw head
        ctx.beginPath()
        ctx.arc(sx, sy, 2 * scale, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, 0.8)`
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    initStars()
    animate()

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 }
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
