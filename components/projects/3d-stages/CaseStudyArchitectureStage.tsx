"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView } from "framer-motion";
import { ProjectCaseStudy } from "@/lib/case-studies";
import dynamic from "next/dynamic";

const ApertureArchitecture3D = dynamic(
  () =>
    import("./ApertureArchitecture3D").then((m) => m.ApertureArchitecture3D),
  { ssr: false }
);
const StockEaseArchitecture3D = dynamic(
  () =>
    import("./StockEaseArchitecture3D").then((m) => m.StockEaseArchitecture3D),
  { ssr: false }
);
const JoyCartArchitecture3D = dynamic(
  () => import("./JoyCartArchitecture3D").then((m) => m.JoyCartArchitecture3D),
  { ssr: false }
);
const UniversalArchitecture3D = dynamic(
  () =>
    import("./UniversalArchitecture3D").then(
      (m) => m.UniversalArchitecture3D
    ),
  { ssr: false }
);

interface CaseStudyArchitectureStageProps {
  study: ProjectCaseStudy;
}

export function CaseStudyArchitectureStage({
  study,
}: CaseStudyArchitectureStageProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(true);
  const [cameraKey, setCameraKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "100px" });

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeNodeDetails = React.useMemo(() => {
    if (!selectedNode) return null;
    return (
      study.architecture.diagramNodes.find(
        (n) =>
          selectedNode.toLowerCase().includes(n.name.toLowerCase()) ||
          n.name.toLowerCase().includes(selectedNode.toLowerCase())
      ) || {
        name: selectedNode,
        role: "Core Architectural Subsystem",
        tech: study.techStack[0] || "Verified Engine",
      }
    );
  }, [selectedNode, study]);

  const handleResetCamera = () => {
    setCameraKey((prev) => prev + 1);
    setSelectedNode(null);
  };

  return (
    <div
      ref={containerRef}
      className="relative mb-14 w-full border border-[rgba(244,243,239,0.14)] bg-[#121316] text-[#F4F3EF] select-none rounded-none"
    >
      {/* Control Bar Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] px-4 py-3 sm:px-6">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF]">
            3D TOPOLOGY WORKBENCH
          </span>
          <p className="font-mono text-[11px] text-[#FFFFFF] mt-0.5">
            INTERACTIVE SUBSYSTEMS // DRAG TO ORBIT · SCROLL TO ZOOM
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Simulation Toggle Button */}
          <button
            type="button"
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] border rounded-none transition-colors cursor-pointer ${
              isSimulating
                ? "border-[#E63216] bg-[#E63216] text-[#F4F3EF]"
                : "border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] text-[#FFFFFF] hover:text-[#F4F3EF]"
            }`}
          >
            {isSimulating ? "FLOW // ACTIVE" : "FLOW // PAUSED"}
          </button>

          {/* Reset Camera Button */}
          <button
            type="button"
            onClick={handleResetCamera}
            className="px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] text-[#FFFFFF] hover:text-[#F4F3EF] hover:border-[rgba(244,243,239,0.3)] rounded-none transition-colors cursor-pointer"
          >
            RESET
          </button>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[290px] sm:h-[350px] md:h-[390px] w-full bg-[#0A0A0B]">
        {mounted ? (
          <Canvas
            key={cameraKey}
            frameloop={isInView ? "always" : "demand"}
            camera={{ position: [0, 0, 3.4], fov: 40 }}
            dpr={[1, 1.5]}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "high-performance",
            }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.75} />
            <directionalLight
              position={[4, 7, 5]}
              intensity={2.0}
              color="#ffffff"
            />
            <directionalLight
              position={[-4, -3, -2]}
              intensity={0.45}
              color="#71717a"
            />
            <pointLight
              position={[0, 0, 1.5]}
              intensity={0.8}
              color="#ffffff"
              distance={6}
            />

            {study.slug === "aperture" && (
              <ApertureArchitecture3D
                onSelectNode={setSelectedNode}
                selectedNode={selectedNode}
                isSimulating={isSimulating}
              />
            )}
            {study.slug === "stockease" && (
              <StockEaseArchitecture3D
                onSelectNode={setSelectedNode}
                selectedNode={selectedNode}
                isSimulating={isSimulating}
              />
            )}
            {study.slug === "joycart" && (
              <JoyCartArchitecture3D
                onSelectNode={setSelectedNode}
                selectedNode={selectedNode}
                isSimulating={isSimulating}
              />
            )}
            {!["aperture", "stockease", "joycart"].includes(study.slug) && (
              <UniversalArchitecture3D
                study={study}
                onSelectNode={setSelectedNode}
                selectedNode={selectedNode}
                isSimulating={isSimulating}
              />
            )}
          </Canvas>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-[11px] text-[#FFFFFF]">
            3D ARCHITECTURE TOPOLOGY // INITIALIZING WORKBENCH
          </div>
        )}
      </div>

      {/* Telemetry Footer */}
      <div className="relative z-10 border-t border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] px-4 py-3 sm:px-6">
        {activeNodeDetails ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
                {activeNodeDetails.name}
              </span>
              <span className="font-mono text-[11px] text-[#FFFFFF]">
                {activeNodeDetails.tech}
              </span>
              <span className="font-sans text-xs text-[#F4F3EF]">
                — {activeNodeDetails.role}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#F4F3EF] cursor-pointer"
            >
              CLEAR SELECTION
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between font-mono text-[11px] text-[#FFFFFF]">
            <span>
              CLICK OR HOVER 3D NODES TO INSPECT ROLE &amp; CONTRACT
            </span>
            <span>
              {study.architecture.diagramNodes.length} MODULES IN GRAPH
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
