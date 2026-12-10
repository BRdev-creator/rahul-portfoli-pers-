import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useMediaQuery } from '../hooks/useMediaQuery'

function Sculpture({ reducedMotion, mobile }) {
  const group = useRef()
  const core = useRef()
  const outerRing = useRef()
  const innerRing = useRef()

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.28,
      0.035
    )

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.15,
      0.035
    )

    core.current.rotation.x += delta * 0.09
    core.current.rotation.y += delta * 0.13
    outerRing.current.rotation.z -= delta * 0.05
    innerRing.current.rotation.x += delta * 0.065
  })

  return (
    <group ref={group} scale={mobile ? 0.78 : 1}>
      <Float
        speed={reducedMotion ? 0 : 1.25}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.38}
      >
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1.25, mobile ? 3 : 5]} />
          <MeshDistortMaterial
            color="#b99a62"
            roughness={0.28}
            metalness={0.88}
            distort={reducedMotion ? 0 : 0.22}
            speed={1.4}
          />
        </mesh>

        <mesh ref={outerRing} rotation={[1.1, 0.2, 0.25]}>
          <torusGeometry args={[1.88, 0.026, 12, mobile ? 80 : 140]} />
          <meshStandardMaterial
            color="#f0dfbd"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={innerRing} rotation={[0.2, 0.9, 1.1]}>
          <torusGeometry args={[1.58, 0.018, 12, mobile ? 70 : 120]} />
          <meshStandardMaterial
            color="#786849"
            metalness={0.85}
            roughness={0.26}
          />
        </mesh>

        <mesh rotation={[0.75, 0.3, 0.2]}>
          <torusKnotGeometry
            args={[1.48, 0.013, mobile ? 90 : 160, 8, 2, 3]}
          />
          <meshBasicMaterial
            color="#d8bd87"
            transparent
            opacity={0.48}
          />
        </mesh>
      </Float>
    </group>
  )
}

function Particles({ mobile, reducedMotion }) {
  const points = useRef()
  const count = mobile ? 140 : 320

  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + Math.random() * 4.5
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 7

      values[i * 3] = Math.cos(angle) * radius
      values[i * 3 + 1] = height
      values[i * 3 + 2] = Math.sin(angle) * radius
    }

    return values
  }, [count])

  useFrame((_, delta) => {
    if (points.current && !reducedMotion) {
      points.current.rotation.y += delta * 0.012
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#d8bd87"
        size={mobile ? 0.018 : 0.024}
        transparent
        opacity={0.44}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Scene({ mobile, reducedMotion }) {
  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight
        position={[4, 5, 6]}
        intensity={3.4}
        color="#f7e4bd"
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={35}
        distance={9}
        color="#8c7040"
      />
      <spotLight
        position={[0, 6, -2]}
        intensity={45}
        angle={0.5}
        penumbra={1}
        color="#fff3d8"
      />

      <Particles mobile={mobile} reducedMotion={reducedMotion} />
      <Sculpture mobile={mobile} reducedMotion={reducedMotion} />
    </>
  )
}

export default function HeroScene() {
  const mobile = useMediaQuery('(max-width: 760px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.65]}
        camera={{
          position: mobile ? [0, 0, 7.2] : [0, 0, 6.2],
          fov: mobile ? 47 : 42
        }}
        gl={{
          antialias: !mobile,
          alpha: true,
          powerPreference: 'high-performance'
        }}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <Scene mobile={mobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
