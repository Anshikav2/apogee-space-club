"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars as DreiStars } from "@react-three/drei";
import * as THREE from "three";

function Planet({
  size = 1,
  color = "#888",
  distance = 5,
  speed = 0.2,
  rotationSpeed = 0.01,
  tilt = 0,
  ring = false,
}: {
  size?: number;
  color?: string;
  distance?: number;
  speed?: number;
  rotationSpeed?: number;
  tilt?: number;
  ring?: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null!);
  const theta = useRef(Math.random() * Math.PI * 2);

  useFrame((state, delta) => {
    theta.current += delta * speed * 0.5;
    const x = Math.cos(theta.current) * distance;
    const z = Math.sin(theta.current) * distance;
    if (mesh.current) {
      mesh.current.position.set(x, 0, z);
      mesh.current.rotation.y += rotationSpeed;
      mesh.current.rotation.z = tilt;
    }
  });

  return (
    <group>
      <mesh ref={mesh}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.6}
          metalness={0.1}
          emissive={new THREE.Color(color).multiplyScalar(0.06)}
          emissiveIntensity={0.6}
        />
      </mesh>

      {ring && (
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <ringGeometry args={[size * 1.3, size * 1.8, 64]} />
          <meshBasicMaterial
            color={"#8ee6ff"}
            side={THREE.DoubleSide}
            transparent
            opacity={0.18}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  );
}

function Sun() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += 0.0015;
  });

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial
          emissive={new THREE.Color("#ffdd66")}
          emissiveIntensity={1.6}
          color={"#ffb84d"}
          metalness={0.2}
          roughness={0.2}
        />
      </mesh>

      {/* Glow ring */}
      <mesh>
        <sphereGeometry args={[3.6, 32, 32]} />
        <meshBasicMaterial
          color="#2fe8ff"
          transparent
          opacity={0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight color="#ffd27a" intensity={3.2} distance={40} />
    </group>
  );
}

export default function SolarSystemHero() {
  return (
    <div className="w-full h-[420px] md:h-[580px] lg:h-[760px] rounded-2xl overflow-hidden">
      <Canvas
        camera={{ position: [0, 8, 28], fov: 50 }}
        dpr={typeof window !== "undefined" ? window.devicePixelRatio : 1}
      >
        <color attach="background" args={["#020617"]} />
        <ambientLight intensity={0.25} />

        <Sun />

        {/* Planets: Earth, Mars, Jupiter, Saturn */}
        <Planet size={0.9} color="#4cc3ff" distance={8.5} speed={0.9} rotationSpeed={0.02} />
        <Planet size={0.65} color="#ff8a55" distance={10.8} speed={0.7} rotationSpeed={0.018} />
        <Planet size={1.8} color="#d9b27b" distance={14.5} speed={0.35} rotationSpeed={0.01} />
        <Planet size={1.5} color="#e6d3b5" distance={18} speed={0.22} rotationSpeed={0.008} ring={true} />

        {/* Subtle orbital guides */}
        {[8.5, 10.8, 14.5, 18].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r - 0.02, r + 0.02, 128]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#06b6d4" : "#5eead4"}
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}

        {/* Stars background */}
        <DreiStars radius={100} depth={50} count={800} factor={4} saturation={0} fade speed={1} />

        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      </Canvas>
    </div>
  );
}
