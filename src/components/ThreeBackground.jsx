import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

// Helper for floating motion
function FloatGroup({ children, speed = 1, floatIntensity = 1, rotationSpeed = 1, ...props }) {
  const groupRef = useRef()
  const randomOffset = useMemo(() => Math.random() * 100, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime() * speed + randomOffset
    groupRef.current.position.y = Math.sin(t) * 0.4 * floatIntensity
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.1 * rotationSpeed
    groupRef.current.rotation.y = t * 0.05 * rotationSpeed
    groupRef.current.rotation.z = Math.cos(t * 0.3) * 0.1 * rotationSpeed
  })

  return <group ref={groupRef} {...props}>{children}</group>
}

// 1. Clay Planet (Sphere with torus ring)
function ClayPlanet({ position, color, size = 1.2 }) {
  return (
    <FloatGroup position={position} speed={0.8} floatIntensity={1.2} rotationSpeed={0.6}>
      {/* Planet Body */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[size, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
          reflectivity={0.4}
          transmission={0.1}
        />
      </mesh>
      {/* Planet Ring */}
      <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[size * 1.6, 0.12, 16, 100]} />
        <meshPhysicalMaterial
          color="#00d9ff"
          roughness={0.8}
          metalness={0.0}
          clearcoat={0.2}
        />
      </mesh>
    </FloatGroup>
  )
}

// 2. Toy ESP32 Microcontroller Box
function ESP32Chip({ position }) {
  return (
    <FloatGroup position={position} speed={1.2} floatIntensity={0.8} rotationSpeed={1}>
      {/* Main Board */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 0.2, 1.4]} />
        <meshPhysicalMaterial
          color="#1b2745"
          roughness={0.8}
          metalness={0.1}
          clearcoat={0.2}
        />
      </mesh>
      {/* Metal Shield (silver/cyan clay) */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.9, 0.12, 0.9]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          roughness={0.5}
          metalness={0.4}
          clearcoat={0.6}
        />
      </mesh>
      {/* Small Pins on sides (gold/yellow clay beads) */}
      {[-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map((z, idx) => (
        <group key={idx}>
          {/* Left Pins */}
          <mesh position={[-1.05, 0, z]}>
            <boxGeometry args={[0.15, 0.1, 0.1]} />
            <meshPhysicalMaterial color="#f59e0b" roughness={0.6} />
          </mesh>
          {/* Right Pins */}
          <mesh position={[1.05, 0, z]}>
            <boxGeometry args={[0.15, 0.1, 0.1]} />
            <meshPhysicalMaterial color="#f59e0b" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </FloatGroup>
  )
}

// 3. IoT Connected Nodes
function ConnectedNodes({ position }) {
  const count = 5
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i < count; i++) {
      pts.push(new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4
      ))
    }
    return pts
  }, [])

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    <FloatGroup position={position} speed={0.6} floatIntensity={1.5} rotationSpeed={0.4}>
      {/* Nodes */}
      {points.map((pt, idx) => (
        <mesh key={idx} position={pt} castShadow>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshPhysicalMaterial
            color={idx % 2 === 0 ? "#00d9ff" : "#7c3aed"}
            roughness={0.7}
            clearcoat={0.3}
          />
        </mesh>
      ))}
      {/* Connections (Lines) */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.3} linewidth={2} />
      </line>
    </FloatGroup>
  )
}

// Scene Controller handles camera movement and mouse parallax
function SceneController() {
  useFrame((state) => {
    const { pointer, camera } = state
    // Parallax interpolation
    const targetX = pointer.x * 2.5
    const targetY = pointer.y * 1.5 + 1 // slight lift
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05)
    camera.lookAt(0, 0, 0)
  })
  return null
}

function ThreeBackground() {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 1, 9], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        <SceneController />
        
        {/* Lights for Soft Clay Look */}
        <ambientLight intensity={1.5} />
        
        {/* Colorful Key Lights */}
        <pointLight
          position={[10, 10, 10]}
          intensity={1.8}
          color="#00d9ff"
          castShadow
        />
        <pointLight
          position={[-10, -5, -5]}
          intensity={1.2}
          color="#7c3aed"
        />
        <directionalLight
          position={[0, 8, 4]}
          intensity={1.0}
          color="#ffffff"
        />

        {/* Floating Clay Artifacts */}
        <ClayPlanet position={[-4.5, 2, -3]} color="#7c3aed" size={1.1} />
        <ClayPlanet position={[5, -1.8, -4]} color="#ff007f" size={0.9} />
        
        {/* Central Left IoT Chip */}
        <ESP32Chip position={[-3.8, -1.8, -1]} />
        
        {/* Floating Connected Nodes Group */}
        <ConnectedNodes position={[4, 2, -2]} />

        {/* Small Ambient Stars / Particles in background */}
        <Stars radius={100} depth={50} count={600} factor={4} saturation={0.5} fade speed={1.5} />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
