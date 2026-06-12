import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Simple custom float controller for geometric shapes
function FloatingShape({ geometry, position, scale, rotationSpeed, floatSpeed, color }) {
  const meshRef = useRef()
  const randomOffset = useMemo(() => Math.random() * 100, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    
    // Smooth organic floating using sin/cos combinations
    meshRef.current.position.y = position[1] + Math.sin(t * floatSpeed + randomOffset) * 0.4
    meshRef.current.position.x = position[0] + Math.cos(t * floatSpeed * 0.7 + randomOffset) * 0.2
    
    // Continuous rotation
    meshRef.current.rotation.x += rotationSpeed[0]
    meshRef.current.rotation.y += rotationSpeed[1]
    meshRef.current.rotation.z += rotationSpeed[2]
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale} geometry={geometry}>
      <meshPhysicalMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.3}
        wireframe={Math.random() > 0.5}
      />
    </mesh>
  )
}

// Particle System with floating dots and twinkling effect
function TwinklingParticles({ count = 800 }) {
  const pointsRef = useRef()
  
  const [positions, opacities, sizes, steps] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const opac = new Float32Array(count)
    const sz = new Float32Array(count)
    const stp = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Spread positions in a wide box
      pos[i * 3] = (Math.random() - 0.5) * 25
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15

      opac[i] = Math.random()
      sz[i] = 0.05 + Math.random() * 0.12
      stp[i] = 0.01 + Math.random() * 0.03
    }
    return [pos, opac, sz, stp]
  }, [count])

  // Custom reference to update attributes
  const opacityAttrRef = useRef()

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()

    // Slow drift of the entire particle field
    pointsRef.current.rotation.y = t * 0.015
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.01

    // Update twinkling opacities in buffer attribute
    if (opacityAttrRef.current) {
      const arr = opacityAttrRef.current.array
      for (let i = 0; i < count; i++) {
        // Pulse opacity using sine waves
        arr[i] = 0.2 + Math.abs(Math.sin(t * steps[i] * 10 + i)) * 0.8
      }
      opacityAttrRef.current.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          ref={opacityAttrRef}
          attach="attributes-opacity"
          args={[opacities, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        sizeAttenuation={true}
        color="#b58edb"
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Mouse Parallax Controller
function ParallaxCamera() {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5
      mouse.current.y = (e.clientY / window.innerHeight) - 0.5
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    // Smooth transition towards mouse offset
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 3, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -mouse.current.y * 3 + 0.5, 0.05)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function ThreeBackground() {
  // Check if screen is mobile to reduce resource usage
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const particleCount = isMobile ? 300 : 900

  // Pre-generate geometries to share
  const cubeGeom = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const tetraGeom = useMemo(() => new THREE.ConeGeometry(0.8, 1.2, 4), [])
  const icoGeom = useMemo(() => new THREE.IcosahedronGeometry(1, 0), [])

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none">
      {/* Layer 1: Base Animated Gradient Style */}
      <div 
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background: 'radial-gradient(circle at 50% 50%, var(--gradient-mid) 0%, var(--gradient-start) 60%, var(--gradient-end) 100%)',
          opacity: 0.95
        }}
      />

      {/* Layer 2 & 3: 3D Canvas with Geometric Shapes & Twinkling Particles */}
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ParallaxCamera />
        <ambientLight intensity={0.2} />
        
        {/* Colorful Point Lights for highlights */}
        <pointLight position={[8, 8, 8]} intensity={2.5} color="#7c3aed" />
        <pointLight position={[-8, -8, 5]} intensity={2.0} color="#3d1a5f" />
        <pointLight position={[0, 4, -4]} intensity={1.5} color="#9f5de8" />

        {/* Floating Shapes */}
        {!isMobile && (
          <group>
            {/* Cubes */}
            <FloatingShape
              geometry={cubeGeom}
              position={[-4, 2.5, -2]}
              scale={[1.2, 1.2, 1.2]}
              rotationSpeed={[0.005, 0.008, 0.003]}
              floatSpeed={0.5}
              color="#7c3aed"
            />
            <FloatingShape
              geometry={cubeGeom}
              position={[5, -2, -3]}
              scale={[1.4, 1.4, 1.4]}
              rotationSpeed={[0.004, 0.003, 0.006]}
              floatSpeed={0.4}
              color="#9f5de8"
            />

            {/* Pyramids / Cones */}
            <FloatingShape
              geometry={tetraGeom}
              position={[3.5, 3, -1]}
              scale={[1.3, 1.3, 1.3]}
              rotationSpeed={[0.007, 0.004, 0.002]}
              floatSpeed={0.6}
              color="#b58edb"
            />
            <FloatingShape
              geometry={tetraGeom}
              position={[-5, -2.5, -2]}
              scale={[1.1, 1.1, 1.1]}
              rotationSpeed={[0.006, 0.008, 0.005]}
              floatSpeed={0.7}
              color="#7c3aed"
            />

            {/* Icosahedrons */}
            <FloatingShape
              geometry={icoGeom}
              position={[0, -3.5, -1]}
              scale={[1.2, 1.2, 1.2]}
              rotationSpeed={[0.008, 0.005, 0.008]}
              floatSpeed={0.4}
              color="#9f5de8"
            />
          </group>
        )}

        {/* Twinkling Particles */}
        <TwinklingParticles count={particleCount} />
      </Canvas>

      {/* Layer 4: Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-vignette pointer-events-none" />
    </div>
  )
}

export default ThreeBackground
