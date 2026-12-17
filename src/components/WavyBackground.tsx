import { useEffect, useRef } from 'react'
import { createNoise3D } from 'simplex-noise'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './WavyBackground.css'

const noise3D = createNoise3D()

type RGB = [number, number, number]

function hexToRgb(hex: string): RGB {
  const value = hex.replace('#', '')
  const full =
    value.length === 3
      ? value
          .split('')
          .map((c) => c + c)
          .join('')
      : value
  const num = Number.parseInt(full, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

interface WavyBackgroundProps {
  className?: string
  colors?: string[]
  /** Time multiplier, 1 = calm drift */
  speed?: number
  /** Vertical amplitude multiplier */
  amplitude?: number
  /** Number of wave lines */
  layers?: number
  /** Line thickness in CSS px */
  strokeWidth?: number
  /** React to pointer movement */
  interactive?: boolean
}

/**
 * Inspira UI–inspired wavy background: layered simplex-noise waves drawn on
 * canvas with soft glow passes and travelling sparkles. Respects reduced
 * motion (renders a single static frame) and pauses when off screen.
 */
export function WavyBackground({
  className = '',
  colors = ['#c9f158', '#8f7bff', '#6fc8ff', '#ecebe4'],
  speed = 1,
  amplitude = 1,
  layers = 5,
  strokeWidth = 1.4,
  interactive = true,
}: WavyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = usePrefersReducedMotion()
  const colorsKey = colors.join(',')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const palette = colorsKey.split(',').map(hexToRgb)
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const start = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const waveY = (nx: number, layer: number, time: number) => {
      const lf = layer / Math.max(1, layers - 1)
      const baseY = height * (0.3 + lf * 0.48)
      const amp = height * 0.115 * amplitude
      const n1 = noise3D(
        nx * 1.25 + layer * 0.37 + time * 0.16 + pointer.x * 0.22,
        layer * 0.5,
        time * 0.22 + layer * 2.3,
      )
      const n2 =
        noise3D(
          nx * 2.4 - time * 0.12 + layer * 0.9,
          layer * 0.8 + 11.3,
          time * 0.18 + 4.1,
        ) * 0.38
      const tilt = (nx - 0.5) * height * 0.2 * (lf - 0.35)
      const sway = Math.sin(nx * 5.2 + time * 0.45 + layer * 1.32) * amp * 0.16
      return baseY + (n1 + n2) * amp + tilt + sway + pointer.y * height * 0.05 * (lf - 0.5)
    }

    const draw = (now: number) => {
      if (!width || !height) return
      const t = (now - start) / 1000
      const time = (reduce ? 0 : t) * speed
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      const points: { x: number; y: number }[] = []
      const step = Math.max(5, width / 150)

      for (let li = 0; li < layers; li++) {
        const [r, g, b] = palette[li % palette.length]
        const grad = ctx.createLinearGradient(0, 0, width, 0)
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`)
        grad.addColorStop(0.16, `rgba(${r},${g},${b},0.55)`)
        grad.addColorStop(0.55, `rgba(${r},${g},${b},0.95)`)
        grad.addColorStop(0.86, `rgba(${r},${g},${b},0.45)`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)

        points.length = 0
        for (let x = -30; x <= width + 30; x += step) {
          points.push({ x, y: waveY(x / width, li, time) })
        }

        const trace = () => {
          ctx.beginPath()
          ctx.moveTo(points[0].x, points[0].y)
          for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y)
        }

        const glows: [number, number][] = [
          [strokeWidth * 20, 0.025],
          [strokeWidth * 9, 0.045],
          [strokeWidth * 4, 0.075],
        ]
        ctx.strokeStyle = grad
        for (const [lw, alpha] of glows) {
          ctx.globalAlpha = alpha
          ctx.lineWidth = lw
          trace()
          ctx.stroke()
        }

        ctx.globalAlpha = 0.88
        ctx.lineWidth = strokeWidth
        trace()
        ctx.stroke()

        if (li % 2 === 0) {
          for (let k = 0; k < 3; k++) {
            const dir = k % 2 === 0 ? 1 : -1
            const nx = (((t * 0.02 * speed * dir + k * 0.37 + li * 0.19) % 1) + 1) % 1
            const px = nx * width
            const py = waveY(nx, li, time)
            ctx.globalAlpha = 1
            ctx.fillStyle = `rgba(${r},${g},${b},0.95)`
            ctx.beginPath()
            ctx.arc(px, py, 2.1, 0, Math.PI * 2)
            ctx.fill()
            ctx.globalAlpha = 0.2
            ctx.beginPath()
            ctx.arc(px, py, 8, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      if (!width || !height) return
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      draw(performance.now())
    }

    const loop = (now: number) => {
      if (!visible) {
        raf = 0
        return
      }
      draw(now)
      raf = requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (reduce) {
        draw(performance.now())
        return
      }
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      if (!interactive) return
      const rect = canvas.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5
      pointer.tx = Math.max(-1, Math.min(1, nx)) * 1.4
      pointer.ty = Math.max(-1, Math.min(1, ny)) * 1.4
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible) startLoop()
      },
      { rootMargin: '80px 0px' },
    )
    io.observe(canvas)
    startLoop()

    if (interactive) window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
    }
  }, [amplitude, colorsKey, interactive, layers, reduce, speed, strokeWidth])

  return <canvas ref={canvasRef} className={`wavy-bg ${className}`} aria-hidden="true" />
}
