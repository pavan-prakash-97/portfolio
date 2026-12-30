import { motion, useMotionValue, useReducedMotion, useSpring, type MotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor="hover"]'
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]'

/** Follower dots: each chases the one ahead of it, getting smaller and fainter. */
const FOLLOWERS = [
  { size: 9, opacity: 0.85 },
  { size: 8, opacity: 0.7 },
  { size: 7, opacity: 0.55 },
  { size: 6, opacity: 0.42 },
  { size: 5, opacity: 0.3 },
]
const FOLLOW_SPRING = { stiffness: 600, damping: 34, mass: 0.35 }

/** Big text (px) that counts as a "light headline" the dot should contrast with. */
const BIG_TEXT_PX = 28

/**
 * Parse any CSS colour (rgb, oklab, color-mix results, …) to [r, g, b, a] by
 * painting it on a 1×1 canvas. Tailwind v4 opacity modifiers compute to oklab().
 */
const colorCache = new Map<string, [number, number, number, number] | null>()
let colorCtx: CanvasRenderingContext2D | null = null
const parseRgb = (c: string): [number, number, number, number] | null => {
  const hit = colorCache.get(c)
  if (hit !== undefined) return hit
  let out: [number, number, number, number] | null = null
  const m = c.match(/^rgba?\(([^)]+)\)$/)
  if (m) {
    const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean)
    out = [Number(r), Number(g), Number(b), Number(a)]
  } else {
    colorCtx ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    if (colorCtx) {
      colorCtx.clearRect(0, 0, 1, 1)
      colorCtx.fillStyle = '#000'
      colorCtx.fillStyle = c
      colorCtx.fillRect(0, 0, 1, 1)
      const d = colorCtx.getImageData(0, 0, 1, 1).data
      // getImageData is un-premultiplied, so rgb is the true colour
      out = [d[0], d[1], d[2], d[3] / 255]
    }
  }
  if (colorCache.size > 200) colorCache.clear()
  colorCache.set(c, out)
  return out
}
const isLight = (c: string) => {
  const v = parseRgb(c)
  if (!v || v[3] < 0.5) return false
  const [r, g, b] = v
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.75
}

/**
 * True when the point is over something light: big light-coloured text (e.g. the
 * white headlines) or a white/peach background. Glyph boxes of tight display
 * lines overlap, so big text only counts where its ink actually sits
 * (roughly ±0.4em around the line's centre).
 */
const onLightSurface = (px: number, py: number) => {
  const stack = document.elementsFromPoint(px, py)
  for (const el of stack.slice(0, 6)) {
    const cs = getComputedStyle(el)
    const fs = parseFloat(cs.fontSize)
    if (fs < BIG_TEXT_PX) continue
    if (!el.textContent?.trim()) continue
    const r = el.getBoundingClientRect()
    if (Math.abs(py - (r.top + r.height / 2)) <= fs * 0.4) {
      if (isLight(cs.color)) return true
      break // over dark big text: fall through to the background check
    }
  }
  for (let node: Element | null = stack[0] ?? null; node && node !== document.documentElement; node = node.parentElement) {
    const bg = getComputedStyle(node).backgroundColor
    const v = parseRgb(bg)
    if (v && v[3] >= 0.5) return isLight(bg)
  }
  return false
}

/**
 * Custom cursor: a peach dot that tracks the pointer exactly, followed by a chain
 * of 5 smaller dots that trail behind it like a snake. Over white/peach surfaces or
 * big light text the dots switch to crimson so they stay visible.
 * Only for fine pointers (mouse/trackpad); touch keeps the default.
 * Reduced-motion users get the main dot only.
 */
export function CustomCursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [overText, setOverText] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [onLight, setOnLight] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    let lastTarget: Element | null = null
    let recheck = 0
    let lastCheck = 0
    let lastX = 0
    let lastY = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target as Element | null
      setOverText(!!target?.closest(TEXT_FIELD))
      setHovering(!!target?.closest(INTERACTIVE))
      // Throttled re-check while moving, plus one after hover colour transitions
      // settle (many cards invert white <-> black on hover).
      const now = performance.now()
      lastX = e.clientX
      lastY = e.clientY
      if (now - lastCheck > 80) {
        lastCheck = now
        setOnLight(onLightSurface(lastX, lastY))
      }
      if (target !== lastTarget) {
        lastTarget = target
        window.clearTimeout(recheck)
        recheck = window.setTimeout(() => setOnLight(onLightSurface(lastX, lastY)), 550)
      }
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.clearTimeout(recheck)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const show = visible && !overText

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100]"
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      {!reduce && <Follower x={x} y={y} index={0} onLight={onLight} />}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className={`h-2.5 w-2.5 rounded-full transition-colors duration-200 ${onLight ? 'bg-crimson' : 'bg-peach'}`}
          animate={{ scale: hovering ? 1.8 : pressed ? 0.7 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 26 }}
        />
      </motion.div>
    </motion.div>
  )
}

/** One trailing dot; renders the next follower, which chases this one. */
function Follower({
  x,
  y,
  index,
  onLight,
}: {
  x: MotionValue<number>
  y: MotionValue<number>
  index: number
  onLight: boolean
}) {
  const sx = useSpring(x, FOLLOW_SPRING)
  const sy = useSpring(y, FOLLOW_SPRING)
  const { size, opacity } = FOLLOWERS[index]
  return (
    <>
      {index + 1 < FOLLOWERS.length && <Follower x={sx} y={sy} index={index + 1} onLight={onLight} />}
      <motion.div
        className={`absolute left-0 top-0 rounded-full transition-colors duration-200 ${onLight ? 'bg-crimson' : 'bg-peach'}`}
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', width: size, height: size, opacity }}
      />
    </>
  )
}
