"use client";

import * as React from "react";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface ApertureArchitecture3DProps {
  onSelectNode?: (nodeName: string | null) => void;
  selectedNode?: string | null;
  isSimulating?: boolean;
}

const TOOL_NODES = [
  { id: "edge", name: "Client Edge Stream", role: "Next.js 15 Streaming UI", color: "#38bdf8", pos: [-1.6, 0.4, 0] },
  { id: "gateway", name: "Gateway & Schema Shield", role: "Zod.strict() & PII Redaction", color: "#818cf8", pos: [-0.8, -0.9, 0.5] },
  { id: "vector", name: "Vector Retrieval Hub", role: "Hierarchical Catalog Embeddings", color: "#a78bfa", pos: [0.9, -0.8, 0.4] },
  { id: "connector", name: "Store API Connector", role: "Live Order & Inventory Mutations", color: "#34d399", pos: [1.6, 0.5, 0] },
] as const;

export function ApertureArchitecture3D({
  onSelectNode,
  selectedNode,
  isSimulating = true,
}: ApertureArchitecture3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const gimbalRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    // Gentle auto-sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.12;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.15) * 0.06 + 0.15;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }

    if (gimbalRef.current) {
      gimbalRef.current.rotation.z -= delta * 0.3;
    }

    // Kinetic simulated data packets traveling between center and tool nodes
    if (packetsRef.current && isSimulating) {
      const children = packetsRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh;
        const speed = 0.8 + (i % 3) * 0.2;
        const progress = ((state.clock.elapsedTime * speed + i * 0.25) % 1);
        const targetPos = TOOL_NODES[i % TOOL_NODES.length].pos;
        
        // Interpolate outward from [0, 0, 0] to targetPos
        mesh.position.x = targetPos[0] * progress;
        mesh.position.y = targetPos[1] * progress;
        mesh.position.z = targetPos[2] * progress;
        mesh.scale.setScalar(Math.sin(progress * Math.PI) * 1.2 + 0.2);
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

      <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.15} floatingRange={[-0.015, 0.015]}>
        <group ref={groupRef} position={[0, 0, 0]} scale={0.88}>
          
          {/* Base Coordinate Ground Datum Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
            <torusGeometry args={[2.2, 0.01, 16, 64]} />
            <meshStandardMaterial color="#27272a" roughness={0.3} metalness={0.8} />
          </mesh>

          {/* Central AI Reasoning Core (Dodecahedron Quartz Matrix) */}
          <group
            ref={coreRef}
            position={[0, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode?.("Reasoning Core — Autonomous Router");
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            {/* Outer Refractive Quartz Shell */}
            <mesh>
              <dodecahedronGeometry args={[0.48, 0]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.85}
                opacity={1}
                transparent
                roughness={0.03}
                metalness={0.15}
                ior={1.54}
                thickness={0.75}
                specularIntensity={1.0}
                specularColor="#ffffff"
                clearcoat={1.0}
              />
            </mesh>

            {/* Inner Specular Platinum Agentic Decision Kernel */}
            <mesh>
              <octahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#38bdf8"
                emissiveIntensity={0.9}
                metalness={0.95}
                roughness={0.04}
              />
            </mesh>

            {/* Central Emissive Pulse Pip */}
            <mesh>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={1.2}
                metalness={0.2}
              />
            </mesh>
          </group>

          {/* Outer Gyroscopic Bezel Ring around Central Core */}
          <group ref={gimbalRef}>
            <mesh>
              <torusGeometry args={[0.74, 0.016, 16, 64]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.95} roughness={0.08} />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[0.62, 0.012, 16, 48]} />
              <meshStandardMaterial color="#71717a" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>

          {/* Satellite Tool Routing Nodes & Laser Interconnects */}
          {TOOL_NODES.map((tool) => {
            const isHighlighted = selectedNode === tool.name;
            return (
              <group key={tool.id}>
                {/* Laser Interconnect Bus Rail from Center to Tool Node */}
                <line>
                  <bufferGeometry>
                    <bufferAttribute
                      attach="attributes-position"
                      args={[new Float32Array([0, 0, 0, tool.pos[0], tool.pos[1], tool.pos[2]]), 3]}
                    />
                  </bufferGeometry>
                  <lineBasicMaterial
                    color={isHighlighted ? "#ffffff" : tool.color}
                    transparent
                    opacity={isHighlighted ? 0.9 : 0.4}
                    linewidth={1.5}
                  />
                </line>

                {/* Satellite Tool Pod */}
                <group
                  position={tool.pos as [number, number, number]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode?.(tool.name);
                  }}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = "pointer";
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = "default";
                  }}
                >
                  {/* Tool Chassis Node */}
                  <mesh>
                    <boxGeometry args={[0.26, 0.22, 0.26]} />
                    <meshStandardMaterial
                      color={isHighlighted ? "#ffffff" : "#18181b"}
                      metalness={0.92}
                      roughness={0.12}
                    />
                  </mesh>

                  {/* Polished Titanium Top Bezel */}
                  <mesh position={[0, 0.12, 0]}>
                    <boxGeometry args={[0.2, 0.02, 0.2]} />
                    <meshStandardMaterial color="#e4e4e7" metalness={0.95} roughness={0.08} />
                  </mesh>

                  {/* Emissive Tool Activity Indicator */}
                  <mesh position={[0, 0.14, 0]}>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshStandardMaterial
                      color="#ffffff"
                      emissive={tool.color}
                      emissiveIntensity={isHighlighted ? 1.4 : 0.8}
                      metalness={0.4}
                      roughness={0.1}
                    />
                  </mesh>

                  {/* Micro Base Ring */}
                  <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.18, 0.008, 12, 32]} />
                    <meshStandardMaterial color={tool.color} metalness={0.8} roughness={0.2} />
                  </mesh>
                </group>
              </group>
            );
          })}

          {/* Kinetic Packet Stream (Simulated Live Data Flow) */}
          <group ref={packetsRef}>
            {TOOL_NODES.map((tool, idx) => (
              <mesh key={`packet-${idx}`}>
                <sphereGeometry args={[0.035, 12, 12]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={tool.color}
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
