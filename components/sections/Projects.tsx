"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { canHoverPointer } from "@/lib/useMediaQuery";
import {
  CASE_STUDIES,
  type ProjectCaseStudy,
  type ProjectCategory,
} from "@/lib/case-studies";

const CATEGORIES: readonly (ProjectCategory | "All")[] = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Frontend",
  "Academic",
] as const;
  
const PREVIEW_FALLBACKS: Record<string, string> = {
  "farm-uaf": "/assets/project/previews/farm-uaf.webp",
  essentify: "/assets/project/previews/essentify.webp",
  stockease: "/assets/project/previews/stockease.webp",
  "climate-tracker": "/assets/project/previews/climate-tracker.webp",
  "global-mart": "/assets/project/previews/global-mart.webp",
  frenzyflix: "/assets/project/previews/frenzyflix.webp",
  "japan-business-directory": "/assets/project/previews/directory.png",
};

function getDesktopGridClass(count: number): string {
  if (count >= 9) return "lg:grid-cols-5 lg:grid-rows-2";
  if (count >= 5) return "lg:grid-cols-4 lg:grid-rows-2";
  if (count === 4) return "lg:grid-cols-4 lg:grid-rows-1";
  if (count === 3) return "lg:grid-cols-3 lg:grid-rows-1";
  if (count === 2) return "lg:grid-cols-2 lg:grid-rows-1";
  return "lg:grid-cols-1 lg:grid-rows-1 lg:max-w-3xl lg:mx-auto";
}

export function Projects() {
  const [activeCategory, setActiveCategory] = React.useState<
    ProjectCategory | "All"
  >("All");
  const [hoveredSlug, setHoveredSlug] = React.useState<string | null>(null);
  const [imageErrors, setImageErrors] = React.useState<Record<string, boolean>>(
    {}
  );

  const wallRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLElement | null>>({});
  const imgRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const idxRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const titleRefs = React.useRef<Record<string, HTMLHeadingElement | null>>({});
  const actionRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeProject = React.useMemo<ProjectCaseStudy | null>(() => {
    if (!hoveredSlug) return null;
    return filteredProjects.find((p) => p.slug === hoveredSlug) ?? null;
  }, [filteredProjects, hoveredSlug]);

  const handleCategoryChange = (cat: ProjectCategory | "All") => {
    setHoveredSlug(null);
    setActiveCategory(cat);
  };

  // Initialize GSAP resting states cleanly whenever filtered set changes
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      filteredProjects.forEach((p) => {
        const slug = p.slug;
        const cardEl = cardRefs.current[slug];
        const imgEl = imgRefs.current[slug];
        const seamEl = seamRefs.current[slug];
        const idxEl = idxRefs.current[slug];
        const titleEl = titleRefs.current[slug];
        const actionEl = actionRefs.current[slug];
        const fumeEl = fumeRefs.current[slug];

        if (cardEl) gsap.set(cardEl, { y: 0, scale: 1, opacity: 1, zIndex: 1 });
        if (imgEl) gsap.set(imgEl, { scale: 1, y: 0 });
        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (idxEl) gsap.set(idxEl, { x: 0 });
        if (titleEl) gsap.set(titleEl, { y: 0 });
        if (actionEl) gsap.set(actionEl, { x: -6, opacity: 0 });
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0,
            scale: 0.92,
            transformOrigin: "bottom right",
          });
        }
      });
    }, wallRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  // Orchestrate GSAP Planar Elevation + 4-Layer Inner Shiftings + Neighbor Spotlight
  React.useEffect(() => {
    filteredProjects.forEach((p) => {
      const slug = p.slug;
      const isHovered = hoveredSlug === slug;
      const isIdle = hoveredSlug === null;

      const cardEl = cardRefs.current[slug];
      const imgEl = imgRefs.current[slug];
      const seamEl = seamRefs.current[slug];
      const idxEl = idxRefs.current[slug];
      const titleEl = titleRefs.current[slug];
      const actionEl = actionRefs.current[slug];
      const fumeEl = fumeRefs.current[slug];

      if (cardEl) {
        gsap.to(cardEl, {
          y: isHovered ? -8 : 0,
          scale: isHovered ? 1.035 : isIdle ? 1 : 0.985,
          opacity: isHovered || isIdle ? 1 : 0.42,
          zIndex: isHovered ? 30 : 1,
          duration: isHovered ? 0.48 : 0.44,
          ease: isHovered ? "power3.out" : "power2.out",
          overwrite: "auto",
        });
      }

      if (imgEl) {
        gsap.to(imgEl, {
          scale: isHovered ? 1.08 : 1,
          y: isHovered ? -4 : 0,
          duration: isHovered ? 0.65 : 0.5,
          ease: isHovered ? "power3.out" : "power2.out",
          overwrite: "auto",
        });
      }

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: isHovered ? 0.42 : 0.35,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (idxEl) {
        gsap.to(idxEl, {
          x: isHovered ? 5 : 0,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (titleEl) {
        gsap.to(titleEl, {
          y: isHovered ? -3 : 0,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (actionEl) {
        gsap.to(actionEl, {
          x: isHovered ? 0 : -6,
          opacity: isHovered ? 1 : 0,
          duration: isHovered ? 0.42 : 0.28,
          ease: isHovered ? "power3.out" : "power2.in",
          overwrite: "auto",
        });
      }

      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.92,
          duration: isHovered ? 0.52 : 0.38,
          ease: isHovered ? "sine.out" : "sine.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSlug, filteredProjects]);

  const gridClass = getDesktopGridClass(filteredProjects.length);

  return (
    <section
      id="projects"
      aria-label="Selected Works Gallery Wall"
      className="relative w-full bg-[#0A0A0B] text-[#F4F3EF] border-b border-[rgba(244,243,239,0.14)] h-auto lg:h-[100dvh] lg:max-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-20 pb-8 lg:pb-5 px-4 sm:px-6 lg:px-8 overflow-x-clip rounded-none"
    >
      <div className="w-full max-w-7xl mx-auto flex-1 min-h-0 flex flex-col justify-between gap-4">
        {/* Compact Single-Row Top Datum Header & Category Filters */}
        <div className="border-b border-[rgba(244,243,239,0.14)] pb-3 flex flex-col lg:flex-row lg:items-end justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              03 / SELECTED WORKS
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(1.65rem,2.8vw,2.35rem)] text-[#F4F3EF]">
              Selected Systems.
            </h2>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 min-w-0">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar whitespace-nowrap -mx-1 px-1 pb-0.5">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === "All"
                    ? CASE_STUDIES.length
                    : CASE_STUDIES.filter((p) => p.category === cat).length;
                const isSelected = activeCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[40px] inline-flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] pb-1 border-b-2 transition-colors rounded-none cursor-pointer shrink-0 ${
                      isSelected
                        ? "border-[#E63216] text-[#F4F3EF]"
                        : "border-transparent text-[#FFFFFF] hover:text-[#F4F3EF]"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <Link
              href="/projects"
              className="hidden sm:inline-block shrink-0 pl-4 border-l border-[rgba(244,243,239,0.14)] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] transition-colors rounded-none"
            >
              Archive ({CASE_STUDIES.length}) →
            </Link>
          </div>
        </div>

        {/* Single-Viewport Architectural Gallery Wall (5x2 Desktop / 1-2 Col Mobile) */}
        <div
          ref={wallRef}
          onMouseLeave={() => {
            if (canHoverPointer()) setHoveredSlug(null);
          }}
          className={`flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-3 lg:py-1`}
        >
          {filteredProjects.map((project, idx) => {
            const isRedFrame = idx % 2 === 0;
            const isHovered = hoveredSlug === project.slug;
            const fallbackPath =
              project.evidence.previewImage ??
              PREVIEW_FALLBACKS[project.slug] ??
              `/assets/project/previews/${project.slug}.png`;
            const previewImage = imageErrors[project.slug]
              ? "/assets/project/previews/aperture.png"
              : fallbackPath;

            return (
              <div
                key={project.slug}
                data-velocity-frame={idx % 2 === 0 ? "1" : "-1"}
                className="h-full min-h-0"
              >
                <article
                  ref={(el) => {
                    cardRefs.current[project.slug] = el;
                  }}
                  onMouseEnter={() => {
                    if (canHoverPointer()) setHoveredSlug(project.slug);
                  }}
                  className={`relative h-full min-h-0 bg-[#121316] border transition-colors duration-300 rounded-none ${
                    isHovered
                      ? "border-[#E63216]"
                      : isRedFrame
                      ? "border-[rgba(230,50,22,0.48)]"
                      : "border-[rgba(244,243,239,0.18)]"
                  }`}
                >
                {/* Layer 1: GSAP 2px Vermilion Top Scan-Rule */}
                <span
                  ref={(el) => {
                    seamRefs.current[project.slug] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
                />

                <Link
                  href={`/projects/${project.slug}`}
                  className="flex flex-col h-full min-h-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#E63216]"
                >
                  {/* Layer 2: Unobstructed Image Aperture with GSAP Counter-Parallax */}
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-0 w-full overflow-hidden bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.12)]">
                    <div
                      ref={(el) => {
                        imgRefs.current[project.slug] = el;
                      }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={previewImage}
                        alt={`${project.title} Preview`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 20vw"
                        className="object-cover object-top"
                        onError={() =>
                          setImageErrors((prev) => ({
                            ...prev,
                            [project.slug]: true,
                          }))
                        }
                      />
                    </div>
                  </div>

                  {/* Layer 3: Compact Architectural Spec Footer + Grounded Fume */}
                  <div className="relative bg-[#0A0A0B] px-3.5 py-2.5 sm:py-3 shrink-0 overflow-hidden">
                    {/* Layer 4: Grounded Bottom-Right Vermilion Corner Fume */}
                    <div
                      ref={(el) => {
                        fumeRefs.current[project.slug] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 select-none z-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 170px 75px at 100% 100%, rgba(230, 50, 22, 0.50) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.04) 68%, transparent 82%)",
                      }}
                    />

                    <div className="relative z-10 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span
                          ref={(el) => {
                            idxRefs.current[project.slug] = el;
                          }}
                          className={`block font-mono text-[11px] font-medium uppercase tracking-[0.08em] truncate ${
                            isRedFrame ? "text-[#E63216]" : "text-[#FFFFFF]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")} //{" "}
                          {project.category}
                        </span>
                        <h3
                          ref={(el) => {
                            titleRefs.current[project.slug] = el;
                          }}
                          className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] text-sm xl:text-[15px] text-[#F4F3EF] truncate mt-0.5"
                        >
                          {project.title}
                        </h3>
                      </div>

                      <span
                        ref={(el) => {
                          actionRefs.current[project.slug] = el;
                        }}
                        className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216] shrink-0"
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                </Link>
                </article>
              </div>
            );
          })}
        </div>

        {/* Bottom Live Inspection Datum Bar */}
        <div className="border-t border-[rgba(244,243,239,0.14)] pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 min-h-[34px]">
          {activeProject ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216] shrink-0">
                  {activeProject.title}
                </span>
                <p className="font-sans text-xs text-[#FFFFFF] truncate">
                  {activeProject.tagline}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF]">
                  {activeProject.techStack.slice(0, 4).join(" · ")}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF]">
                  {activeProject.year}
                </span>
              </div>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                <span className="lg:hidden">
                  EXHIBITION WALL // {filteredProjects.length} SYSTEMS — TAP ANY
                  FRAME TO INSPECT
                </span>
                <span className="hidden lg:inline">
                  EXHIBITION WALL // {filteredProjects.length} SYSTEMS — HOVER
                  ANY FRAME TO ELEVATE &amp; INSPECT
                </span>
              </span>
              <Link
                href="/projects"
                className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center sm:justify-start px-4 py-2 sm:p-0 border border-[rgba(244,243,239,0.18)] sm:border-0 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] hover:border-[#E63216] transition-colors rounded-none"
              >
                Full Case Archive ({CASE_STUDIES.length}) →
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
