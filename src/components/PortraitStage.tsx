import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import portrait from '../assets/portrait-hero.webp'
import { heroBadges, profile, stageTagline } from '../data/portfolioData'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import type { PortraitRect } from './three/HeroScene'
import { TechIcon } from './ui/TechIcon'

const HeroScene = lazy(() => import('./three/HeroScene'))

const ease = [0.22, 1, 0.36, 1] as const

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const badgePositions = [
  'left-[2%] top-[22%]',
  'right-[0%] top-[14%]',
  'left-[0%] bottom-[30%]',
  'right-[2%] bottom-[22%]',
]

function GlassBadge({
  label,
  icon,
  index,
  mx,
  my,
}: (typeof heroBadges)[number] & { index: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const depth = (index % 2 === 0 ? 1 : -1) * (14 + index * 6)
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div style={{ x, y }} className={`absolute z-20 ${badgePositions[index]}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        viewport={{ once: true }}
        transition={{
          opacity: { delay: 0.4 + index * 0.12, duration: 0.5 },
          scale: { delay: 0.4 + index * 0.12, type: 'spring', stiffness: 260, damping: 18 },
          y: { duration: 4 + index * 0.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 },
        }}
        className="glass flex items-center gap-2 rounded-2xl px-3 py-2 shadow-card sm:px-4 sm:py-2.5"
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-paper text-jet">
          <TechIcon name={icon} className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold tracking-wide text-paper sm:text-sm">{label}</span>
      </motion.div>
    </motion.div>
  )
}

/**
 * Full-body portrait wrapped in the floating 3D elements + floating glass badges.
 * The WebGL scene only mounts once the stage is near the viewport and pauses when it leaves.
 */
export function PortraitStage({ className = '' }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [rect, setRect] = useState<PortraitRect | null>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const [webgl] = useState(supportsWebGL)

  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 20 })
  const my = useSpring(myRaw, { stiffness: 60, damping: 20 })
  const bgX = useTransform(mx, (v) => v * -30)

  useEffect(() => {
    if (reducedMotion) return
    const onMove = (e: PointerEvent) => {
      mxRaw.set((e.clientX / window.innerWidth) * 2 - 1)
      myRaw.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mxRaw, myRaw, reducedMotion])

  // Measure the portrait relative to the 3D stage so the depth occluder lines up exactly.
  useLayoutEffect(() => {
    const stage = stageRef.current
    const img = imgRef.current
    if (!stage || !img) return
    const measure = () => {
      // offset* ignores transforms, so the entrance animation doesn't skew the measurement.
      if (!img.offsetWidth) return
      setRect({ x: img.offsetLeft, y: img.offsetTop, w: img.offsetWidth, h: img.offsetHeight })
    }
    measure()
    img.addEventListener('load', measure)
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    ro.observe(img)
    return () => {
      ro.disconnect()
      img.removeEventListener('load', measure)
    }
  }, [])

  // Mount the scene a little before it scrolls in; run the render loop only while visible.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px 0px' })
    const viewIo = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 })
    nearIo.observe(el)
    viewIo.observe(el)
    return () => {
      nearIo.disconnect()
      viewIo.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {/* Tonal disc + hairline rings */}
      <div aria-hidden className="absolute left-1/2 top-[10%] aspect-square w-[78%] max-w-[560px] -translate-x-1/2">
        <div className="absolute inset-0 rounded-full bg-rose/40 shadow-[inset_0_-40px_80px_rgba(5,2,2,0.35)]" />
        <div className="absolute -inset-[8%] rounded-full border border-peach/25" />
        <div className="absolute -inset-[18%] rounded-full border border-jet/25" />
      </div>

      {/* Oversized "PK" monogram — sits above the disc so it reads clearly behind the figure */}
      <motion.div
        aria-hidden
        style={{ x: bgX }}
        className="display text-stroke-peach pointer-events-none absolute inset-x-0 -top-[4%] select-none text-center text-[52vw] leading-none tracking-[0.02em] sm:text-[38vw] lg:text-[min(25vw,26rem)]"
      >
        PK
      </motion.div>

      {/* The 3D stage covers the whole column; the portrait sits inside it */}
      <div ref={stageRef} className="absolute -inset-x-4 inset-y-0 sm:-inset-x-10">
        <motion.img
          ref={imgRef}
          src={portrait}
          alt={`Full-length illustrated portrait of ${profile.name}`}
          width={955}
          height={1448}
          loading="lazy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease }}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto h-[96%] w-auto max-w-none select-none [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)] drop-shadow-[0_30px_40px_rgba(5,2,2,0.45)]"
          draggable={false}
        />
        {webgl && near && rect && (
          <div className="absolute inset-0 z-[15]">
            <Suspense fallback={null}>
              <HeroScene
                portraitUrl={portrait}
                rect={rect}
                active={inView}
                reducedMotion={reducedMotion}
                compact={!isDesktop}
              />
            </Suspense>
          </div>
        )}
      </div>

      {heroBadges.map((b, i) => (
        <GlassBadge key={b.label} {...b} index={i} mx={mx} my={my} />
      ))}

      {/* Vertical keyword rail */}
      <div className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
        <span className="h-16 w-px bg-paper/40" />
        {stageTagline.map((w) => (
          <span key={w} className="text-[10px] font-semibold tracking-[0.35em] text-paper/80 uppercase [writing-mode:vertical-rl]">
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
