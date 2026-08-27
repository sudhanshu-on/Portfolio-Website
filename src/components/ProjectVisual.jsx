import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const signal = '#39ff6a'

// Project 1: URL Shortener (ShortenerVisual)
// Node & Connection Mesh representing URL mapping/redirection (Input Node -> Central Encoding Ring -> Output Node)
function ShortenerVisual() {
  const groupRef = useRef(null)

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.25

    const pulse = Math.sin(clock.elapsedTime * 2) * 0.15 + 1
    if (groupRef.current.children[1]) {
      groupRef.current.children[1].scale.setScalar(pulse)
    }
  })

  return (
    <group ref={groupRef}>
      {/* Input node (Long URL) */}
      <mesh position={[-1.4, 0, 0]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Base62 Hash / Encoding Core */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.85, 0.15, 8, 24]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Output node (Short URL Alias) */}
      <mesh position={[1.4, 0, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Data bridge beam */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 3.2, 8]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>
    </group>
  )
}

// Project 2: Real-Time Multi-User Edit Pad (CollaborativeEditVisual)
// Synchronized multi-layer document plane with orbiting user cursor nodes & socket waves
function CollaborativeEditVisual() {
  const groupRef = useRef(null)
  const cursorsRef = useRef(null)

  useFrame(({ clock }) => {
    if (!groupRef.current || !cursorsRef.current) return
    const t = clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.2
    groupRef.current.rotation.x = 0.2 + Math.cos(t * 0.3) * 0.1

    cursorsRef.current.children.forEach((child, index) => {
      const angle = t * (0.8 + index * 0.3) + index * 2.1
      const radius = 1.1 + Math.sin(t * 1.5 + index) * 0.25
      child.position.x = Math.cos(angle) * radius
      child.position.y = Math.sin(angle) * radius * 0.6
      child.position.z = Math.sin(angle * 2) * 0.3
    })
  })

  return (
    <group ref={groupRef}>
      {/* Central Collaborative Canvas / Document Grid */}
      <mesh position={[0, 0, 0]} rotation={[0.4, 0, 0]}>
        <planeGeometry args={[1.9, 2.3, 6, 8]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Secondary document layer (showing real-time sync / diff) */}
      <mesh position={[0.1, 0.1, -0.25]} rotation={[0.4, 0, 0]}>
        <planeGeometry args={[1.9, 2.3, 4, 5]} />
        <meshBasicMaterial color={signal} wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Multi-User Cursors / Presence indicators */}
      <group ref={cursorsRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <tetrahedronGeometry args={[0.16, 0]} />
            <meshBasicMaterial color={signal} wireframe />
          </mesh>
        ))}
      </group>
    </group>
  )
}

// Project 3: Take a Break (BreakReminderVisual)
// Dynamic dual-ring clock & hourglass timer visualization for interval reminders
function BreakReminderVisual() {
  const outerRingRef = useRef(null)
  const innerRingRef = useRef(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.35
      outerRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.15
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = t * 0.6
      innerRingRef.current.rotation.y = Math.cos(t * 0.5) * 0.25
    }
  })

  return (
    <group>
      {/* Outer Dial / Interval Circle */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.25, 0.03, 8, 32]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Inner Hourglass / Break Interval Core */}
      <mesh ref={innerRingRef}>
        <cylinderGeometry args={[0.5, 0.5, 1.1, 3, 2, true]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>

      {/* Pulse indicator at center */}
      <mesh>
        <octahedronGeometry args={[0.22, 0]} />
        <meshBasicMaterial color={signal} wireframe />
      </mesh>
    </group>
  )
}

function VisualByType({ type }) {
  if (type === 'shortener') return <ShortenerVisual />
  if (type === 'editor') return <CollaborativeEditVisual />
  if (type === 'break') return <BreakReminderVisual />
  return <ShortenerVisual />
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
