"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function RealisticSun() {
  const sunRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (sunRef.current) {
      // Slow rotation
      sunRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
    if (coronaRef.current) {
      // Corona rotation
      coronaRef.current.rotation.y = -state.clock.elapsedTime * 0.15;
    }
    if (glowRef.current) {
      // Pulsing glow effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* Outer Glow - Large soft glow */}
      <Sphere ref={glowRef} args={[1.8, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={2}
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Corona Layer - Solar flares */}
      <Sphere ref={coronaRef} args={[1.3, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#FF8C00"
          emissive="#FF8C00"
          emissiveIntensity={1.5}
          transparent
          opacity={0.4}
        />
      </Sphere>

      {/* Main Sun Body - Bright yellow/orange */}
      <Sphere ref={sunRef} args={[1.0, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={3}
          metalness={0.1}
          roughness={0.2}
        />
      </Sphere>

      {/* Inner Core - Hot white center */}
      <Sphere args={[0.7, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={4}
          transparent
          opacity={0.8}
        />
      </Sphere>

      {/* Sun Light - Main light source */}
      <pointLight position={[0, 0, 0]} intensity={5} color="#FFD700" distance={20} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#FF8C00" distance={15} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FFFFFF" distance={10} />
    </group>
  );
}

