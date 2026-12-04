
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function AttackPacket({ trigger, index }) {
  const packetRef = useRef()
  const lastTrigger = useRef(trigger)
  const startTime = useRef(-1)

  const angle = (index / 7) * Math.PI * 2

  const start = useMemo(
    () =>
      new THREE.Vector3(
        Math.cos(angle) * 4.2,
        Math.sin(angle) * 2.8,
        (index % 3 - 1) * 0.8
      ),
    [angle, index]
  )

  const target = useMemo(
    () => new THREE.Vector3(0, 0, 0),
    []
  )

  useFrame((state) => {
    if (!packetRef.current || trigger === 0) return

    if (lastTrigger.current !== trigger) {
      lastTrigger.current = trigger
      startTime.current = state.clock.elapsedTime
    }

    if (startTime.current < 0) return

    const elapsed =
      state.clock.elapsedTime -
      startTime.current -
      index * 0.12

    if (elapsed < 0) {
      packetRef.current.visible = true
      packetRef.current.position.copy(start)
      return
    }

    const duration = 1.8
    const progress = Math.min(elapsed / duration, 1)
    const eased = progress * progress * (3 - 2 * progress)

    packetRef.current.position.lerpVectors(
      start,
      target,
      eased
    )

    const scale =
      0.08 + Math.sin(progress * Math.PI) * 0.07

    packetRef.current.scale.setScalar(scale)
    packetRef.current.visible = progress < 1
  })

  return (
    <mesh ref={packetRef} position={start} visible={trigger > 0}>
      <icosahedronGeometry args={[1, 2]} />

      <meshStandardMaterial
        color="#ff315e"
        emissive="#ff123f"
        emissiveIntensity={5}
        metalness={0.3}
        roughness={0.2}
      />
    </mesh>
  )
}

export default function AttackWave({ trigger = 0 }) {
  return (
    <group>
      {Array.from({ length: 7 }, (_, index) => (
        <AttackPacket
          key={index}
          index={index}
          trigger={trigger}
        />
      ))}
    </group>
  )
}
