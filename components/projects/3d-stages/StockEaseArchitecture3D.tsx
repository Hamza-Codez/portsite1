"use client";

import * as React from "react";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface StockEaseArchitecture3DProps {
  onSelectNode?: (nodeName: string | null) => void;
  selectedNode?: string | null;
  isSimulating?: boolean;
}

const PIPELINE_STAGES = [
  { id: "ingestion", name: "Ingestion Stream", role: "Webhooks & CSV Parsing Engine", color: "#38bdf8", x: -1.5 },
  { id: "ledger", name: "Transaction Ledger", role: "Prisma ORM Strict ACID Rollback", color: "#f59e0b", x: -0.3 },
  { id: "analytics", name: "Real-time Analytics", role: "In-Memory Aggregate Caches", color: "#34d399", x: 0.8 },
  { id: "visualization", name: "Visualization Layer", role: "Recharts Downsampling Engine", color: "#a78bfa", x: 1.8 },
] as const;

export function StockEaseArchitecture3D({
  onSelectNode,
  selectedNode,
  isSimulating = true,
}: StockEaseArchitecture3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ledgerRingsRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Group>(null);
  const cacheDieRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    // Gentle auto-sway
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.35 + Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
      groupRef.current.rotation.x = 0.25 + Math.cos(state.clock.elapsedTime * 0.18) * 0.05;
    }

    if (ledgerRingsRef.current) {
      ledgerRingsRef.current.rotation.z += delta * 0.6;
    }

    if (cacheDieRef.current) {
      cacheDieRef.current.rotation.y += delta * 0.4;
    }

    // Kinetic pipeline data beads traveling from x = -1.5 to x = 1.8
    if (packetsRef.current && isSimulating) {
      const children = packetsRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh;
        const speed = 0.6 + (i % 2) * 0.3;
        const t = ((state.clock.elapsedTime * speed + i * 0.25) % 1);
        mesh.position.x = -1.5 + t * 3.3;
        mesh.position.y = Math.sin(t * Math.PI) * 0.15;
        mesh.position.z = Math.sin(t * Math.PI * 2) * 0.08;
      }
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

      <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.15} floatingRange={[-0.012, 0.012]}>
        <group ref={groupRef} position={[0, 0, 0]} scale={0.88}>
          
          {/* Main Pipeline Transport Rail Spine */}
          <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.016, 0.016, 3.6, 16]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh position={[0.15, -0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.01, 0.01, 3.6, 16]} />
            <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* STAGE 1: INGESTION STREAM (x = -1.5) */}
          <group
            position={[-1.5, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Ingestion Stream — Webhooks & CSV Parsing Engine");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Transparent Quartz Ingestion Slides */}
            {[-0.08, 0, 0.08].map((z, idx) => (
              <mesh key={`slide-${idx}`} position={[0, 0, z]}>
                <boxGeometry args={[0.04, 0.72, 0.18]} />
                <meshPhysicalMaterial
                  color="#ffffff"
                  transmission={0.85}
                  roughness={0.04}
                  metalness={0.1}
                  ior={1.52}
                  thickness={0.5}
                  clearcoat={1.0}
                />
              </mesh>
            ))}

            {/* Cyan Status Emitter */}
            <mesh position={[0, 0.42, 0]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#38bdf8"
                emissiveIntensity={selectedNode?.includes("Ingestion") ? 1.5 : 0.8}
                metalness={0.4}
              />
            </mesh>
          </group>

          {/* STAGE 2: TRANSACTION LEDGER CORE & ACID LOCK RINGS (x = -0.3) */}
          <group
            position={[-0.3, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Transaction Ledger — Prisma Strict ACID Rollback");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Satin Zinc Monolith Block */}
            <mesh>
              <boxGeometry args={[0.54, 0.54, 0.54]} />
              <meshStandardMaterial
                color={selectedNode?.includes("Ledger") ? "#ffffff" : "#18181b"}
                metalness={0.95}
                roughness={0.12}
              />
            </mesh>

            {/* Polished Platinum Corner Bezels */}
            <mesh>
              <boxGeometry args={[0.58, 0.12, 0.58]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.96} roughness={0.06} />
            </mesh>

            {/* Interlocking ACID Lock Rings */}
            <group ref={ledgerRingsRef}>
              <mesh rotation={[Math.PI / 4, 0, 0]}>
                <torusGeometry args={[0.42, 0.016, 16, 48]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#f59e0b"
                  emissiveIntensity={0.6}
                  metalness={0.9}
                  roughness={0.1}
                />
              </mesh>
              <mesh rotation={[-Math.PI / 4, Math.PI / 2, 0]}>
                <torusGeometry args={[0.38, 0.014, 16, 48]} />
                <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.15} />
              </mesh>
            </group>
          </group>

          {/* STAGE 3: REAL-TIME ANALYTICS IN-MEMORY CACHE (x = 0.8) */}
          <group
            position={[0.8, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Real-time Analytics — In-Memory Aggregate Caches");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            <group ref={cacheDieRef}>
              {/* 2x2 Array of In-Memory Cache Cubes */}
              {[
                [-0.12, 0.12],
                [0.12, 0.12],
                [-0.12, -0.12],
                [0.12, -0.12],
              ].map(([x, y], idx) => (
                <mesh key={`cube-${idx}`} position={[x, y, 0]}>
                  <boxGeometry args={[0.18, 0.18, 0.18]} />
                  <meshPhysicalMaterial
                    color="#ffffff"
                    transmission={0.8}
                    roughness={0.05}
                    metalness={0.15}
                    ior={1.5}
                    thickness={0.4}
                    clearcoat={1.0}
                  />
                </mesh>
              ))}

              {/* Central Emerald Cache Kernel */}
              <mesh>
                <octahedronGeometry args={[0.09, 0]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#34d399"
                  emissiveIntensity={1.0}
                  metalness={0.5}
                />
              </mesh>
            </group>
          </group>

          {/* STAGE 4: VISUALIZATION LAYER MATRIX (x = 1.8) */}
          <group
            position={[1.8, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Visualization Layer — Recharts Downsampling Engine");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Render Screen Frame */}
            <mesh>
              <boxGeometry args={[0.06, 0.68, 0.54]} />
              <meshStandardMaterial
                color={selectedNode?.includes("Visualization") ? "#ffffff" : "#27272a"}
                metalness={0.92}
                roughness={0.15}
              />
            </mesh>

            {/* Laser Data Bar Graph Elements */}
            {[-0.16, -0.05, 0.06, 0.17].map((z, idx) => {
              const h = 0.2 + (idx % 3) * 0.14;
              return (
                <mesh key={`bar-${idx}`} position={[0.04, -0.28 + h / 2, z]}>
                  <boxGeometry args={[0.02, h, 0.06]} />
                  <meshStandardMaterial
                    color="#ffffff"
                    emissive="#a78bfa"
                    emissiveIntensity={0.8}
                    metalness={0.4}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Traveling Data Packet Beads */}
          <group ref={packetsRef}>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={`data-bead-${i}`}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#f59e0b"
                  emissiveIntensity={1.5}
                  metalness={0.2}
                />
              </mesh>
            ))}
          </group>

        </group>
      </Float>
    </>
  );
}
