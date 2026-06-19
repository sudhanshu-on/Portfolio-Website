import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const signal = '#39ff6a'

function DatabaseVisual() {
  const groupRef = useRef(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.16
  })

  return (
    <group ref={groupRef} rotation={[0.24, 0, 0]}>
      {[-0.72, -0.24, 0.24, 0.72].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[1.45, 1.45, 0.12, 24, 1, true]} />
          <meshBasicMaterial color={signal} wireframe />
        </mesh>
      ))}
    </group>
  )
}

function PaymentVisual() {
  const groupRef = useRef(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, index) => {
      const t = (clock.elapsedTime * 0.34 + index / 4) % 1
      const x = (t - 0.5) * 3.3
      child.position.set(x, Math.sin(t * Math.PI) * 1.1, Math.cos(t * Math.PI) * 0.45)
    })
  })

  return (
    <group ref={groupRef}>
      {[0, 1, 2, 3].map((item) => (
        <mesh key={item}>
          <icosahedronGeometry args={[0.18, 0]} />
          <meshBasicMaterial color={signal} wireframe />
        </mesh>
      ))}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[1.22, 0.01, 3, 48, Math.PI]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>
    </group>
  )
}

function WaveformVisual() {
  const groupRef = useRef(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, index) => {
      const height = 0.35 + Math.abs(Math.sin(clock.elapsedTime * 1.2 + index)) * 1.35
      child.scale.y = height
    })
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: 12 }, (_, index) => (
        <mesh key={index} position={[(index - 5.5) * 0.28, 0, 0]}>
          <boxGeometry args={[0.08, 0.8, 0.08]} />
          <meshBasicMaterial color={signal} wireframe />
        </mesh>
      ))}
    </group>
  )
}

function VisualByType({ type }) {
  if (type === 'database') return <DatabaseVisual />
  if (type === 'payment') return <PaymentVisual />
  return <WaveformVisual />
}

function ProjectVisual({ type, active }) {
  return (
    <motion.div
      className="project-visual-frame"
      initial={{ scale: 0, opacity: 0 }}
      animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <VisualByType type={type} />
      </Canvas>
    </motion.div>
  )
}

export default ProjectVisual
