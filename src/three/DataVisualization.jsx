import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Line } from '@react-three/drei'
import * as THREE from 'three'

function DataNode({ position, color, size = 0.3 }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

function ConnectionLine({ start, end, color }) {
  const points = useMemo(() => [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end)
  ], [start, end])

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
      transparent
      opacity={0.2}
    />
  )
}

function DataNetwork() {
  const groupRef = useRef()
  
  // Nodes with cool neon colors
  const nodes = useMemo(() => [
    { pos: [0, 0, 0], color: '#00d4ff', size: 0.5 },      // Center - Electric blue
    { pos: [2, 1, -1], color: '#8b5cf6', size: 0.3 },     // Purple
    { pos: [-2, 0.5, 0.5], color: '#ec4899', size: 0.35 }, // Pink
    { pos: [1.5, -1.5, 0.5], color: '#00d4ff', size: 0.25 },
    { pos: [-1, 2, -0.5], color: '#8b5cf6', size: 0.4 },
    { pos: [0.5, -2, -1], color: '#ec4899', size: 0.3 },
    { pos: [-2.5, -1, 1], color: '#00d4ff', size: 0.35 },
    { pos: [2.5, 0, 1], color: '#8b5cf6', size: 0.28 },
    { pos: [0, 2.5, 0.5], color: '#ec4899', size: 0.32 },
    { pos: [-1.5, -2, -0.5], color: '#00d4ff', size: 0.26 },
  ], [])

  const connections = useMemo(() => [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8],
    [1, 4], [2, 6], [3, 5], [4, 7], [1, 7],
    [2, 4], [3, 6], [5, 6], [1, 3], [8, 4], [8, 1], [9, 5], [9, 6]
  ], [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {connections.map(([startIdx, endIdx], i) => (
        <ConnectionLine
          key={i}
          start={nodes[startIdx].pos}
          end={nodes[endIdx].pos}
          color="#00d4ff"
        />
      ))}
      {nodes.map((node, i) => (
        <DataNode
          key={i}
          position={node.pos}
          color={node.color}
          size={node.size}
        />
      ))}
    </group>
  )
}

function Particles({ count = 60 }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      const r = 3.5 + Math.random() * 2
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    return positions
  }, [count])

  const pointsRef = useRef()
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03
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
        size={0.03}
        color="#00f0ff"
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.7} color="#00d4ff" />
      <pointLight position={[-5, -5, 5]} intensity={0.4} color="#8b5cf6" />
      <pointLight position={[0, 0, 5]} intensity={0.25} color="#ffffff" />
      
      <DataNetwork />
      <Particles count={70} />
    </>
  )
}

export default function DataVisualization() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      dpr={[1, 2]}
    >
      <Scene />
    </Canvas>
  )
}
