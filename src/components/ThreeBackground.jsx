import React, { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

// Helper for floating motion
function FloatItem({ children, speed = 1, floatIntensity = 1, rotationSpeed = 1, ...props }) {
  const ref = useRef()
  const randomOffset = useMemo(() => Math.random() * 100, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime() * speed + randomOffset
    ref.current.position.y = Math.sin(t) * 0.3 * floatIntensity
    ref.current.rotation.x = Math.sin(t * 0.5) * 0.08 * rotationSpeed
    ref.current.rotation.y = t * 0.03 * rotationSpeed
    ref.current.rotation.z = Math.cos(t * 0.3) * 0.08 * rotationSpeed
  })

  return <group ref={ref} {...props}>{children}</group>
}

// 1. Central Core Geometry: Glowing Icosahedron + Orbiting Torus Rings
function CentralCore() {
  const icosahedronRef = useRef()
  const torusRef = useRef()
  const torusRef2 = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const scrollY = window.scrollY || 0
    const scrollSpeedMultiplier = 1 + scrollY * 0.005

    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.y = t * 0.15 * scrollSpeedMultiplier
      icosahedronRef.current.rotation.x = t * 0.08
    }

    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.25 * scrollSpeedMultiplier
      torusRef.current.rotation.y = t * 0.12
    }

    if (torusRef2.current) {
      torusRef2.current.rotation.y = -t * 0.2 * scrollSpeedMultiplier
      torusRef2.current.rotation.z = t * 0.15
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Central Glass/Wireframe Sphere */}
      <mesh ref={icosahedronRef} castShadow>
        <icosahedronGeometry args={[2.0, 1]} />
        <meshPhysicalMaterial
          color="#111124"
          emissive="#4ade80"
          emissiveIntensity={0.35}
          wireframe={true}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1.0}
        />
      </mesh>

      {/* Inner solid glowing core */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Orbiting Torus Ring 1 */}
      <mesh ref={torusRef}>
        <torusGeometry args={[3.2, 0.015, 16, 100]} />
        <meshBasicMaterial color="#f472b6" transparent opacity={0.5} />
      </mesh>

      {/* Orbiting Torus Ring 2 */}
      <mesh ref={torusRef2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.8, 0.01, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

// 2. 3000+ Particle Field
function ParticleField() {
  const pointsRef = useRef()
  const particleCount = 3000

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const cols = new Float32Array(particleCount * 3)

    // Theme colors: Green (#4ade80), Cyan (#38bdf8), Pink (#f472b6), White (#ffffff)
    const colorOptions = [
      new THREE.Color('#4ade80'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#f472b6'),
      new THREE.Color('#ffffff')
    ]

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a sphere/cloud
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 8 + Math.random() * 12 // distributed between radius 8 and 20

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      // Random color from theme
      const col = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      cols[i * 3] = col.r
      cols[i * 3 + 1] = col.g
      cols[i * 3 + 2] = col.b
    }
    return [pos, cols]
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.02
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.01
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// 3. IoT Nodes & Circuit components floating around
function FloatingCircuitComponents() {
  // We represent them as geometric glowing wireframes representing sensors, camera modules, and boards
  return (
    <group>
      {/* ESP32 Mock Board */}
      <FloatItem position={[-5, 3, -4]} speed={0.9} floatIntensity={1.2} rotationSpeed={0.8}>
        <mesh>
          <boxGeometry args={[1.5, 0.05, 1.0]} />
          <meshPhysicalMaterial color="#08100c" roughness={0.3} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.6, 0.06, 0.6]} />
          <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={0.5} />
        </mesh>
      </FloatItem>


      {/* Arduino Module Mock */}
      <FloatItem position={[-7, -3, -6]} speed={0.8} floatIntensity={1.0} rotationSpeed={1.0}>
        <mesh>
          <boxGeometry args={[1.8, 0.04, 1.2]} />
          <meshPhysicalMaterial color="#051c24" roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh position={[0.4, 0.05, -0.2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
          <meshBasicMaterial color="#f472b6" />
        </mesh>
      </FloatItem>

      {/* Camera Module Mock */}
      <FloatItem position={[5, 4, -3]} speed={1.1} floatIntensity={1.1} rotationSpeed={1.2}>
        <mesh>
          <boxGeometry args={[1.0, 1.0, 0.2]} />
          <meshPhysicalMaterial color="#1a1a1a" roughness={0.5} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.3, 32]} />
          <meshPhysicalMaterial color="#38bdf8" roughness={0.0} metalness={0.5} transmission={0.9} />
        </mesh>
      </FloatItem>
    </group>
  )
}

// Scene Controller: Mouse Parallax + Depth Scroll Response
function SceneController() {
  useFrame((state) => {
    const { pointer, camera } = state
    const scrollY = window.scrollY || 0

    // Parallax interpolation (10% follow speed)
    const targetX = pointer.x * 2.8
    const targetY = pointer.y * 1.8 + 0.5 // slight hover offset

    // Scroll depth response: pull camera away or push forward
    const targetZ = 8.5 + scrollY * 0.003

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.07)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.07)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.07)

    camera.lookAt(0, 0, 0)
  })
  return null
}

function ThreeBackground() {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0.5, 8.5], fov: 65 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneController />

        {/* Ambient base lighting */}
        <ambientLight intensity={0.4} />

        {/* Cinematic Electric Highlights */}
        {/* Cyan spotlight */}
        <pointLight
          position={[6, 6, 6]}
          intensity={3.0}
          color="#38bdf8"
          distance={20}
        />
        {/* Purple spotlight */}
        <pointLight
          position={[-6, -6, 5]}
          intensity={2.5}
          color="#8b5cf6"
          distance={20}
        />
        {/* Rim Pink light */}
        <pointLight
          position={[0, 8, -4]}
          intensity={1.8}
          color="#f472b6"
          distance={15}
        />

        {/* Main scene contents */}
        <ParticleField />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
