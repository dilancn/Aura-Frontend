"use client";

import { Canvas } from "@react-three/fiber";
import { Stars, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Icosahedron, TorusKnot, Sphere } from "@react-three/drei";
import * as THREE from "three";

function FloatingOrb({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed;
      meshRef.current.rotation.y += speed * 0.7;
      meshRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[0.4, 0]} position={position}>
      <meshStandardMaterial
        color={color}
        metalness={0.9}
        roughness={0.1}
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={0.8}
      />
    </Icosahedron>
  );
}

function CentralContactOrb() {
  const mainRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mainRef.current) {
      mainRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      mainRef.current.rotation.y = state.clock.elapsedTime * 0.6;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -state.clock.elapsedTime * 0.5;
      innerRef.current.rotation.y = -state.clock.elapsedTime * 0.7;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = state.clock.elapsedTime * 1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -state.clock.elapsedTime * 0.8;
    }
  });

  return (
    <group>
      {/* Main orb */}
      <Sphere ref={mainRef} args={[1.2, 32, 32]}>
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.95}
          roughness={0.05}
          emissive="#06b6d4"
          emissiveIntensity={0.7}
        />
      </Sphere>

      {/* Inner core */}
      <Icosahedron ref={innerRef} args={[0.7, 0]}>
        <meshStandardMaterial
          color="#d946ef"
          metalness={0.9}
          roughness={0.1}
          emissive="#d946ef"
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </Icosahedron>

      {/* Rotating rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.7}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.3, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Lighting */}
      <pointLight position={[0, 0, 0]} intensity={4} color="#06b6d4" distance={8} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#d946ef" distance={7} />
    </group>
  );
}

export default function ContactScene() {
  return (
    <div className="w-full h-full min-h-[600px] relative">
      <Canvas
        className="bg-transparent"
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera
            makeDefault
            position={[0, 0, 8]}
            fov={75}
            near={0.1}
            far={100}
          />

          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#06b6d4" />
          <directionalLight position={[-5, -5, -5]} intensity={1} color="#d946ef" />

          {/* Background stars */}
          <Stars
            radius={300}
            depth={60}
            count={5000}
            factor={5}
            saturation={0}
            fade
            speed={0.8}
          />

          {/* Central orb */}
          <CentralContactOrb />

          {/* Floating orbs around */}
          <FloatingOrb position={[-3, 2, -2]} color="#06b6d4" speed={0.01} />
          <FloatingOrb position={[3, -2, -2]} color="#d946ef" speed={-0.01} />
          <FloatingOrb position={[-2, -2, -3]} color="#22d3ee" speed={0.012} />
          <FloatingOrb position={[2, 2, -3]} color="#a855f7" speed={-0.012} />

          {/* Auto-rotate */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

