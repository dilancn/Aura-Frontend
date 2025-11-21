"use client";

import { useRef, useMemo, memo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

// Pre-define star colors to avoid recreation on every render
const STAR_COLORS = {
  white: new THREE.Color(1, 1, 1),
  blueWhite: new THREE.Color(0.8, 0.9, 1),
  yellowWhite: new THREE.Color(1, 0.95, 0.8),
  red: new THREE.Color(1, 0.7, 0.7),
} as const;

// Earth Component
export const Earth = memo(function Earth({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const earthRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      // Orbit around the Sun (center at 0,0,0)
      orbitRef.current.position.x = Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = Math.sin(time * 0.3) * 0.2;
    }
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Earth - Blue ocean base */}
      <Sphere ref={earthRef} args={[0.4, 64, 64]}>
        <meshStandardMaterial
          color="#4A90E2"
          metalness={0.1}
          roughness={0.8}
          emissive="#1a4d7a"
          emissiveIntensity={0.1}
        />
      </Sphere>
      {/* Earth continents - green/brown landmasses */}
      <Sphere args={[0.401, 64, 64]}>
        <meshStandardMaterial
          color="#228B22"
          metalness={0.05}
          roughness={0.9}
          transparent
          opacity={0.4}
        />
      </Sphere>
      {/* Earth clouds effect */}
      <Sphere args={[0.402, 64, 64]}>
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.0}
          roughness={1.0}
          transparent
          opacity={0.2}
        />
      </Sphere>
      {/* Earth atmosphere glow */}
      <Sphere args={[0.42, 32, 32]}>
        <meshStandardMaterial
          color="#87CEEB"
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
});

// Mars Component
export const Mars = memo(function Mars({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const marsRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      // Orbit around the Sun (center at 0,0,0)
      orbitRef.current.position.x = Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = Math.sin(time * 0.4) * 0.15;
    }
    if (marsRef.current) {
      marsRef.current.rotation.y += 0.012;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Mars - Red/orange realistic colors */}
      <Sphere ref={marsRef} args={[0.3, 64, 64]}>
        <meshStandardMaterial
          color="#CD5C5C"
          metalness={0.2}
          roughness={0.7}
          emissive="#8B0000"
          emissiveIntensity={0.15}
        />
      </Sphere>
      {/* Mars surface variation */}
      <Sphere args={[0.301, 64, 64]}>
        <meshStandardMaterial
          color="#A0522D"
          metalness={0.1}
          roughness={0.8}
          transparent
          opacity={0.4}
        />
      </Sphere>
    </group>
  );
});

// Moon Component - Orbits around Earth
export const Moon = memo(function Moon({ orbitRadius, orbitSpeed }: { orbitRadius: number; orbitSpeed: number }) {
  const moonRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (orbitRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * orbitSpeed;
      // Calculate Earth's current position (orbiting around center)
      const earthAngle = time * 0.3;
      const earthX = Math.cos(earthAngle) * 3.5;
      const earthZ = Math.sin(earthAngle) * 3.5;
      const earthY = Math.sin(time * 0.3) * 0.2;
      
      // Moon orbits around Earth
      orbitRef.current.position.x = earthX + Math.cos(angle) * orbitRadius;
      orbitRef.current.position.z = earthZ + Math.sin(angle) * orbitRadius;
      orbitRef.current.position.y = earthY + Math.sin(time * 0.5) * 0.1;
    }
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.015;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Moon - Gray/white realistic colors */}
      <Sphere ref={moonRef} args={[0.15, 64, 64]}>
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.3}
          roughness={0.6}
          emissive="#808080"
          emissiveIntensity={0.2}
        />
      </Sphere>
      {/* Moon craters effect */}
      <Sphere args={[0.151, 64, 64]}>
        <meshStandardMaterial
          color="#696969"
          metalness={0.2}
          roughness={0.7}
          transparent
          opacity={0.5}
        />
      </Sphere>
    </group>
  );
});

// Realistic Stars Component
export const RealisticStars = memo(function RealisticStars({ count = 2000 }: { count?: number }) {
  const starsRef = useRef<THREE.Points>(null);
  
  // Memoize star geometry calculations to avoid recreation on every render
  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Random position in a large sphere
      const radius = 50 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Realistic star colors using pre-defined constants
      const starType = Math.random();
      let color: THREE.Color;
      if (starType < 0.6) {
        color = STAR_COLORS.white;
      } else if (starType < 0.8) {
        color = STAR_COLORS.blueWhite;
      } else if (starType < 0.95) {
        color = STAR_COLORS.yellowWhite;
      } else {
        color = STAR_COLORS.red;
      }

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      sizes[i] = Math.random() * 0.5 + 0.1;
    }

    return { positions, colors, sizes };
  }, [count]);

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
});

