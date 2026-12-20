"use client";

import * as React from "react";
import { ArchitectureNode } from "@/lib/case-studies";
import { canHoverPointer } from "@/lib/useMediaQuery";

interface ArchitectureDiagramProps {
  nodes: readonly ArchitectureNode[];
  dataFlowDescription: string;
}

export function ArchitectureDiagram({
  nodes,
  dataFlowDescription,
}: ArchitectureDiagramProps) {
  const [activeNodeIndex, setActiveNodeIndex] = React.useState<number | null>(
    null
  );

  return (
    <div className="relative border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] p-5 sm:p-7 rounded-none">
      {/* Schematic Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
          SYSTEM SUBSYSTEMS &amp; TOPOLOGY
        </span>
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
          {nodes.length} MODULES VERIFIED
        </span>
      </div>

      {/* Node Flow Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, i) => {
          const isActive = activeNodeIndex === i;

          return (
            <div
              key={node.name}
              onClick={() =>
                setActiveNodeIndex((prev) => (prev === i ? null : i))
              }
              onMouseEnter={() => {
                if (canHoverPointer()) setActiveNodeIndex(i);
              }}
              onMouseLeave={() => {
                if (canHoverPointer()) setActiveNodeIndex(null);
              }}
              className={`flex flex-col justify-between border p-4 transition-colors cursor-pointer rounded-none ${
                isActive
                  ? "border-[#E63216] bg-[#121316]"
                  : "border-[rgba(244,243,239,0.14)] bg-[#121316] hover:border-[rgba(244,243,239,0.3)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]">
                    MOD_{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
                    SUB_{i + 1}
                  </span>
                </div>

                <h4 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold uppercase tracking-[-0.02em] text-[#FFFFFF]">
                  {node.name}
                </h4>

                <p className="mt-1 font-sans text-[14px] leading-[1.5] text-[#FFFFFF]">
                  {node.role}
                </p>
              </div>

              <div className="mt-4 border-t border-[rgba(244,243,239,0.14)] pt-2.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] truncate block">
                  {node.tech}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Flow Description Box */}
      <div className="mt-6 border border-[rgba(244,243,239,0.14)] bg-[#121316] p-4 rounded-none">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-1">
          DATA FLOW EXECUTION
        </p>
        <p className="font-sans text-[14px] leading-[1.55] text-[#FFFFFF] max-w-[58ch]">
          {dataFlowDescription}
        </p>
      </div>
    </div>
  );
}
