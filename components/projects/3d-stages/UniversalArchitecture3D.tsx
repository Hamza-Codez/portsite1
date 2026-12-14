"use client";

import * as React from "react";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ProjectCaseStudy } from "@/lib/case-studies";

interface UniversalArchitecture3DProps {
  study: ProjectCaseStudy;
  onSelectNode?: (nodeName: string | null) => void;
  selectedNode?: string | null;
  isSimulating?: boolean;
}

export function UniversalArchitecture3D({
  study,
  onSelectNode,
  selectedNode,
  isSimulating = true,
}: UniversalArchitecture3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Group>(null);

  const nodes = study.architecture.diagramNodes;

  // Category-aware color theme
  const themeColor = useMemo(() => {
    switch (study.category) {
      case "AI & Agents":
        return "#38bdf8";
      case "Full-Stack":
        return "#1877F2";
      case "Frontend":
        return "#34d399";
      case "Academic":
        return "#a78bfa";
      default:
        return "#B89A62";
    }
  }, [study.category]);

  // Compute node positions arranged along a radial ring
  const nodePositions = useMemo(() => {
    const count = nodes.length;
    const radius = 1.35;
    return nodes.map((node, i) => {
      const angle = (i * 2 * Math.PI) / count - Math.PI / 2;
      return {
        ...node,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle * 2) * 0.15,
        z: Math.sin(angle) * radius,
      };
    });
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.12 + 0.15;
      groupRef.current.rotation.x = 0.35 + Math.cos(state.clock.elapsedTime * 0.15) * 0.05;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }

    if (packetsRef.current && isSimulating) {
      const children = packetsRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh;
        const targetNode = nodePositions[i % nodePositions.length];
        const progress = (state.clock.elapsedTime * 0.7 + i * 0.25) % 1;
        mesh.position.x = targetNode.x * progress;
        mesh.position.y = targetNode.y * progress;
        mesh.position.z = targetNode.z * progress;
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
          
          {/* Base Coordinate Ground Datum Ring */}
          <group ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <torusGeometry args={[1.35, 0.012, 16, 64]} />
              <meshStandardMaterial color="#3f3f46" metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.9, 0.008, 16, 48]} />
              <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>

          {/* Central System Hub (Quartz Core) */}
          <group ref={coreRef} position={[0, 0, 0]}>
            <mesh>
              <octahedronGeometry args={[0.32, 0]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.85}
                opacity={1}
                transparent
                roughness={0.03}
                metalness={0.15}
                ior={1.54}
                thickness={0.65}
                clearcoat={1.0}
              />
            </mesh>

            {/* Hub Central Indicator */}
            <mesh>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={themeColor}
                emissiveIntensity={1.0}
                metalness={0.5}
              />
            </mesh>
          </group>

          {/* Subsystem Nodes Array */}
          {nodePositions.map((node, idx) => {
            const isHighlighted = selectedNode === node.name;

            return (
              <group key={node.name}>
                {/* Interconnect Bus Line from Center */}
                <line>
                  <bufferGeometry>
                    <bufferAttribute
                      attach="attributes-position"
                      args={[new Float32Array([0, 0, 0, node.x, node.y, node.z]), 3]}
                    />
                  </bufferGeometry>
                  <lineBasicMaterial
                    color={isHighlighted ? "#ffffff" : themeColor}
                    transparent
                    opacity={isHighlighted ? 0.9 : 0.35}
                    linewidth={1.5}
                  />
                </line>

                {/* Subsystem Node Pod */}
                <group
                  position={[node.x, node.y, node.z]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode?.(node.name);
                  }}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = "pointer";
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = "default";
                  }}
                >
                  {/* Outer Die Block */}
                  <mesh>
                    <boxGeometry args={[0.28, 0.22, 0.28]} />
                    <meshStandardMaterial
                      color={isHighlighted ? "#ffffff" : "#18181b"}
                      metalness={0.92}
                      roughness={0.12}
                    />
                  </mesh>

                  {/* Top Polished Cap */}
                  <mesh position={[0, 0.12, 0]}>
                    <boxGeometry args={[0.22, 0.02, 0.22]} />
                    <meshStandardMaterial color="#e4e4e7" metalness={0.96} roughness={0.06} />
                  </mesh>

                  {/* Telemetry Emitter */}
                  <mesh position={[0, 0.14, 0]}>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshStandardMaterial
                      color="#ffffff"
                      emissive={themeColor}
                      emissiveIntensity={isHighlighted ? 1.5 : 0.8}
                      metalness={0.4}
                    />
                  </mesh>
                </group>
              </group>
            );
          })}

          {/* Kinetic Data Packets */}
          <group ref={packetsRef}>
            {nodePositions.map((_, idx) => (
              <mesh key={`univ-packet-${idx}`}>
                <sphereGeometry args={[0.035, 12, 12]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={themeColor}
                  emissiveIntensity={1.4}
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
