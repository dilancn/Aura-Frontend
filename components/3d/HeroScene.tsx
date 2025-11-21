"use client";

import { Canvas } from "@react-three/fiber";
import { Stars, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import RealisticSun from "./RealisticSun";
import { Earth, Mars, Moon, RealisticStars } from "./Planets";
import { Saturn, Jupiter, Venus } from "./MorePlanets";
import { Satellite, Meteorite, Starfall, Asteroid } from "./SpaceObjects";

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full min-h-[500px] relative">
      <Canvas
        className="bg-transparent"
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Camera Setup */}
          <PerspectiveCamera
            makeDefault
            position={[0, 0, 7]}
            fov={75}
            near={0.1}
            far={100}
          />

          {/* Ambient light for space */}
          <ambientLight intensity={0.1} />

          {/* Realistic Background Stars */}
          <RealisticStars count={5000} />
          
          {/* Enhanced Background Stars (drei) */}
          <Stars
            radius={300}
            depth={80}
            count={3000}
            factor={5}
            saturation={0}
            fade
            speed={0.3}
          />

          {/* Realistic Sun - Central star */}
          <RealisticSun />

          {/* Realistic Planets Orbiting the Sun */}
          <Venus orbitRadius={2.5} orbitSpeed={0.4} />
          <Earth orbitRadius={3.5} orbitSpeed={0.3} />
          <Mars orbitRadius={4.5} orbitSpeed={0.2} />
          <Jupiter orbitRadius={6} orbitSpeed={0.15} />
          <Saturn orbitRadius={7.5} orbitSpeed={0.12} />
          <Moon orbitRadius={0.6} orbitSpeed={1.5} />

          {/* Random Space Objects */}
          {/* Satellites */}
          <Satellite position={[2, 1, 2]} speed={0.5} />
          <Satellite position={[-2, -1, -2]} speed={0.4} />
          <Satellite position={[3, -2, 1]} speed={0.6} />

          {/* Meteorites with fire trails */}
          <Meteorite 
            position={[-5, 5, -5]} 
            direction={[0.3, -0.5, 0.2]} 
            speed={0.8} 
          />
          <Meteorite 
            position={[5, 4, -4]} 
            direction={[-0.2, -0.4, 0.3]} 
            speed={0.7} 
          />
          <Meteorite 
            position={[-4, -5, 5]} 
            direction={[0.2, 0.3, -0.4]} 
            speed={0.9} 
          />

          {/* Starfalls/Shooting Stars */}
          <Starfall 
            position={[-6, 6, -6]} 
            direction={[0.4, -0.6, 0.3]} 
            speed={1.2} 
          />
          <Starfall 
            position={[6, 5, -5]} 
            direction={[-0.3, -0.5, 0.4]} 
            speed={1.0} 
          />
          <Starfall 
            position={[-5, -6, 6]} 
            direction={[0.3, 0.4, -0.5]} 
            speed={1.1} 
          />

          {/* Asteroids */}
          <Asteroid position={[1, 3, -3]} size={0.06} speed={0.3} />
          <Asteroid position={[-3, 2, 4]} size={0.08} speed={0.25} />
          <Asteroid position={[4, -3, -2]} size={0.05} speed={0.35} />
          <Asteroid position={[-2, -4, 3]} size={0.07} speed={0.28} />

          {/* Interactive Orbit Controls */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.3}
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
