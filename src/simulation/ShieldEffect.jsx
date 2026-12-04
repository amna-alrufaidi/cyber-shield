
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ShieldEffect({ trigger = 0 }) {
  const shieldRef = useRef()
  const ringRef = useRef()
  const lightRef = useRef()

  const lastTrigger = useRef(trigger)
  const impactTime = useRef(-10)

  useFrame((state) => {
    const time = state.clock.elapsedTime

    // Detect a new attack
    if (lastTrigger.current !== trigger) {
      lastTrigger.current = trigger
      impactTime.current = time
    }

    // Continuous shield breathing
    if (shieldRef.current) {
      const pulse = 1 + Math.sin(time * 2) * 0.012
      shieldRef.current.scale.setScalar(pulse)
    }

    const elapsed = time - impactTime.current
    const active = elapsed >= 0 && elapsed < 1.2

    if (ringRef.current) {
      ringRef.current.visible = active

      if (active) {
        const progress = elapsed / 1.2
        const scale = 1 + progress * 1.1

        ringRef.current.scale.setScalar(scale)
        ringRef.current.material.opacity = 1 - progress
      }
    }

    if (lightRef.current) {
      lightRef.current.intensity = active
        ? 12 * (1 - elapsed / 1.2)
        : 0
    }
  })

  return (
    <group>
      {/* Permanent transparent shield */}
      <mesh ref={shieldRef}>
        <sphereGeometry args={[1.36, 64, 64]} />
        <meshBasicMaterial
          color="#35eaff"
          transparent
          opacity={0.075}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Shield wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.37, 3]} />
        <meshBasicMaterial
          color="#38dfff"
          wireframe
          transparent
          opacity={0.17}
        />
      </mesh>

      {/* Impact shockwave */}
      <mesh ref={ringRef} visible={false}>
        <torusGeometry args={[1.35, 0.035, 12, 96]} />
        <meshBasicMaterial
          color="#65f5ff"
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Impact light */}
      <pointLight
        ref={lightRef}
        color="#35eaff"
        intensity={0}
        distance={7}
      />
    </group>
  )
}
