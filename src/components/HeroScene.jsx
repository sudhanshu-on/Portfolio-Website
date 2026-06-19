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
  const [count] = useState(() => (window.innerWidth < 760 ? 180 : 340))
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = seededOffset(index, 1) * 18
      values[index * 3 + 1] = seededOffset(index, 2) * 12
      values[index * 3 + 2] = seededOffset(index, 3) * 10
    }
    return values
  }, [count])

  useFrame((_, delta) => {
    if (reduced || !pointsRef.current) return
    pointsRef.current.rotation.x += delta * 0.006
    pointsRef.current.rotation.y += delta * 0.01
    pointsRef.current.rotation.z += delta * 0.004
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
        color="#ededed"
        transparent
        opacity={0.22}
        size={0.018}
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
