import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function FloatingSphere({ position, color, size, speed }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[size, 1]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.1}
          distort={0.4}
          speed={2}
          roughness={0.5}
        />
      </mesh>
    </Float>
  )
}

function FloatingTorus({ position, color, size, speed }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.2
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[size, size * 0.3, 16, 32]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.06}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function Particles({ count = 100 }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    return positions
  }, [count])

  const pointsRef = useRef()
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.2} color="#8b5cf6" />
      
      {/* Electric blue spheres */}
      <FloatingSphere position={[-8, 5, -5]} color="#00d4ff" size={2} speed={1.5} />
      <FloatingSphere position={[6, 8, -10]} color="#00d4ff" size={2.5} speed={0.8} />
      
      {/* Purple spheres */}
      <FloatingSphere position={[10, -3, -8]} color="#8b5cf6" size={3} speed={1} />
      <FloatingSphere position={[-5, -8, -3]} color="#8b5cf6" size={1.5} speed={2} />
      
      {/* Pink spheres */}
      <FloatingSphere position={[3, 6, -7]} color="#ec4899" size={1.8} speed={1.3} />
      <FloatingSphere position={[-12, 2, -6]} color="#ec4899" size={2.2} speed={0.9} />
      
      {/* Torus shapes */}
      <FloatingTorus position={[8, 4, -6]} color="#00d4ff" size={1.5} speed={1.2} />
      <FloatingTorus position={[-10, -5, -8]} color="#8b5cf6" size={2} speed={0.9} />
      <FloatingTorus position={[0, -10, -5]} color="#ec4899" size={1.8} speed={1.1} />
      
      <Particles count={100} />
    </>
  )
}

export default function FloatingShapes() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 60 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  )
}
