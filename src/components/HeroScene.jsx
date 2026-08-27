import { Canvas, useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function useScrollProgress() {
  const progress = useRef(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.current = max > 0 ? window.scrollY / max : 0
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return progress
}

function Particles({ reduced }) {
  const pointsRef = useRef(null)
  // Low density count for subtle pixel snowflakes
  const [count] = useState(() => (window.innerWidth < 760 ? 45 : 85))

  const { positions, speeds, offsets } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    const off = new Float32Array(count)

    for (let index = 0; index < count; index += 1) {
      pos[index * 3] = seededOffset(index, 1) * 16
      pos[index * 3 + 1] = seededOffset(index, 2) * 14
      pos[index * 3 + 2] = seededOffset(index, 3) * 8 - 2

      spd[index] = 0.08 + Math.abs(seededOffset(index, 4)) * 0.12
      off[index] = seededOffset(index, 5) * Math.PI * 2
    }
    return { positions: pos, speeds: spd, offsets: off }
  }, [count])

  useFrame(({ clock }, delta) => {
    if (reduced || !pointsRef.current) return
    const attr = pointsRef.current.geometry.attributes.position
    const array = attr.array
    const time = clock.elapsedTime

    for (let i = 0; i < count; i += 1) {
      // Gentle downward snowfall movement
      array[i * 3 + 1] -= delta * speeds[i]
      // Subtle horizontal sway like floating snow
      array[i * 3] += Math.sin(time * 0.8 + offsets[i]) * delta * 0.08

      // Wrap back to top when falling below threshold
      if (array[i * 3 + 1] < -7) {
        array[i * 3 + 1] = 7
        array[i * 3] = seededOffset(i, time) * 16
      }
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        transparent
        opacity={0.38}
        size={0.035}
        sizeAttenuation
      />
    </points>
  )
}

function seededOffset(index, axis) {
  const value = Math.sin((index + 1) * (axis * 12.9898)) * 43758.5453
  return value - Math.floor(value) - 0.5
}

function SignatureObject({ reduced }) {
  const meshRef = useRef(null)
  const scrollProgress = useScrollProgress()

  useFrame((_, delta) => {
    if (!meshRef.current) return

    const progress = scrollProgress.current
    meshRef.current.rotation.x = progress * Math.PI * 1.15
    if (!reduced) {
      meshRef.current.rotation.y += delta * 0.18
    }

    const scale = 1 + Math.sin(progress * Math.PI) * 0.3
    meshRef.current.scale.setScalar(scale)
  })

  return (
    <mesh ref={meshRef} position={[2.6, 0, -1]}>
      <icosahedronGeometry args={[1.9, 0]} />
      <meshBasicMaterial color="#39ff6a" transparent opacity={0} />
      <Edges color="#39ff6a" threshold={1} />
    </mesh>
  )
}

function HeroScene() {
  const reduced = useReducedMotion()

  return (
    <div className="scene-layer" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 46 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0a0a0a']} />
        <Particles reduced={reduced} />
        <SignatureObject reduced={reduced} />
      </Canvas>
    </div>
  )
}

export default HeroScene
