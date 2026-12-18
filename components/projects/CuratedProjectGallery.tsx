"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { CASE_STUDIES, type ProjectCaseStudy } from "@/lib/case-studies";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import {
  ProjectGalleryHeader,
  type GalleryViewMode,
} from "./ProjectGalleryHeader";
import { Container } from "@/components/Container";

const PREVIEW_FALLBACKS: Record<string, string> = {
  "farm-uaf": "/assets/project/previews/farm-uaf.webp",
  essentify: "/assets/project/previews/essentify.webp",
  stockease: "/assets/project/previews/stockease.webp",
  "climate-tracker": "/assets/project/previews/climate-tracker.webp",
  "global-mart": "/assets/project/previews/global-mart.webp",
  frenzyflix: "/assets/project/previews/frenzyflix.webp",
  "japan-business-directory": "/assets/project/previews/directory.png",
};

function resolvePreview(
  study: ProjectCaseStudy,
  errored: Record<string, boolean>
): string {
  if (errored[study.slug]) return "/assets/project/previews/aperture.png";
  return (
    study.evidence.previewImage ??
    PREVIEW_FALLBACKS[study.slug] ??
    `/assets/project/previews/${study.slug}.png`
  );
}

export function CuratedProjectGallery() {
  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [viewMode, setViewMode] = React.useState<GalleryViewMode>("gallery");
  const [hoveredSlug, setHoveredSlug] = React.useState<string | null>(null);
  const [activeIndexSlug, setActiveIndexSlug] = React.useState<string>(
    CASE_STUDIES[0]?.slug ?? "aperture"
  );
  const [imageErrors, setImageErrors] = React.useState<Record<string, boolean>>(
    {}
  );

  const galleryRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLElement | null>>({});
  const imgRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  const filteredStudies = React.useMemo(() => {
    if (activeCategory === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const showFlagship = activeCategory === "All" && viewMode === "gallery";
  const flagshipStudies = React.useMemo(
    () => (showFlagship ? filteredStudies.slice(0, 2) : []),
    [showFlagship, filteredStudies]
  );
  const wallStudies = React.useMemo(
    () => (showFlagship ? filteredStudies.slice(2) : filteredStudies),
    [showFlagship, filteredStudies]
  );

  const activeIndexStudy = React.useMemo(() => {
    return (
      filteredStudies.find((s) => s.slug === activeIndexSlug) ??
      filteredStudies[0] ??
      null
    );
  }, [filteredStudies, activeIndexSlug]);

  const handleSelectCategory = (cat: string) => {
    setHoveredSlug(null);
    setActiveCategory(cat);
    const nextList =
      cat === "All"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((c) => c.category === cat);
    if (nextList[0]) {
      setActiveIndexSlug(nextList[0].slug);
    }
  };

  // Initialize GSAP resting states cleanly for GALLERY mode cards
  React.useEffect(() => {
    if (viewMode !== "gallery") return;
    const ctx = gsap.context(() => {
      filteredStudies.forEach((study) => {
        const slug = study.slug;
        const cardEl = cardRefs.current[slug];
        const imgEl = imgRefs.current[slug];
        const seamEl = seamRefs.current[slug];
        const fumeEl = fumeRefs.current[slug];

        if (cardEl) gsap.set(cardEl, { y: 0, scale: 1, opacity: 1 });
        if (imgEl) gsap.set(imgEl, { scale: 1, y: 0 });
        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.45,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
      });
    }, galleryRef);

    return () => ctx.revert();
  }, [filteredStudies, viewMode]);

  // Orchestrate GSAP hover elevation, image zoom, scan-rule draw, fume bloom & sibling spotlight
  React.useEffect(() => {
    if (viewMode !== "gallery") return;
    filteredStudies.forEach((study) => {
      const slug = study.slug;
      const isHovered = hoveredSlug === slug;
      const isIdle = hoveredSlug === null;

      const cardEl = cardRefs.current[slug];
      const imgEl = imgRefs.current[slug];
      const seamEl = seamRefs.current[slug];
      const fumeEl = fumeRefs.current[slug];

      if (cardEl) {
        gsap.to(cardEl, {
          y: isHovered ? -6 : 0,
          scale: isHovered ? 1.015 : isIdle ? 1 : 0.99,
          opacity: isHovered || isIdle ? 1 : 0.55,
          duration: isHovered ? 0.45 : 0.4,
          ease: isHovered ? "power3.out" : "power2.out",
          overwrite: "auto",
        });
      }

      if (imgEl) {
        gsap.to(imgEl, {
          scale: isHovered ? 1.06 : 1,
          y: isHovered ? -3 : 0,
          duration: isHovered ? 0.6 : 0.48,
          ease: isHovered ? "power3.out" : "power2.out",
          overwrite: "auto",
        });
      }

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: isHovered ? 0.44 : 0.35,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0.45,
          scale: isHovered ? 1 : 0.94,
          duration: isHovered ? 0.52 : 0.4,
          ease: isHovered ? "sine.out" : "sine.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSlug, filteredStudies, viewMode]);

  const markImageError = (slug: string) => {
    setImageErrors((prev) => ({ ...prev, [slug]: true }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F3EF]">
      <ProjectGalleryHeader
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        filteredCount={filteredStudies.length}
        viewMode={viewMode}
        onChangeViewMode={(mode) => {
          setHoveredSlug(null);
          setViewMode(mode);
        }}
      />

      {filteredStudies.length === 0 ? (
        <div className="py-24 text-center">
          <Container className="max-w-md">
            <div className="p-8 border border-[rgba(244,243,239,0.14)] bg-[#121316] rounded-none">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#FFFFFF]">
                No projects match category &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory("All")}
                className="mt-5 px-4 py-2.5 bg-[#E63216] hover:bg-[#c82910] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          </Container>
        </div>
      ) : viewMode === "gallery" ? (
        <div
          ref={galleryRef}
          onMouseLeave={() => { if (canHoverPointer()) setHoveredSlug(null); }}
          className="w-full"
        >
          {/* SECTION 1: FLAGSHIP EDITORIAL DIPTYCH (Top 2 Builds when "All" active) */}
          {showFlagship && flagshipStudies.length > 0 && (
            <section
              aria-label="Flagship Systems Exhibition"
              className="w-full bg-[#0A0A0B] py-12 sm:py-16 border-b border-[rgba(244,243,239,0.14)]"
            >
              <Container className="max-w-7xl">
                <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 mb-8">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                    01 · FLAGSHIP EXHIBITION
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E]">
                    PRIMARY PRODUCTION SYSTEMS
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {flagshipStudies.map((study, idx) => {
                    const isRedFrame = idx === 0;
                    const isHovered = hoveredSlug === study.slug;

                    return (
                      <article
                        key={study.slug}
                        ref={(el) => {
                          cardRefs.current[study.slug] = el;
                        }}
                        onMouseEnter={() => { if (canHoverPointer()) setHoveredSlug(study.slug); }}
                        className={`group relative flex flex-col justify-between bg-[#0A0A0B] border transition-colors duration-300 rounded-none ${
                          isHovered
                            ? "border-[#E63216]"
                            : isRedFrame
                            ? "border-[rgba(230,50,22,0.52)]"
                            : "border-[rgba(244,243,239,0.18)]"
                        }`}
                      >
                        {/* GSAP 2px Vermilion Top Scan-Rule */}
                        <span
                          ref={(el) => {
                            seamRefs.current[study.slug] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
                        />

                        {/* Unobstructed 16:10 Visual Plate */}
                        <Link
                          href={`/projects/${study.slug}`}
                          className="block relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B]"
                        >
                          <div
                            ref={(el) => {
                              imgRefs.current[study.slug] = el;
                            }}
                            className="relative w-full h-full"
                          >
                            <Image
                              src={resolvePreview(study, imageErrors)}
                              alt={`${study.title} Preview`}
                              fill
                              priority
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-cover object-top"
                              onError={() => markImageError(study.slug)}
                            />
                          </div>
                        </Link>

                        {/* Spacious Editorial Body + Grounded Corner Fume */}
                        <div className="relative bg-[#0A0A0B] p-6 sm:p-8 flex-1 flex flex-col justify-between overflow-hidden">
                          <div
                            ref={(el) => {
                              fumeRefs.current[study.slug] = el;
                            }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 select-none z-0"
                            style={{
                              background:
                                "radial-gradient(ellipse 300px 120px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                            }}
                          />

                          <Link
                            href={`/projects/${study.slug}`}
                            className="relative z-10 block space-y-3"
                          >
                            <div className="flex items-center justify-between gap-4">
                              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                                0{idx + 1} · {study.category}
                              </span>
                              <span className="font-mono tabular-nums text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E]">
                                {study.year}
                              </span>
                            </div>

                            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-[#FFFFFF] group-hover:text-[#F4F3EF] transition-colors">
                              {study.title}
                            </h2>

                            <p className="font-sans text-[15px] leading-[1.55] text-[#8A8A8E] max-w-[44ch]">
                              {study.tagline}
                            </p>
                          </Link>
                        </div>

                        {/* Flush Architectural Action Bar + Bold Corner Arrow Box */}
                        <div className="flex items-stretch justify-between border-t border-[rgba(244,243,239,0.14)] bg-[#121316]">
                          <div className="flex items-center gap-5 px-6 sm:px-8 py-3.5">
                            {study.evidence.liveUrl && (
                              <a
                                href={study.evidence.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E] hover:text-[#FFFFFF] transition-colors"
                              >
                                <span>Live</span>
                                <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {study.evidence.sourceUrl && (
                              <a
                                href={study.evidence.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E] hover:text-[#FFFFFF] transition-colors"
                              >
                                <span>Source</span>
                                <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>

                          <Link
                            href={`/projects/${study.slug}`}
                            aria-label={`Inspect ${study.title} case study`}
                            className="w-14 shrink-0 border-l border-[rgba(230,50,22,0.5)] bg-[#0A0A0B] flex items-center justify-center text-[#E63216] group-hover:bg-[linear-gradient(135deg,#FF5236_0%,#E63216_52%,#B9200A_100%)] group-hover:text-[#0A0A0B] transition-all duration-200 rounded-none"
                          >
                            <DirectionalArrow
                              direction="up-right"
                              className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </Container>
            </section>
          )}

          {/* SECTION 2: CURATED 3-COLUMN EXHIBITION WALL */}
          <section
            aria-label="Full Exhibition Wall"
            className="w-full bg-[#0A0A0B] py-12 sm:py-16 border-b border-[rgba(244,243,239,0.14)]"
          >
            <Container className="max-w-7xl">
              <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 mb-8">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                  {showFlagship
                    ? "02 · FULL EXHIBITION WALL"
                    : `01 · ${activeCategory.toUpperCase()} EXHIBITION`}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E]">
                  {wallStudies.length}{" "}
                  {wallStudies.length === 1 ? "SYSTEM" : "SYSTEMS"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wallStudies.map((study, idx) => {
                  const globalIdx = showFlagship ? idx + 2 : idx;
                  const isRedFrame = globalIdx % 2 === 0;
                  const isHovered = hoveredSlug === study.slug;

                  return (
                    <article
                      key={study.slug}
                      ref={(el) => {
                        cardRefs.current[study.slug] = el;
                      }}
                      onMouseEnter={() => { if (canHoverPointer()) setHoveredSlug(study.slug); }}
                      className={`group relative flex flex-col justify-between bg-[#0A0A0B] border transition-colors duration-300 rounded-none ${
                        isHovered
                          ? "border-[#E63216]"
                          : isRedFrame
                          ? "border-[rgba(230,50,22,0.48)]"
                          : "border-[rgba(244,243,239,0.18)]"
                      }`}
                    >
                      {/* GSAP 2px Vermilion Top Scan-Rule */}
                      <span
                        ref={(el) => {
                          seamRefs.current[study.slug] = el;
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
                      />

                      {/* Unobstructed 16:10 Visual Plate */}
                      <Link
                        href={`/projects/${study.slug}`}
                        className="block relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B]"
                      >
                        <div
                          ref={(el) => {
                            imgRefs.current[study.slug] = el;
                          }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={resolvePreview(study, imageErrors)}
                            alt={`${study.title} Preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-top"
                            onError={() => markImageError(study.slug)}
                          />
                        </div>
                      </Link>

                      {/* Spacious 3-Layer Editorial Card Body + Grounded Fume */}
                      <div className="relative bg-[#0A0A0B] p-5 sm:p-6 flex-1 flex flex-col justify-between overflow-hidden">
                        <div
                          ref={(el) => {
                            fumeRefs.current[study.slug] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 select-none z-0"
                          style={{
                            background:
                              "radial-gradient(ellipse 220px 95px at 100% 100%, rgba(230, 50, 22, 0.42) 0%, rgba(230, 50, 22, 0.15) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                          }}
                        />

                        <Link
                          href={`/projects/${study.slug}`}
                          className="relative z-10 block space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono tabular-nums text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                              {String(globalIdx + 1).padStart(2, "0")} ·{" "}
                              {study.category}
                            </span>
                            <span className="font-mono tabular-nums text-[11px] uppercase tracking-[0.08em] text-[#8A8A8E]">
                              {study.year}
                            </span>
                          </div>

                          <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] text-xl text-[#FFFFFF]">
                            {study.title}
                          </h3>

                          <p className="font-sans text-[14px] leading-[1.55] text-[#8A8A8E] line-clamp-2">
                            {study.tagline}
                          </p>
                        </Link>
                      </div>

                      {/* Flush Architectural Action Bar + Bold Corner Arrow Box */}
                      <div className="flex items-stretch justify-between border-t border-[rgba(244,243,239,0.14)] bg-[#121316]">
                        <div className="flex items-center gap-4 px-5 sm:px-6 py-3">
                          {study.evidence.liveUrl && (
                            <a
                              href={study.evidence.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E] hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>Live</span>
                              <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {study.evidence.sourceUrl && (
                            <a
                              href={study.evidence.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E] hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>Source</span>
                              <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <Link
                          href={`/projects/${study.slug}`}
                          aria-label={`Inspect ${study.title} case study`}
                          className="w-12 shrink-0 border-l border-[rgba(230,50,22,0.5)] bg-[#0A0A0B] flex items-center justify-center text-[#E63216] group-hover:bg-[linear-gradient(135deg,#FF5236_0%,#E63216_52%,#B9200A_100%)] group-hover:text-[#0A0A0B] transition-all duration-200 rounded-none"
                        >
                          <DirectionalArrow
                            direction="up-right"
                            className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </Container>
          </section>
        </div>
      ) : (
        /* INDEX VIEW: 12-COLUMN SWISS SPECIFICATION LEDGER + STICKY PREVIEW PLATE */
        <section
          aria-label="Project Specification Index"
          className="w-full bg-[#F4F3EF] text-[#0A0A0B] py-12 sm:py-16 border-b border-[rgba(10,10,11,0.14)]"
        >
          <Container className="max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 7 Columns: Compact Selectable Index Rows */}
              <div className="lg:col-span-7 border-t border-[rgba(10,10,11,0.14)]">
                {filteredStudies.map((study, idx) => {
                  const isSelected = activeIndexStudy?.slug === study.slug;

                  return (
                    <button
                      key={study.slug}
                      type="button"
                      onMouseEnter={() => {
                        if (canHoverPointer()) setActiveIndexSlug(study.slug);
                      }}
                      onClick={() => setActiveIndexSlug(study.slug)}
                      aria-pressed={isSelected}
                      className={`w-full min-h-[52px] text-left py-3.5 sm:py-4 px-4 border-b border-l-2 border-[rgba(10,10,11,0.14)] flex flex-col gap-1 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3 transition-colors rounded-none cursor-pointer ${
                        isSelected
                          ? "bg-[#0A0A0B] text-[#F4F3EF] border-l-[#E63216]"
                          : "bg-transparent text-[#0A0A0B] border-l-transparent hover:bg-[#EAE9E4]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 sm:contents">
                        <span
                          className={`sm:col-span-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] ${
                            isSelected ? "text-[#E63216]" : "text-[#0A0A0B]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`sm:hidden font-mono text-[11px] uppercase tracking-[0.06em] ${
                            isSelected ? "text-[#FFFFFF]" : "text-[#0A0A0B]"
                          }`}
                        >
                          {study.category} · {study.year}
                        </span>
                      </div>

                      <span className="sm:col-span-6 font-[family-name:var(--font-space-grotesk)] font-bold text-sm sm:text-base sm:truncate">
                        {study.title}
                      </span>

                      <span
                        className={`hidden sm:block sm:col-span-4 text-right font-mono text-[11px] uppercase tracking-[0.06em] truncate ${
                          isSelected ? "text-[#FFFFFF]" : "text-[#0A0A0B]"
                        }`}
                      >
                        {study.category} · {study.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right 5 Columns: Sticky Carbon Obsidian Live Preview Specimen (Top on Mobile) */}
              {activeIndexStudy && (
                <div className="order-first lg:order-none relative lg:col-span-5 lg:sticky lg:top-24 bg-[#0A0A0B] text-[#F4F3EF] border border-[#0A0A0B] rounded-none overflow-hidden">
                  {/* Grounded Bottom-Right Vermilion Corner Fume */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 select-none z-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 320px 140px at 100% 100%, rgba(230, 50, 22, 0.50) 0%, rgba(230, 50, 22, 0.20) 35%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)",
                    }}
                  />

                  <div className="relative z-10">
                    <Link
                      href={`/projects/${activeIndexStudy.slug}`}
                      className="block relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(244,243,239,0.14)] bg-[#121316]"
                    >
                      <Image
                        src={resolvePreview(activeIndexStudy, imageErrors)}
                        alt={`${activeIndexStudy.title} Preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-top"
                        onError={() => markImageError(activeIndexStudy.slug)}
                      />
                    </Link>

                    <div className="p-6 sm:p-7 space-y-5">
                      <div>
                        <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                          {activeIndexStudy.category} · {activeIndexStudy.year}
                        </span>
                        <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.03em] text-2xl text-[#FFFFFF]">
                          {activeIndexStudy.title}
                        </h3>
                        <p className="mt-2 font-sans text-[14px] leading-[1.55] text-[#8A8A8E]">
                          {activeIndexStudy.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[rgba(244,243,239,0.14)] flex items-center justify-between gap-4">
                        <Link
                          href={`/projects/${activeIndexStudy.slug}`}
                          className="inline-flex items-center gap-2 px-4 py-2 border border-[#F4F3EF] text-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#0A0A0B] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
                        >
                          <span>Case Study</span>
                          <DirectionalArrow direction="right" />
                        </Link>

                        {activeIndexStudy.evidence.liveUrl && (
                          <a
                            href={activeIndexStudy.evidence.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E] hover:text-[#FFFFFF] transition-colors"
                          >
                            <span>Live</span>
                            <DirectionalArrow direction="up-right" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Bottom Archive Note */}
      <div className="w-full bg-[#0A0A0B] py-8">
        <Container className="max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            ARCHIVE INDEX · {CASE_STUDIES.length} SYSTEMS
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF]">
            FULL-STACK &amp; AI ARCHITECTURE
          </span>
        </Container>
      </div>
    </div>
  );
}
