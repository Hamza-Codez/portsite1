"use client";

import * as React from "react";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface JoyCartArchitecture3DProps {
  onSelectNode?: (nodeName: string | null) => void;
  selectedNode?: string | null;
  isSimulating?: boolean;
}

export function JoyCartArchitecture3D({
  onSelectNode,
  selectedNode,
  isSimulating = true,
}: JoyCartArchitecture3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const stateBusRef = useRef<THREE.Group>(null);
  const topLayerRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    // Isometric camera presentation angle with gentle kinetic drift
    if (groupRef.current) {
      groupRef.current.rotation.y = 0.65 + Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
      groupRef.current.rotation.x = 0.45 + Math.cos(state.clock.elapsedTime * 0.18) * 0.05;
    }

    if (stateBusRef.current) {
      stateBusRef.current.rotation.z += delta * 0.3;
    }

    if (topLayerRef.current && isSimulating) {
      // Spring float on the top motion UI cards
      const bounce = Math.sin(state.clock.elapsedTime * 2.5) * 0.03;
      topLayerRef.current.position.y = 0.62 + bounce;
    }
  });

  return (
    <>
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={2.2}
        maxDistance={5.5}
        maxPolarAngle={Math.PI / 1.7}
        minPolarAngle={Math.PI / 4}
      />

      <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.14} floatingRange={[-0.012, 0.012]}>
        <group ref={groupRef} position={[0, 0, 0]} scale={0.88}>
          
          {/* Vertical Architectural Corner Stanchions (Linking all 4 layers) */}
          {[
            [-0.9, -0.9],
            [0.9, -0.9],
            [-0.9, 0.9],
            [0.9, 0.9],
          ].map(([x, z], idx) => (
            <mesh key={`post-${idx}`} position={[x, 0, z]}>
              <cylinderGeometry args={[0.012, 0.012, 1.6, 12]} />
              <meshStandardMaterial color="#3f3f46" metalness={0.92} roughness={0.15} />
            </mesh>
          ))}

          {/* LAYER 1: MICRO-SHELL BOUNDARY CHASSIS (y = -0.55) */}
          <group
            position={[0, -0.55, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Micro-Shell — Dynamic Loader & Isolation Boundary");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Satin Carbon Base Plate */}
            <mesh>
              <boxGeometry args={[1.8, 0.04, 1.8]} />
              <meshStandardMaterial
                color={selectedNode?.includes("Micro-Shell") ? "#ffffff" : "#18181b"}
                metalness={0.95}
                roughness={0.18}
              />
            </mesh>

            {/* Perimeter Isolation Rails */}
            <mesh position={[0, 0.03, 0]}>
              <boxGeometry args={[1.72, 0.02, 1.72]} />
              <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>

          {/* LAYER 2: ZUSTAND REACTIVE STATE BUS (y = -0.15) */}
          <group
            position={[0, -0.15, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("State Bus — Zustand Reactive Store & Cart Hydration");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Transparent Quartz Bus Substrate */}
            <mesh>
              <boxGeometry args={[1.5, 0.02, 1.5]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.88}
                roughness={0.05}
                metalness={0.1}
                ior={1.52}
                thickness={0.4}
                clearcoat={1.0}
              />
            </mesh>

            {/* Center State Ring */}
            <group ref={stateBusRef}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.42, 0.012, 16, 48]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#38bdf8"
                  emissiveIntensity={0.8}
                  metalness={0.5}
                />
              </mesh>
            </group>

            {/* 4 State Hydration Node Beads */}
            {[
              [-0.45, -0.45],
              [0.45, -0.45],
              [-0.45, 0.45],
              [0.45, 0.45],
            ].map(([x, z], idx) => (
              <mesh key={`state-node-${idx}`} position={[x, 0.03, z]}>
                <sphereGeometry args={[0.04, 16, 16]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#38bdf8"
                  emissiveIntensity={1.0}
                  metalness={0.4}
                />
              </mesh>
            ))}
          </group>

          {/* LAYER 3: DESIGN SYSTEM TOKEN MESH (y = 0.22) */}
          <group
            position={[0, 0.22, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Design System Engine — Tailwind Custom Token Compiler");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Token Grid Wireframe Matrix */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.3, 1.3, 4, 4]} />
              <meshStandardMaterial
                color={selectedNode?.includes("Design System") ? "#ffffff" : "#f59e0b"}
                wireframe
                wireframeLinewidth={1.5}
                metalness={0.8}
                roughness={0.15}
              />
            </mesh>

            {/* Token Nodes (Color, Spacing, Typography) */}
            {[
              [-0.35, 0],
              [0.35, 0],
              [0, -0.35],
              [0, 0.35],
            ].map(([x, z], idx) => (
              <mesh key={`token-${idx}`} position={[x, 0, z]}>
                <boxGeometry args={[0.08, 0.04, 0.08]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#f59e0b"
                  emissiveIntensity={0.8}
                  metalness={0.9}
                  roughness={0.08}
                />
              </mesh>
            ))}
          </group>

          {/* LAYER 4: MOTION ORCHESTRATOR & SPRING UI CARDS (y = 0.62) */}
          <group
            ref={topLayerRef}
            position={[0, 0.62, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Motion Orchestrator — Framer Motion Spring Physics");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Dynamic UI Cards with Spring Dynamics */}
            <mesh position={[-0.28, 0, -0.2]}>
              <boxGeometry args={[0.48, 0.02, 0.62]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.85}
                roughness={0.03}
                metalness={0.1}
                ior={1.52}
                thickness={0.5}
                clearcoat={1.0}
              />
            </mesh>

            <mesh position={[0.3, 0.03, 0.15]}>
              <boxGeometry args={[0.42, 0.02, 0.48]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.85}
                roughness={0.03}
                metalness={0.1}
                ior={1.52}
                thickness={0.5}
                clearcoat={1.0}
              />
            </mesh>

            {/* Emerald Action Button Token on Card */}
            <mesh position={[0.3, 0.05, 0.28]}>
              <boxGeometry args={[0.22, 0.015, 0.08]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#34d399"
                emissiveIntensity={0.9}
                metalness={0.5}
              />
            </mesh>
          </group>

        </group>
      </Float>
    </>
  );
}
