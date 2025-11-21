"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Icosahedron, Sphere, TorusKnot, Octahedron } from "@react-three/drei";
import * as THREE from "three";

export default function CentralOrb() {
  const mainRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (mainRef.current) {
      mainRef.current.rotation.x = time * 0.4;
      mainRef.current.rotation.y = time * 0.6;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -time * 0.5;
      innerRef.current.rotation.y = -time * 0.7;
      innerRef.current.rotation.z = time * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = time * 1;
      ring1Ref.current.rotation.x = Math.sin(time * 0.5) * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.8;
      ring2Ref.current.rotation.z = Math.cos(time * 0.5) * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = time * 1.2;
      ring3Ref.current.rotation.y = Math.sin(time * 0.3) * 0.3;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.3;
      torusRef.current.rotation.y = time * 0.5;
      torusRef.current.position.y = Math.sin(time * 0.8) * 0.3;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = -time * 0.4;
      octaRef.current.rotation.y = -time * 0.6;
      octaRef.current.position.y = Math.cos(time * 0.8) * 0.3;
    }
  });

  return (
    <group>
      {/* Main central icosahedron - vibrant cyan */}
      <Icosahedron ref={mainRef} args={[1.6, 0]}>
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.95}
          roughness={0.05}
          emissive="#06b6d4"
          emissiveIntensity={0.8}
        />
      </Icosahedron>

      {/* Inner rotating sphere - vibrant fuchsia */}
      <Sphere ref={innerRef} args={[1.1, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#d946ef"
          metalness={0.9}
          roughness={0.1}
          emissive="#d946ef"
          emissiveIntensity={0.7}
          transparent
          opacity={0.8}
        />
      </Sphere>

      {/* Outer octahedron - sky cyan */}
      <Octahedron ref={octaRef} args={[2.2, 0]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#22d3ee"
          metalness={0.8}
          roughness={0.2}
          emissive="#22d3ee"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.6}
        />
      </Octahedron>

      {/* Torus knot - purple accent */}
      <TorusKnot ref={torusRef} args={[0.5, 0.15, 128, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.9}
          roughness={0.1}
          emissive="#a855f7"
          emissiveIntensity={0.6}
          transparent
          opacity={0.7}
        />
      </TorusKnot>

      {/* Three rotating rings - different colors */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.8}
        />
      </mesh>
      
      <mesh ref={ring2Ref} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.8, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#d946ef"
          emissive="#d946ef"
          emissiveIntensity={0.8}
        />
      </mesh>
      
      <mesh ref={ring3Ref} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[3.1, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Dynamic colorful lighting */}
      <pointLight position={[0, 0, 0]} intensity={4} color="#06b6d4" distance={8} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#d946ef" distance={7} />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#22d3ee" distance={6} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#a855f7" distance={5} />
    </group>
  );
}
