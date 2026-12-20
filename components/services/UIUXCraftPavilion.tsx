"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DeliverableLedger } from "@/components/services/DeliverableLedger";
import { DomainPavilion } from "@/lib/types";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

interface PavilionProps {
  pavilion: DomainPavilion;
}

export function UIUXCraftPavilion({ pavilion }: PavilionProps) {
  const bv = pavilion.businessValue;
  const primaryProject = pavilion.proofProjects[0];

  return (
    <section
      id="ui-ux"
      aria-label={pavilion.title}
      className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] border-b border-[rgba(244,243,239,0.14)] py-16 sm:py-24 rounded-none overflow-hidden"
    >
      {/* Subtle Red Corner Fume Radiating from Bottom-Right Corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[360px] sm:w-[520px] h-[280px] sm:h-[400px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.10) 40%, transparent 70%)",
        }}
      />

      <Container className="max-w-7xl relative z-10">
        {/* Perimeter Coordinate */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            DOMAIN {pavilion.domainNumber} · DESIGN SYSTEMS &amp; INTERACTION
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            {bv?.turnaround ?? "2–3 WEEKS DELIVERY"}
          </span>
        </div>

        {/* Domain Heading & Value Headline */}
        <div className="mb-12 sm:mb-16">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[#FFFFFF] mb-4">
            {pavilion.title}.
          </h2>
          <p className="font-sans text-[16px] sm:text-[18px] leading-[1.55] text-[#FFFFFF] max-w-[58ch]">
            {bv?.headline ?? pavilion.tagline}
          </p>
        </div>

        {/* 2-Column Un-nested Editorial Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Business Value, Primary ROI Metric & Mini Stack */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] block mb-2">
                01 · BUSINESS OUTCOME
              </span>
              <p className="font-sans text-[15px] sm:text-base leading-[1.6] text-[#FFFFFF] max-w-[42ch]">
                {bv?.description ?? pavilion.thesis.architecturalSolution}
              </p>
            </div>

            {/* Primary ROI Metric Plate */}
            {bv?.primaryMetric && (
              <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-6 rounded-none">
                <span className="font-mono text-[clamp(2.5rem,5vw,3.5rem)] font-bold tracking-tight text-[#E63216] leading-none block mb-2">
                  {bv.primaryMetric.value}
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                  {bv.primaryMetric.label}
                </span>
                <p className="font-sans text-[14px] leading-[1.5] text-[#FFFFFF]">
                  {bv.primaryMetric.context}
                </p>
              </div>
            )}

            {/* Mini Stack Ribbon: Plain Inline Monospace String */}
            <div className="border-t border-[rgba(244,243,239,0.14)] pt-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                STACK SEGMENT
              </span>
              <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#FFFFFF]">
                {bv?.miniStack ?? "Tailwind CSS · Radix UI · Framer Motion · Figma"}
              </p>
            </div>

            {/* Action & Proof Link */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/#contact"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#E63216] hover:bg-[#cf2b12] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
              >
                <span>Initiate Domain Scope</span>
                <DirectionalArrow direction="right" />
              </Link>
              {primaryProject?.live && (
                <a
                  href={primaryProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
                >
                  <span>Live Product: {primaryProject.title}</span>
                  <DirectionalArrow direction="up-right" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: 3 Core Deliverables Ledger */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-4">
              02 · WHAT YOU RECEIVE — DELIVERY PACKAGE
            </span>

            <DeliverableLedger
              deliverables={bv?.coreDeliverables ?? []}
              surface="elevated"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
