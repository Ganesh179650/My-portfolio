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

// 1. Radar Sensor Dome / Glass telemetry probe
function GlassTelemetryProbe({ position, size = 1.2 }) {
  return (
    <FloatGroup position={position} speed={0.8} floatIntensity={1.2} rotationSpeed={0.6}>
      {/* Telemetry Core (Glowing Signal Center) */}
      <mesh castShadow>
        <sphereGeometry args={[size * 0.5, 16, 16]} />
        <meshBasicMaterial color="#FF8A00" />
      </mesh>

      {/* Outer Glass Sphere Dome */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[size, 32, 32]} />
        <meshPhysicalMaterial
          color="#00B4FF"
          roughness={0.05}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.0}
          reflectivity={1.0}
          transmission={0.9}
          ior={1.5}
          thickness={1.5}
        />
      </mesh>

      {/* Machined Metal Antenna Ring */}
      <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]} castShadow>
        <torusGeometry args={[size * 1.5, 0.08, 16, 100]} />
        <meshPhysicalMaterial
          color="#C7CDD5"
          roughness={0.15}
          metalness={0.95}
          clearcoat={0.8}
        />
      </mesh>
    </FloatGroup>
  )
}

// 2. Hardware ESP32 Microcontroller Box (Real FR4 board, gold tracks and metal casing)
function ESP32Chip({ position }) {
  return (
    <FloatGroup position={position} speed={1.2} floatIntensity={0.8} rotationSpeed={1}>
      {/* Main Board Base: Green FR4 Fibreglass Circuit Board */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 0.1, 1.4]} />
        <meshPhysicalMaterial
          color="#043c22"
          roughness={0.4}
          metalness={0.1}
          clearcoat={0.6}
        />
      </mesh>

      {/* Metal RF Shielding Can (Brushed Steel Casing) */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[0.9, 0.12, 0.9]} />
        <meshPhysicalMaterial
          color="#C7CDD5"
          roughness={0.18}
          metalness={0.9}
          clearcoat={0.7}
        />
      </mesh>

      {/* Gold Connectors and Solder Pads */}
      {[-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map((z, idx) => (
        <group key={idx}>
          {/* Left Side Gold Pins */}
          <mesh position={[-1.05, 0, z]}>
            <boxGeometry args={[0.15, 0.06, 0.08]} />
            <meshPhysicalMaterial
              color="#FF8A00"
              roughness={0.1}
              metalness={1.0}
            />
          </mesh>
          {/* Right Side Gold Pins */}
          <mesh position={[1.05, 0, z]}>
            <boxGeometry args={[0.15, 0.06, 0.08]} />
            <meshPhysicalMaterial
              color="#FF8A00"
              roughness={0.1}
              metalness={1.0}
            />
          </mesh>
        </group>
      ))}
    </FloatGroup>
  )
}

// 3. IoT Connected Nodes (Industrial Telemetry Nodes)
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
      {/* Nodes: Signal Green and Electric Blue glowing telemetry glass bulbs */}
      {points.map((pt, idx) => (
        <mesh key={idx} position={pt} castShadow>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshPhysicalMaterial
            color={idx % 2 === 0 ? "#00B4FF" : "#00D26A"}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1.0}
            transmission={0.6}
          />
        </mesh>
      ))}
      {/* Connections (Lines) */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#00B4FF" transparent opacity={0.4} linewidth={2} />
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

        {/* Lights for Industrial Workstation Studio Setup */}
        <ambientLight intensity={0.8} />

        {/* Colorful Spotlights and Rim Highlights */}
        <pointLight
          position={[10, 10, 10]}
          intensity={2.5}
          color="#00B4FF"
          castShadow
        />
        <pointLight
          position={[-10, -5, -5]}
          intensity={1.5}
          color="#FF8A00"
        />
        <directionalLight
          position={[0, 8, 4]}
          intensity={1.5}
          color="#F5F7FA"
          castShadow
        />





        {/* Technical Starfield / Laboratory telemetry points */}
        <Stars radius={100} depth={50} count={400} factor={3} saturation={0.7} fade speed={1} />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
