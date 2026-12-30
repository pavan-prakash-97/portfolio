import { useEffect, useRef, type RefObject } from 'react'

interface Props {
  className?: string
  /** px between columns / rows */
  size?: number
  /** px a column falls per frame at 60fps (before per-column variance) */
  speed?: number
  /** Solid silhouette image (alpha = keep-out area) used to cut the rain out of… */
  maskSrc?: string
  /** …the element it should be aligned to (e.g. the portrait <img>). */
  maskTarget?: RefObject<HTMLElement | null>
}

/**
 * "Digital rain" of 0s and 1s drawn on a canvas.
 * - Jet trail with a bright paper-white head on each drop.
 * - Pauses when off-screen or the tab is hidden; static frame for reduced motion.
 */
export default function BinaryRain({ className = '', size = 18, speed = 2.2, maskSrc, maskTarget }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let cols: { y: number; v: number; len: number; chars: string[] }[] = []
    let raf = 0
    let visible = true
    let last = 0

    let mask: HTMLImageElement | null = null
    if (maskSrc) {
      const img = new Image()
      img.onload = () => {
        mask = img
        draw()
      }
      img.src = maskSrc
    }

    const bit = () => (Math.random() < 0.5 ? '0' : '1')
    const newCol = (startAnywhere: boolean) => {
      const len = 8 + Math.floor(Math.random() * 18)
      return {
        y: startAnywhere ? Math.random() * h : -Math.random() * h * 0.6,
        v: speed * (0.55 + Math.random() * 0.9),
        len,
        chars: Array.from({ length: len }, bit),
      }
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `600 ${size * 0.78}px ui-monospace, SFMono-Regular, Menlo, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      cols = Array.from({ length: Math.ceil(w / size) }, () => newCol(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i]
        const x = i * size + size / 2
        for (let j = 0; j < c.len; j++) {
          const y = c.y - j * size
          if (y < -size || y > h) continue
          if (j === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.55)'
          } else {
            const a = 0.32 * (1 - j / c.len)
            ctx.fillStyle = `rgba(5,2,2,${a.toFixed(3)})`
          }
          ctx.fillText(c.chars[j], x, y)
        }
      }
      // Punch the portrait silhouette out so no digits sit on the photo
      const el = maskTarget?.current
      if (mask && el) {
        const cr = canvas.getBoundingClientRect()
        const r = el.getBoundingClientRect()
        ctx.globalCompositeOperation = 'destination-out'
        ctx.drawImage(mask, r.left - cr.left, r.top - cr.top, r.width, r.height)
        ctx.globalCompositeOperation = 'source-over'
      }
    }

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      const dt = last ? Math.min((t - last) / 16.67, 3) : 1
      last = t
      for (const c of cols) {
        c.y += c.v * dt
        // flicker: occasionally flip a bit in the trail
        if (Math.random() < 0.04) c.chars[Math.floor(Math.random() * c.len)] = bit()
        if (c.y - c.len * size > h) Object.assign(c, newCol(false))
      }
      draw()
    }

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return
      last = 0
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    resize()
    draw()
    start()

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [size, speed, maskSrc, maskTarget])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />
}
