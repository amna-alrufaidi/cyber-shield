
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function EnergyParticles({ count = 1200 }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      data[i * 3 + 2] = radius * Math.cos(phi)
    }

    return data
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.035
    pointsRef.current.rotation.x += delta * 0.012
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#36eaff"
        size={0.025}
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function OrbitRing({ radius, rotation, speed, color, tube = 0.012 }) {
  const ringRef = useRef()

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed
    }
  })

  return (
    <mesh ref={ringRef} rotation={rotation}>
      <torusGeometry args={[radius, tube, 12, 160]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.5}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

export default function CyberCore() {
  const coreRef = useRef()
  const wireRef = useRef()
  const innerRef = useRef()

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.12
      coreRef.current.rotation.x += delta * 0.035
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.08
      wireRef.current.rotation.z += delta * 0.04
    }

    if (innerRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.035
      innerRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group>
      {/* Central energy sphere */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.85, 64, 64]} />
        <meshPhysicalMaterial
          color="#062d55"
          emissive="#087bff"
          emissiveIntensity={1.5}
          metalness={0.8}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Outer digital wireframe */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.12, 3]} />
        <meshBasicMaterial
          color="#45eaff"
          wireframe
          transparent
          opacity={0.48}
        />
      </mesh>

      {/* Energy shell */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshBasicMaterial
          color="#633cff"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Orbital rings */}
      <OrbitRing
        radius={1.65}
        rotation={[0.8, 0.3, 0.2]}
        speed={0.25}
        color="#27dfff"
      />

      <OrbitRing
        radius={1.9}
        rotation={[1.3, 0.8, 0.5]}
        speed={-0.18}
        color="#8b5cff"
      />

      <OrbitRing
        radius={2.15}
        rotation={[0.3, 1.1, 0.8]}
        speed={0.14}
        color="#18aaff"
      />

      {/* Floating particles */}
      <EnergyParticles />
    </group>
  )
}
