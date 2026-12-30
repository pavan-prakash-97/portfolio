import { Environment, Float, Lightformer, PerformanceMonitor, useTexture } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/** Portrait box, in CSS px, relative to the canvas element. */
export interface PortraitRect {
  x: number
  y: number
  w: number
  h: number
}

interface SceneProps {
  portraitUrl: string
  rect: PortraitRect
  active: boolean
  reducedMotion: boolean
  compact: boolean
}

const JET = '#050202'
const CRIMSON = '#B8201B'
const PEACH = '#FCE1D6'
const ROSE = '#C75852'

/* Window-level pointer, normalised to [-1, 1]. The canvas itself ignores pointer events. */
const pointer = { x: 0, y: 0 }
function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

/** Converts the measured portrait box into world units on the z = 0 plane. */
function usePortraitWorld(rect: PortraitRect) {
  const size = useThree((s) => s.size)
  const viewport = useThree((s) => s.viewport)
  return useMemo(() => {
    const k = viewport.width / size.width
    return {
      cx: (rect.x + rect.w / 2 - size.width / 2) * k,
      cy: -(rect.y + rect.h / 2 - size.height / 2) * k,
      w: rect.w * k,
      h: rect.h * k,
    }
  }, [rect, size.width, size.height, viewport.width])
}

/**
 * Depth-only copy of the portrait cut-out: it draws no colour but writes depth,
 * so any 3D object passing *behind* it is hidden and the real <img> shows through.
 */
function PortraitOccluder({ url, world }: { url: string; world: ReturnType<typeof usePortraitWorld> }) {
  const texture = useTexture(url)
  return (
    <mesh position={[world.cx, world.cy, 0]} renderOrder={-1}>
      <planeGeometry args={[world.w, world.h]} />
      <meshBasicMaterial map={texture} alphaTest={0.5} colorWrite={false} />
    </mesh>
  )
}

function Dust({ count, spread }: { count: number; spread: [number, number, number] }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    // Deterministic PRNG (mulberry32) keeps the field stable across re-renders.
    let seed = 1985
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * spread[0]
      arr[i * 3 + 1] = (rand() - 0.5) * spread[1]
      arr[i * 3 + 2] = (rand() - 0.5) * spread[2]
    }
    return arr
  }, [count, spread])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.025
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={PEACH} size={0.035} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  )
}

function Rig({ rect, portraitUrl, reducedMotion, compact }: Omit<SceneProps, 'active'>) {
  usePointer()
  const world = usePortraitWorld(rect)
  const rig = useRef<THREE.Group>(null)

  // Everything is sized relative to the portrait height so it scales with the layout.
  const viewportWidth = useThree((s) => s.viewport.width)
  // Spread shrinks on narrow stages so nothing clips the canvas edge.
  const unit = world.h * Math.min(1, (viewportWidth * 0.4) / (world.h * 0.52))

  useFrame((_, dt) => {
    const g = rig.current
    if (!g) return
    // Smooth, frame-rate independent easing toward the pointer.
    const ease = 1 - Math.pow(0.0015, dt)
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.22, ease)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.05, ease)
  })

  // Floating elements are grouped around the figure's waist.
  const center: [number, number, number] = [world.cx, world.cy - world.h * 0.04, 0]

  return (
    <>
      <PortraitOccluder url={portraitUrl} world={world} />

      <group ref={rig} position={center}>
        {/* Floating faceted shards */}
        <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh position={[-unit * 0.46, unit * 0.2, -unit * 0.15]}>
            <icosahedronGeometry args={[unit * 0.045, 0]} />
            <meshStandardMaterial color={JET} metalness={0.9} roughness={0.3} flatShading />
          </mesh>
        </Float>
        <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={1.6} floatIntensity={1}>
          <mesh position={[-unit * 0.42, -unit * 0.4, unit * 0.1]}>
            <octahedronGeometry args={[unit * 0.04, 0]} />
            <meshBasicMaterial color="#ffffff" wireframe />
          </mesh>
        </Float>
        <Float speed={reducedMotion ? 0 : 2} rotationIntensity={1} floatIntensity={1.8}>
          <mesh position={[unit * 0.44, unit * 0.3, -unit * 0.2]}>
            <torusGeometry args={[unit * 0.03, unit * 0.01, 16, 48]} />
            <meshStandardMaterial color={PEACH} metalness={1} roughness={0.2} />
          </mesh>
        </Float>

        <Dust count={compact ? 180 : 420} spread={[unit * 1.6, unit * 1.3, unit * 0.9]} />
      </group>
    </>
  )
}

export default function HeroScene({ portraitUrl, rect, active, reducedMotion, compact }: SceneProps) {
  const [dpr, setDpr] = useState(compact ? 1.25 : 1.75)

  return (
    <Canvas
      className="!pointer-events-none"
      frameloop={!active ? 'never' : reducedMotion ? 'demand' : 'always'}
      dpr={[1, dpr]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 30, position: [0, 0, 14], near: 0.1, far: 60 }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 6, 6]} intensity={2.2} />
      <pointLight position={[3, -2, -3]} intensity={30} color={ROSE} />
      <Suspense fallback={null}>
        <Rig rect={rect} portraitUrl={portraitUrl} reducedMotion={reducedMotion} compact={compact} />
      </Suspense>
      {/* Studio reflections built from light panels — no HDR download needed */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5} color="#ffffff" position={[-6, 5, 6]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={2} color={PEACH} position={[6, -2, 4]} scale={[4, 10, 1]} />
        <Lightformer form="ring" intensity={4} color={CRIMSON} position={[0, 0, -8]} scale={10} />
        <Lightformer form="rect" intensity={3} color={CRIMSON} position={[0, -8, 0]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} />
      </Environment>
    </Canvas>
  )
}
