"use client";

import { useRef, useMemo, memo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Box } from "@react-three/drei";
import * as THREE from "three";

// Satellite Component - Random movement
export const Satellite = memo(function Satellite({ position, speed }: { position: [number, number, number]; speed: number }) {
  const satRef = useRef<THREE.Group>(null);
  const solarPanel1Ref = useRef<THREE.Mesh>(null);
  const solarPanel2Ref = useRef<THREE.Mesh>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (satRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * speed;
      const radius = 2 + Math.sin(time * 0.5) * 0.5;
      
      satRef.current.position.x = position[0] + Math.cos(angle) * radius;
      satRef.current.position.y = position[1] + Math.sin(time * 0.3) * 0.3;
      satRef.current.position.z = position[2] + Math.sin(angle) * radius;
      
      satRef.current.rotation.y = angle;
    }
    if (solarPanel1Ref.current && solarPanel2Ref.current) {
      const time = state.clock.elapsedTime;
      solarPanel1Ref.current.rotation.y = Math.sin(time * 0.2) * 0.2;
      solarPanel2Ref.current.rotation.y = -Math.sin(time * 0.2) * 0.2;
    }
  });

  return (
    <group ref={satRef} position={position}>
      {/* Satellite body */}
      <Box args={[0.1, 0.1, 0.15]}>
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.8}
          roughness={0.2}
          emissive="#808080"
          emissiveIntensity={0.3}
        />
      </Box>
      {/* Solar panels */}
      <Box ref={solarPanel1Ref} args={[0.3, 0.05, 0.2]} position={[0.2, 0, 0]}>
        <meshStandardMaterial
          color="#000080"
          metalness={0.9}
          roughness={0.1}
          emissive="#0000FF"
          emissiveIntensity={0.2}
        />
      </Box>
      <Box ref={solarPanel2Ref} args={[0.3, 0.05, 0.2]} position={[-0.2, 0, 0]}>
        <meshStandardMaterial
          color="#000080"
          metalness={0.9}
          roughness={0.1}
          emissive="#0000FF"
          emissiveIntensity={0.2}
        />
      </Box>
      {/* Antenna */}
      <Box args={[0.02, 0.15, 0.02]} position={[0, 0.1, 0]}>
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.7}
          roughness={0.3}
        />
      </Box>
    </group>
  );
});

// Meteorite Component with Fire Trail
export const Meteorite = memo(function Meteorite({ position, direction, speed }: { position: [number, number, number]; direction: [number, number, number]; speed: number }) {
  const meteorRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const startTimeRef = useRef(0);
  const trailPositions = useMemo(() => {
    const positions = new Float32Array(15 * 3);
    for (let i = 0; i < 15; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = -i * 0.15;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      if (startTimeRef.current === 0) {
        startTimeRef.current = state.clock.elapsedTime;
      }
      const elapsed = state.clock.elapsedTime - startTimeRef.current;
      
      // Reset if out of bounds
      if (Math.abs(groupRef.current.position.x) > 20 || 
          Math.abs(groupRef.current.position.y) > 20 || 
          Math.abs(groupRef.current.position.z) > 20) {
        startTimeRef.current = state.clock.elapsedTime;
        groupRef.current.position.set(position[0], position[1], position[2]);
      } else {
        groupRef.current.position.x = position[0] + direction[0] * elapsed * speed;
        groupRef.current.position.y = position[1] + direction[1] * elapsed * speed;
        groupRef.current.position.z = position[2] + direction[2] * elapsed * speed;
      }
      
      // Rotate meteorite
      if (meteorRef.current) {
        meteorRef.current.rotation.x += 0.1;
        meteorRef.current.rotation.y += 0.15;
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Meteorite body - irregular shape */}
      <Sphere ref={meteorRef} args={[0.08, 8, 8]}>
        <meshStandardMaterial
          color="#4A4A4A"
          metalness={0.3}
          roughness={0.8}
          emissive="#8B0000"
          emissiveIntensity={0.5}
        />
      </Sphere>
      {/* Fire trail */}
      <points ref={trailRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[trailPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#FF4500"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      {/* Glow effect */}
      <Sphere args={[0.12, 16, 16]}>
        <meshStandardMaterial
          color="#FF4500"
          emissive="#FF4500"
          emissiveIntensity={1}
          transparent
          opacity={0.3}
        />
      </Sphere>
    </group>
  );
});

// Starfall/Shooting Star Component
export const Starfall = memo(function Starfall({ position, direction, speed }: { position: [number, number, number]; direction: [number, number, number]; speed: number }) {
  const starRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);
  const startTimeRef = useRef(0);
  const trailPositions = useMemo(() => {
    const positions = new Float32Array(12 * 3);
    for (let i = 0; i < 12; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = -i * 0.25;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      if (startTimeRef.current === 0) {
        startTimeRef.current = state.clock.elapsedTime;
      }
      const elapsed = state.clock.elapsedTime - startTimeRef.current;
      
      // Reset if out of bounds
      if (Math.abs(groupRef.current.position.x) > 25 || 
          Math.abs(groupRef.current.position.y) > 25 || 
          Math.abs(groupRef.current.position.z) > 25) {
        startTimeRef.current = state.clock.elapsedTime;
        groupRef.current.position.set(position[0], position[1], position[2]);
      } else {
        groupRef.current.position.x = position[0] + direction[0] * elapsed * speed;
        groupRef.current.position.y = position[1] + direction[1] * elapsed * speed;
        groupRef.current.position.z = position[2] + direction[2] * elapsed * speed;
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Shooting star */}
      <Sphere ref={starRef} args={[0.05, 16, 16]}>
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={2}
        />
      </Sphere>
      {/* Trail */}
      <lineSegments ref={trailRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[trailPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#87CEEB"
          transparent
          opacity={0.8}
        />
      </lineSegments>
    </group>
  );
});

// Asteroid Component - Random floating
export const Asteroid = memo(function Asteroid({ position, size, speed }: { position: [number, number, number]; size: number; speed: number }) {
  const asteroidRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const initialAngle = Math.random() * Math.PI * 2;

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      const angle = initialAngle + time * speed;
      const radius = 1 + Math.sin(time * 0.3) * 0.3;
      
      groupRef.current.position.x = position[0] + Math.cos(angle) * radius;
      groupRef.current.position.y = position[1] + Math.sin(time * 0.4) * 0.2;
      groupRef.current.position.z = position[2] + Math.sin(angle) * radius;
    }
    if (asteroidRef.current) {
      asteroidRef.current.rotation.x += 0.01;
      asteroidRef.current.rotation.y += 0.015;
      asteroidRef.current.rotation.z += 0.008;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Irregular asteroid shape */}
      <Sphere ref={asteroidRef} args={[size, 8, 8]}>
        <meshStandardMaterial
          color="#696969"
          metalness={0.2}
          roughness={0.9}
          emissive="#2F2F2F"
          emissiveIntensity={0.1}
        />
      </Sphere>
    </group>
  );
});

