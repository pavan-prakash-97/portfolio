import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const INTERVAL = 3000 // ms each slide rests before auto-advancing
const GAP = 20 // px, keep in sync with the track's gap

/**
 * Infinite, auto-sliding carousel.
 *
 * - The list is rendered three times; we sit in the middle copy and silently
 *   jump back by one copy after crossing an edge, so it loops seamlessly.
 * - Autoplay is driven by the active dot's CSS progress animation
 *   (`onAnimationEnd` → next), so pausing the animation pauses the timer exactly.
 * - Pauses on hover, keyboard focus, touch, off-screen and reduced-motion.
 */
export function ProjectCarousel<T>({
  items,
  renderItem,
  getKey,
  label,
}: {
  items: T[]
  renderItem: (item: T) => ReactNode
  getKey: (item: T) => string
  label: string
}) {
  const n = items.length
  const isLg = useMediaQuery('(min-width: 1024px)')
  const isMd = useMediaQuery('(min-width: 768px)')
  const perView = Math.min(n, isLg ? 3 : isMd ? 2 : 1)
  const reduced = usePrefersReducedMotion()

  const [index, setIndex] = useState(n) // first item of the middle copy
  const [instant, setInstant] = useState(false)
  const [step, setStep] = useState(0) // bumps on every real move → restarts the progress bar
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const busy = useRef(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)

  const active = ((index % n) + n) % n
  const paused = hovered || focused || !inView || reduced

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Re-enable the transition on the frame after a silent loop jump.
  useEffect(() => {
    if (!instant) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)))
    return () => cancelAnimationFrame(id)
  }, [instant])

  const go = (to: number) => {
    if (busy.current || to === index) return
    busy.current = !reduced
    setIndex(to)
    setStep((v) => v + 1)
    if (reduced) normalise(to)
  }
  const next = () => go(index + 1)
  const prev = () => go(index - 1)
  const goTo = (i: number) => go(n + i)

  function normalise(i: number) {
    if (i >= 2 * n || i < n) {
      setInstant(true)
      setIndex(i >= 2 * n ? i - n : i + n)
    }
  }

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return
    busy.current = false
    normalise(index)
  }

  const slides = [...items, ...items, ...items]
  const slideWidth = `calc((100% - ${(perView - 1) * GAP}px) / ${perView})`
  const trackStyle: CSSProperties = {
    gap: GAP,
    transform: `translate3d(calc(${-index} * (${slideWidth} + ${GAP}px)), 0, 0)`,
    transition: instant || reduced ? 'none' : 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
  }

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
    >
      {/* viewport: vertical padding leaves room for the card hover lift + shadow */}
      <div
        className="-mx-4 -my-10 overflow-hidden px-4 py-10"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
          setHovered(true)
        }}
        onTouchEnd={(e) => {
          const start = touchX.current
          touchX.current = null
          setHovered(false)
          if (start === null) return
          const dx = e.changedTouches[0].clientX - start
          if (Math.abs(dx) > 45) (dx < 0 ? next : prev)()
        }}
      >
        <ul className="flex will-change-transform" style={trackStyle} onTransitionEnd={onTransitionEnd} aria-live={paused ? 'polite' : 'off'}>
          {slides.map((item, i) => {
            const visible = i >= index && i < index + perView
            return (
              <li
                key={`${getKey(item)}-${i}`}
                className="shrink-0"
                style={{ width: slideWidth }}
                aria-hidden={!visible}
                inert={!visible}
                aria-roledescription="slide"
                aria-label={`${(i % n) + 1} of ${n}`}
              >
                {renderItem(item)}
              </li>
            )
          })}
        </ul>
      </div>

      {/* controls */}
      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
          {items.map((item, i) => {
            const on = i === active
            return (
              <button
                key={getKey(item)}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${getKey(item)}`}
                aria-current={on}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
                  on ? 'w-14 bg-jet/35' : 'w-2 bg-paper/40 hover:bg-paper/80'
                }`}
              >
                {on && (
                  <span
                    key={step}
                    className="absolute inset-y-0 left-0 rounded-full bg-paper"
                    style={{
                      width: reduced ? '100%' : undefined,
                      animation: reduced ? 'none' : `carousel-progress ${INTERVAL}ms linear forwards`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                    onAnimationEnd={next}
                  />
                )}
              </button>
            )
          })}
          <span className="ml-3 font-display text-sm tracking-[0.2em] text-paper/70 tabular-nums">
            {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={prev} aria-label="Previous project" className={arrowBtn}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={next} aria-label="Next project" className={arrowBtn}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

const arrowBtn =
  'grid h-12 w-12 place-items-center rounded-full border border-paper/30 bg-jet/25 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-jet'
