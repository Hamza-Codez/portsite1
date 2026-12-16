"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { CASE_STUDIES } from "@/lib/case-studies";

const CATEGORIES = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Frontend",
  "Academic",
] as const;

export type GalleryViewMode = "gallery" | "index";

interface ProjectGalleryHeaderProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  filteredCount: number;
  viewMode: GalleryViewMode;
  onChangeViewMode: (mode: GalleryViewMode) => void;
}

export function ProjectGalleryHeader({
  activeCategory,
  onSelectCategory,
  filteredCount,
  viewMode,
  onChangeViewMode,
}: ProjectGalleryHeaderProps) {
  return (
    <header className="relative w-full bg-[#0A0A0B] text-[#F4F3EF] pt-20 sm:pt-24 lg:pt-24 pb-0 border-b border-[rgba(244,243,239,0.14)] rounded-none overflow-hidden">
      {/* Red Corner Fume Shadow Radiating from Bottom-Left Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.46) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      {/* Red Corner Fume Shadow Radiating from Top-Right Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.46) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      <Container className="max-w-7xl relative z-10">
        {/* Top Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-8 sm:mb-10">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            01 / ARCHIVE
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            {CASE_STUDIES.length} SYSTEMS INDEXED // 2026
          </span>
        </div>

        {/* Display Headline & Concise Summary */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2.25rem,6vw,5rem)] text-[#FFFFFF]">
            Selected Works.
          </h1>
          <p className="mt-4 font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[44ch]">
            Production AI agents, relational inventory engines, real-time web
            interfaces, and academic systems architectures.
          </p>
        </div>

        {/* Flush Bottom Datum Strip: Category Filters + GALLERY/INDEX View Switch */}
        <div className="border-t border-[rgba(244,243,239,0.14)] py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap -mx-1 px-1">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? CASE_STUDIES.length
                  : CASE_STUDIES.filter((c) => c.category === cat).length;
              const isSelected = activeCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`min-h-[40px] shrink-0 px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none cursor-pointer ${isSelected
                    ? "bg-[#E63216] text-[#FFFFFF]"
                    : "bg-transparent text-[#FFFFFF] hover:border-[#E63216] border border-[rgba(244,243,239,0.18)]"
                    }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              SHOWING {String(filteredCount).padStart(2, "0")} /{" "}
              {String(CASE_STUDIES.length).padStart(2, "0")}
            </span>

            {/* Dual-View Mode Switcher */}
            <div
              role="group"
              aria-label="Archive View Mode"
              className="inline-flex border border-[rgba(244,243,239,0.22)] rounded-none"
            >
              <button
                type="button"
                aria-pressed={viewMode === "gallery"}
                onClick={() => onChangeViewMode("gallery")}
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none cursor-pointer ${viewMode === "gallery"
                  ? "bg-[#FFFFFF] text-[#0A0A0B]"
                  : "bg-transparent text-[#FFFFFF] hover:text-[#E63216]"
                  }`}
              >
                GALLERY
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "index"}
                onClick={() => onChangeViewMode("index")}
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] border-l border-[rgba(244,243,239,0.22)] transition-colors rounded-none cursor-pointer ${viewMode === "index"
                  ? "bg-[#FFFFFF] text-[#0A0A0B]"
                  : "bg-transparent text-[#FFFFFF] hover:text-[#E63216]"
                  }`}
              >
                INDEX
              </button>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
