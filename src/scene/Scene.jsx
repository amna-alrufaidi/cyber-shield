import ShieldEffect from '../simulation/ShieldEffect'
import AttackWave from '../simulation/AttackWave'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Stars,
  Float,
  Sparkles,
} from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
  Vignette,
} from '@react-three/postprocessing'
import { Suspense } from 'react'
import CyberCore from './CyberCore'

function Environment() {
  return (
    <>
      {/* Deep space background */}
      <color attach="background" args={['#020611']} />
      <fog attach="fog" args={['#020611', 9, 22]} />

      {/* Cinematic lighting */}
      <ambientLight intensity={0.35} color="#5577ff" />

      <pointLight
        position={[4, 3, 4]}
        intensity={35}
        color="#16cfff"
        distance={12}
      />

      <pointLight
        position={[-4, -2, 2]}
        intensity={28}
        color="#713cff"
        distance={12}
      />

      <pointLight
        position={[0, 4, -4]}
        intensity={20}
        color="#ffffff"
        distance={10}
      />

      {/* Deep space stars */}
      <Stars
        radius={90}
        depth={55}
        count={2500}
        factor={4}
        saturation={0.8}
        fade
        speed={0.5}
      />

      {/* Floating energy particles */}
      <Float
        speed={1.5}
        rotationIntensity={0.15}
        floatIntensity={0.35}
      >
        <Sparkles
          count={180}
          scale={8}
          size={3}
          speed={0.4}
          opacity={0.65}
          color="#40dfff"
        />
      </Float>

      {/* Digital floor grid */}
      <gridHelper
        args={[40, 40, '#123d72', '#08152d']}
        position={[0, -2.8, 0]}
      />
    </>
  )
}

export default function Scene({ attackTrigger = 0 }){
  return (
    <div className="scene-canvas">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <Environment />

          <CyberCore />
          <AttackWave trigger={attackTrigger} />
          <ShieldEffect trigger={attackTrigger} />

          {/* Interactive camera */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={4}
            maxDistance={11}
            autoRotate
            autoRotateSpeed={0.35}
            enableDamping
            dampingFactor={0.05}
          />

          {/* Cinematic post processing */}
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={1.5}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
              mipmapBlur
            />

            <Vignette
              eskil={false}
              offset={0.15}
              darkness={0.8}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
