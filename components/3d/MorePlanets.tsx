"use client";

import { useRef, memo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";

// Saturn Component with Rings
export const Saturn = memo(function Saturn({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const saturnRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      orbitRef.current.position.x = Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = Math.sin(time * 0.25) * 0.2;
    }
    if (saturnRef.current) {
      saturnRef.current.rotation.y += 0.008;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Saturn - Yellow/orange with bands */}
      <Sphere ref={saturnRef} args={[0.5, 64, 64]}>
        <meshStandardMaterial
          color="#FAD5A5"
          metalness={0.2}
          roughness={0.7}
          emissive="#FFA500"
          emissiveIntensity={0.1}
        />
      </Sphere>
      {/* Saturn bands */}
      <Sphere args={[0.501, 64, 64]}>
        <meshStandardMaterial
          color="#D2691E"
          metalness={0.1}
          roughness={0.8}
          transparent
          opacity={0.3}
        />
      </Sphere>
      {/* Saturn Rings */}
      <Torus ref={ringRef} args={[0.7, 0.15, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.3}
          roughness={0.6}
          emissive="#808080"
          emissiveIntensity={0.2}
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </Torus>
      <Torus args={[0.8, 0.12, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color="#A0A0A0"
          metalness={0.2}
          roughness={0.7}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </Torus>
    </group>
  );
});

// Jupiter Component
export const Jupiter = memo(function Jupiter({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const jupiterRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      orbitRef.current.position.x = Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = Math.sin(time * 0.2) * 0.2;
    }
    if (jupiterRef.current) {
      jupiterRef.current.rotation.y += 0.015;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Jupiter - Orange/brown with bands */}
      <Sphere ref={jupiterRef} args={[0.6, 64, 64]}>
        <meshStandardMaterial
          color="#D2691E"
          metalness={0.2}
          roughness={0.7}
          emissive="#8B4513"
          emissiveIntensity={0.1}
        />
      </Sphere>
      {/* Jupiter bands */}
      <Sphere args={[0.601, 64, 64]}>
        <meshStandardMaterial
          color="#A0522D"
          metalness={0.1}
          roughness={0.8}
          transparent
          opacity={0.4}
        />
      </Sphere>
      {/* Great Red Spot effect */}
      <Sphere args={[0.602, 64, 64]}>
        <meshStandardMaterial
          color="#8B0000"
          metalness={0.1}
          roughness={0.9}
          transparent
          opacity={0.3}
        />
      </Sphere>
    </group>
  );
});

// Venus Component
export const Venus = memo(function Venus({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const venusRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      orbitRef.current.position.x = Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = Math.sin(time * 0.35) * 0.15;
    }
    if (venusRef.current) {
      venusRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Venus - Yellow/white with clouds */}
      <Sphere ref={venusRef} args={[0.35, 64, 64]}>
        <meshStandardMaterial
          color="#FFC649"
          metalness={0.1}
          roughness={0.8}
          emissive="#FFA500"
          emissiveIntensity={0.15}
        />
      </Sphere>
      {/* Venus cloud layer */}
      <Sphere args={[0.351, 64, 64]}>
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.0}
          roughness={1.0}
          transparent
          opacity={0.5}
        />
      </Sphere>
    </group>
  );
});

