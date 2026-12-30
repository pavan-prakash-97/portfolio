import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { useCanHover } from '../../hooks/useMediaQuery'

/**
 * Pointer-reactive 3D tilt with a soft glare highlight.
 * Uses motion values only (no React re-renders) so it stays at 60fps.
 */
export function TiltCard({
  children,
  className = '',
  max = 10,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const canHover = useCanHover()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 220, damping: 22, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring)
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(184,32,27,0.10), transparent 45%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className="h-full [perspective:1100px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={canHover ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        whileHover={canHover ? { y: -6 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className={`group relative h-full will-change-transform ${className}`}
      >
        {children}
        {canHover && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare }}
          />
        )}
      </motion.div>
    </div>
  )
}
