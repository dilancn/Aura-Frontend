"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Icosahedron, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

interface FloatingOrbProps {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
  shape: "sphere" | "icosahedron" | "torus";
}

function FloatingOrb({ position, color, speed, size, shape }: FloatingOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];
  const initialX = position[0];
  const initialZ = position[2];

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      
      // Rotation
      meshRef.current.rotation.x += speed;
      meshRef.current.rotation.y += speed * 0.7;
      meshRef.current.rotation.z += speed * 0.3;

      // Floating animation
      meshRef.current.position.y = initialY + Math.sin(time * 0.8) * 0.5;
      
      // Orbital motion
      meshRef.current.position.x = initialX + Math.cos(time * 0.4) * 0.4;
      meshRef.current.position.z = initialZ + Math.sin(time * 0.4) * 0.4;
    }
  });

  const material = (
    <meshStandardMaterial
      color={color}
      metalness={0.9}
      roughness={0.1}
      emissive={color}
      emissiveIntensity={0.6}
      transparent
      opacity={0.85}
    />
  );

  return (
    <group ref={meshRef} position={position}>
      {shape === "sphere" && <Sphere args={[size, 32, 32]}>{material}</Sphere>}
      {shape === "icosahedron" && <Icosahedron args={[size, 0]}>{material}</Icosahedron>}
      {shape === "torus" && <TorusKnot args={[size * 0.6, size * 0.2, 128, 32]}>{material}</TorusKnot>}
    </group>
  );
}

export default function FloatingOrbs() {
  return (
    <>
      <FloatingOrb
        position={[-3, 2, -2]}
        color="#06b6d4"
        speed={0.015}
        size={0.4}
        shape="sphere"
      />
      <FloatingOrb
        position={[3, -2, -2]}
        color="#d946ef"
        speed={-0.012}
        size={0.35}
        shape="icosahedron"
      />
      <FloatingOrb
        position={[-2, -2, -3]}
        color="#22d3ee"
        speed={0.018}
        size={0.3}
        shape="torus"
      />
      <FloatingOrb
        position={[2, 2, -3]}
        color="#a855f7"
        speed={-0.014}
        size={0.4}
        shape="sphere"
      />
      <FloatingOrb
        position={[-2.5, 0, -2.5]}
        color="#3b82f6"
        speed={0.016}
        size={0.3}
        shape="icosahedron"
      />
      <FloatingOrb
        position={[2.5, 0, -2.5]}
        color="#ec4899"
        speed={-0.013}
        size={0.35}
        shape="torus"
      />
    </>
  );
}

