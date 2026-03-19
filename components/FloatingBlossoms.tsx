'use client'

import { useEffect, useRef } from 'react'

type Petal = {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  opacity: number
  opacitySpeed: number
  color: string
}

const CHERRY_COLORS = [
  'hsla(332, 51%, 72%, 0.6)',
  'hsla(332, 45%, 78%, 0.5)',
  'hsla(332, 60%, 80%, 0.4)',
  'hsla(340, 50%, 75%, 0.5)',
  'hsla(320, 40%, 85%, 0.35)',
]

const PETAL_COUNT = 18

function createPetal(canvasWidth: number): Petal {
  return {
    x: Math.random() * canvasWidth,
    y: -20,
    size: Math.random() * 5 + 3,
    speedX: (Math.random() - 0.5) * 1.2,
    speedY: Math.random() * 1.4 + 0.6,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2.5,
    opacity: 0,
    opacitySpeed: Math.random() * 0.012 + 0.005,
    color: CHERRY_COLORS[Math.floor(Math.random() * CHERRY_COLORS.length)],
  }
}

function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal) {
  ctx.save()
  ctx.translate(petal.x, petal.y)
  ctx.rotate((petal.rotation * Math.PI) / 180)
  ctx.globalAlpha = petal.opacity

  ctx.beginPath()
  ctx.ellipse(0, 0, petal.size, petal.size * 0.6, 0, 0, Math.PI * 2)
  ctx.fillStyle = petal.color
  ctx.fill()

  ctx.restore()
}

export default function FloatingBlossoms() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number>(0)
  const petalsRef = useRef<Petal[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Size canvas to viewport
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Init petals staggered across vertical space
    petalsRef.current = Array.from({ length: PETAL_COUNT }, (_, i) => {
      const p = createPetal(canvas.width)
      p.y = Math.random() * canvas.height // distribute initially
      p.opacity = Math.random() * 0.4
      return p
    })

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      petalsRef.current = petalsRef.current.map((petal) => {
        // Drift
        petal.x += petal.speedX + Math.sin(petal.y * 0.01) * 0.3
        petal.y += petal.speedY
        petal.rotation += petal.rotationSpeed

        // Fade in / out
        if (petal.y < canvas.height * 0.3) {
          petal.opacity = Math.min(petal.opacity + petal.opacitySpeed, 0.65)
        } else {
          petal.opacity = Math.max(petal.opacity - petal.opacitySpeed * 0.5, 0)
        }

        // Reset when off screen
        if (petal.y > canvas.height + 20 || petal.opacity <= 0) {
          return createPetal(canvas.width)
        }

        drawPetal(ctx, petal)
        return petal
      })

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
