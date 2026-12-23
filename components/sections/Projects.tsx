"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { CornerScalePattern } from "@/components/sections/CornerScalePattern";
import {
  CASE_STUDIES,
  type ProjectCaseStudy,
} from "@/lib/case-studies";

const PREVIEW_FALLBACKS: Record<string, string> = {
  stockease: "/assets/project/previews/stockease.webp",
  "farm-uaf": "/assets/project/previews/farm-uaf.webp",
  essentify: "/assets/project/previews/essentify.webp",
  "climate-tracker": "/assets/project/previews/climate-tracker.webp",
  "global-mart": "/assets/project/previews/global-mart.webp",
  "japan-directory": "/assets/project/previews/directory.png",
  flavourz: "/assets/project/previews/flavourz.png",
  frenzyflix: "/assets/project/previews/frenzyflix.webp",
};

interface SlotConfig {
  id: number;
  gridClass: string;
  axis: "y" | "x";
  isRedFrame: boolean;
}

// Exact 6 Perimeter Enclave Slots matching the two interlocking L-brackets:
// - Mobile (< lg): Vertical 2x4 interlocking L-brackets around 2 diagonal center slogan chambers
// - Desktop (lg+): Horizontal 5x2 interlocking L-brackets around 2 stepped center slogan chambers
const SLOT_CONFIGS: readonly SlotConfig[] = [
  // Pool A (Left/Top L-Enclave): Mobile (c1,r1), (c2,r1), (c1,r2) | Desktop (c1,r1), (c1,r2), (c2,r2)
  { id: 0, gridClass: "col-start-1 row-start-1 lg:col-start-1 lg:row-start-1", axis: "y", isRedFrame: true },
  { id: 1, gridClass: "col-start-2 row-start-1 lg:col-start-1 lg:row-start-2", axis: "x", isRedFrame: false },
  { id: 2, gridClass: "col-start-1 row-start-2 lg:col-start-2 lg:row-start-2", axis: "y", isRedFrame: true },
  // Pool B (Right/Bottom L-Enclave): Mobile (c2,r3), (c1,r4), (c2,r4) | Desktop (c4,r1), (c5,r1), (c5,r2)
  { id: 3, gridClass: "col-start-2 row-start-3 lg:col-start-4 lg:row-start-1", axis: "x", isRedFrame: false },
  { id: 4, gridClass: "col-start-1 row-start-4 lg:col-start-5 lg:row-start-1", axis: "y", isRedFrame: true },
  { id: 5, gridClass: "col-start-2 row-start-4 lg:col-start-5 lg:row-start-2", axis: "x", isRedFrame: false },
] as const;

const SLOGANS = [
  {
    eyebrow: "01 · PRODUCTION ARCHITECTURE",
    upperLine1: "BUILT TO OUTLAST",
    upperAccent: "YEAR TWO.",
    lowerLine1: "ZERO SILENT",
    lowerLine2: "FAILURES.",
    caption: "Six systems on stage · four rotating live in 3D from the verified archive.",
  },
  {
    eyebrow: "02 · DETERMINISTIC CRAFT",
    upperLine1: "SYSTEMS BEFORE",
    upperAccent: "FRAMEWORKS.",
    lowerLine1: "BOUNDED BY",
    lowerLine2: "CONTRACTS.",
    caption: "Schema-gated AI agents, relational engines, and zero-leak server topologies.",
  },
  {
    eyebrow: "03 · ENGINEERING VELOCITY",
    upperLine1: "CRAFTED FOR",
    upperAccent: "PRODUCTION.",
    lowerLine1: "ENGINEERED",
    lowerLine2: "FOR SCALE.",
    caption: "Every frame is a deployed codebase — hover to hold or click to explore.",
  },
] as const;

interface SlotState {
  front: ProjectCaseStudy;
  back: ProjectCaseStudy | null;
}

function getPreviewUrl(
  project: ProjectCaseStudy,
  imageErrors: Record<string, boolean>
): string {
  if (imageErrors[project.slug]) return "/assets/project/previews/aperture.png";
  return (
    project.evidence.previewImage ??
    PREVIEW_FALLBACKS[project.slug] ??
    `/assets/project/previews/${project.slug}.png`
  );
}

function ProjectCardFace({
  project,
  indexLabel,
  imageErrors,
  onImageError,
}: {
  project: ProjectCaseStudy;
  indexLabel: string;
  imageErrors: Record<string, boolean>;
  onImageError: (slug: string) => void;
}) {
  const previewSrc = getPreviewUrl(project, imageErrors);

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`View ${project.title}`}
      className="group flex flex-col h-full min-h-0 metallic-red-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#FFFFFF]"
    >
      {/* Unobstructed Landscape Image Aperture (Full-Bleed Preview on Mobile) */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#0A0A0B] sm:border-b border-[rgba(255,255,255,0.22)]">
        <Image
          src={previewSrc}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 48vw, 24vw"
          className="object-cover object-top"
          onError={() => onImageError(project.slug)}
        />
      </div>

      {/* Compact Metallic-Red Footer Coordinate + Tight Squared Corner Arrow Box (sm+ Only) */}
      <div className="hidden sm:flex items-stretch justify-between shrink-0 metallic-red-surface">
        <div className="min-w-0 flex-1 px-2.5 py-1.5 sm:px-3 sm:py-1.5 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-1.5">
            <span className="block font-mono tabular-nums text-[10.5px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#FFFFFF]/85 leading-none truncate">
              {indexLabel} · {project.category}
            </span>
            <span
              aria-hidden="true"
              className="sm:hidden inline-flex items-center justify-center w-4 h-3.5 shrink-0 overflow-visible text-[#FFFFFF]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3.5}
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="w-[18px] h-[18px] shrink-0"
              >
                <path d="M5 19L19 5" />
                <path d="M7 5H19V17" />
              </svg>
            </span>
          </div>
          <h3 className="mt-1 sm:mt-0.5 font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.02em] leading-[1.15] sm:leading-[1.1] text-[13px] xl:text-[13.5px] text-[#FFFFFF] line-clamp-2 sm:line-clamp-none sm:truncate">
            {project.title}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="hidden sm:flex w-9 xl:w-9 aspect-square self-stretch shrink-0 border-l border-[rgba(255,255,255,0.22)] bg-[#060608] items-center justify-center text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#0A0A0B] transition-all duration-200 rounded-none"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3.1}
            strokeLinecap="square"
            strokeLinejoin="miter"
            className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path d="M5 19L19 5" />
            <path d="M7 5H19V17" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export function Projects() {
  const [hoveredSlot, setHoveredSlot] = React.useState<number | null>(null);
  const [sloganIdx, setSloganIdx] = React.useState(0);
  const [imageErrors, setImageErrors] = React.useState<Record<string, boolean>>(
    {}
  );

  // Split projects strictly 50/50 between Left L-Enclave (slots 0..2) and Right L-Enclave (slots 3..5)
  // Left projects NEVER appear in Right L, and Right projects NEVER appear in Left L.
  const mid = Math.ceil(CASE_STUDIES.length / 2);
  const leftPool = CASE_STUDIES.slice(0, mid);
  const rightPool = CASE_STUDIES.slice(mid);
  const leftStandbyCount = Math.max(0, leftPool.length - 3);
  const rightStandbyCount = Math.max(0, rightPool.length - 3);

  // 6 active stage slots mapped to exact SLOT_CONFIGS indices:
  // Slots 0, 1, 2 -> Left L-Enclave | Slots 3, 4, 5 -> Right Inverted-L Enclave
  const [slots, setSlots] = React.useState<(SlotState | null)[]>(() => [
    ...leftPool.slice(0, 3).map((study) => ({ front: study, back: null })),
    ...rightPool.slice(0, 3).map((study) => ({ front: study, back: null })),
  ]);

  const slotsRef = React.useRef<(SlotState | null)[]>(slots);

  const leftStandbyRef = React.useRef<ProjectCaseStudy[]>(leftPool.slice(3));
  const rightStandbyRef = React.useRef<ProjectCaseStudy[]>(rightPool.slice(3));
  const hoveredSlotRef = React.useRef<number | null>(null);
  const flippingSlotsRef = React.useRef<Set<number>>(new Set());
  const lastFlippedSlotRef = React.useRef<number>(-1);
  const pendingResetSlotsRef = React.useRef<number[]>([]);
  const isVisibleRef = React.useRef<boolean>(true);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const prismRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const seamRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const sloganUpperRef = React.useRef<HTMLDivElement | null>(null);
  const sloganLowerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  React.useEffect(() => {
    hoveredSlotRef.current = hoveredSlot;
  }, [hoveredSlot]);

  const markImageError = React.useCallback((slug: string) => {
    setImageErrors((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  }, []);

  // Initialize prism & scan-rule transforms cleanly on mount
  React.useEffect(() => {
    prismRefs.current.forEach((el) => {
      if (el) {
        gsap.set(el, { rotationY: 0, rotationX: 0, scale: 1 });
      }
    });
    seamRefs.current.forEach((el) => {
      if (el) {
        gsap.set(el, { scaleX: 0, transformOrigin: "left center" });
      }
    });
  }, []);

  // Synchronous zero-blink rotation reset immediately after back -> front promotion
  React.useLayoutEffect(() => {
    if (pendingResetSlotsRef.current.length === 0) return;
    const toReset = [...pendingResetSlotsRef.current];
    pendingResetSlotsRef.current = [];

    toReset.forEach((slotIdx) => {
      const prismEl = prismRefs.current[slotIdx];
      if (prismEl) {
        gsap.set(prismEl, { rotationY: 0, rotationX: 0, scale: 1 });
      }
      flippingSlotsRef.current.delete(slotIdx);
    });
  }, [slots]);

  // Track viewport visibility so 3D flips pause when off-screen
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Trigger a weighted 3D prism flip strictly within the slot's own enclave pool (StrictMode-pure, zero duplicates)
  const triggerSlotFlip = React.useCallback((slotIdx: number) => {
    const isLeftEnclave = slotIdx < 3;
    const pool = isLeftEnclave ? leftStandbyRef.current : rightStandbyRef.current;
    if (pool.length === 0) return;
    if (flippingSlotsRef.current.has(slotIdx)) return;

    const currentSlot = slotsRef.current[slotIdx];
    if (!currentSlot) return;

    // Collect all slugs currently visible or mid-flip so a duplicate can NEVER mount
    const activeSlugs = new Set<string>();
    slotsRef.current.forEach((s) => {
      if (s?.front) activeSlugs.add(s.front.slug);
      if (s?.back) activeSlugs.add(s.back.slug);
    });

    const nextIndex = pool.findIndex((p) => !activeSlugs.has(p.slug));
    if (nextIndex === -1) return;

    const [incoming] = pool.splice(nextIndex, 1);
    if (!incoming) return;

    const outgoing = currentSlot.front;

    flippingSlotsRef.current.add(slotIdx);
    lastFlippedSlotRef.current = slotIdx;

    // Step 1: Purely mount incoming project onto the hidden 180deg Back Face
    setSlots((prev) =>
      prev.map((s, i) => (i === slotIdx && s ? { ...s, back: incoming } : s))
    );

    // Step 2: Execute 3-Act GSAP 3D Prism Flip on next frame
    window.requestAnimationFrame(() => {
      const prismEl = prismRefs.current[slotIdx];
      const seamEl = seamRefs.current[slotIdx];
      const cfg = SLOT_CONFIGS[slotIdx];
      if (!prismEl || !cfg) {
        if (!pool.some((p) => p.slug === incoming.slug)) {
          pool.push(incoming);
        }
        flippingSlotsRef.current.delete(slotIdx);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          // Mutate standby queue ONCE outside React's state updater (StrictMode-safe)
          const targetPool =
            slotIdx < 3 ? leftStandbyRef.current : rightStandbyRef.current;
          if (!targetPool.some((p) => p.slug === outgoing.slug)) {
            targetPool.push(outgoing);
          }

          pendingResetSlotsRef.current.push(slotIdx);
          setSlots((prev) =>
            prev.map((s, i) =>
              i === slotIdx && s && s.back
                ? { front: s.back, back: null }
                : s
            )
          );
        },
      });

      // Act I: Anticipation recess + Vermilion scan-rule ignition
      tl.to(
        prismEl,
        {
          scale: 0.945,
          duration: 0.18,
          ease: "power2.out",
        },
        0
      );

      if (seamEl) {
        tl.to(
          seamEl,
          {
            scaleX: 1,
            duration: 0.34,
            ease: "power2.inOut",
          },
          0
        );
      }

      // Act II: Weighted cinema-grade 180deg 3D prism flip
      tl.to(
        prismEl,
        {
          ...(cfg.axis === "y" ? { rotationY: 180 } : { rotationX: -180 }),
          duration: 0.82,
          ease: "power3.inOut",
        },
        0.12
      );

      // Act III: Tactile settle back to 1.00 + scan-rule release
      tl.to(
        prismEl,
        {
          scale: 1,
          duration: 0.24,
          ease: "power2.out",
        },
        0.78
      );

      if (seamEl) {
        tl.to(
          seamEl,
          {
            scaleX: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          0.76
        );
      }
    });
  }, []);

  // Random staggered 3D flip scheduler (picks only from enclaves with standby items)
  React.useEffect(() => {
    if (leftStandbyCount === 0 && rightStandbyCount === 0) return;

    let timerId: number | null = null;

    const getEligibleSlots = () => {
      const poolIndices: number[] = [];
      if (leftStandbyRef.current.length > 0) poolIndices.push(0, 1, 2);
      if (rightStandbyRef.current.length > 0) poolIndices.push(3, 4, 5);

      return poolIndices.filter(
        (idx) =>
          idx !== hoveredSlotRef.current &&
          idx !== lastFlippedSlotRef.current &&
          !flippingSlotsRef.current.has(idx)
      );
    };

    const scheduleNext = () => {
      const delay = 2200 + Math.floor(Math.random() * 1100);
      timerId = window.setTimeout(() => {
        if (isVisibleRef.current && !document.hidden) {
          const candidates = getEligibleSlots();
          if (candidates.length > 0) {
            const chosen =
              candidates[Math.floor(Math.random() * candidates.length)];
            triggerSlotFlip(chosen);
          }
        }
        scheduleNext();
      }, delay);
    };

    // Initial gentle kickoff after 1.6s
    timerId = window.setTimeout(() => {
      if (isVisibleRef.current && !document.hidden) {
        const candidates = getEligibleSlots();
        if (candidates.length > 0) {
          triggerSlotFlip(
            candidates[Math.floor(Math.random() * candidates.length)]
          );
        }
      }
      scheduleNext();
    }, 1600);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [leftStandbyCount, rightStandbyCount, triggerSlotFlip]);

  // Smooth rotating bold slogans in the open center stage
  React.useEffect(() => {
    const interval = window.setInterval(() => {
      if (!isVisibleRef.current || document.hidden) return;
      setSloganIdx((prev) => (prev + 1) % SLOGANS.length);
    }, 6200);

    return () => window.clearInterval(interval);
  }, []);

  // Masked vertical curtain rise whenever slogan changes
  React.useEffect(() => {
    const upperLines =
      sloganUpperRef.current?.querySelectorAll("[data-slogan-line]") ?? [];
    const lowerLines =
      sloganLowerRef.current?.querySelectorAll("[data-slogan-line]") ?? [];
    const allLines = [...Array.from(upperLines), ...Array.from(lowerLines)];
    if (allLines.length === 0) return;

    gsap.fromTo(
      allLines,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [sloganIdx]);

  // Desktop hover elevation on non-flipping slots
  React.useEffect(() => {
    SLOT_CONFIGS.forEach((cfg) => {
      const stageEl = stageRefs.current[cfg.id];
      const seamEl = seamRefs.current[cfg.id];
      const isHovered = hoveredSlot === cfg.id;

      if (stageEl) {
        gsap.to(stageEl, {
          y: isHovered ? -5 : 0,
          zIndex: isHovered ? 30 : 1,
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (seamEl && !flippingSlotsRef.current.has(cfg.id)) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.35,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSlot]);

  const activeSlogan = SLOGANS[sloganIdx];

  // Tactile 3D perspective plaque tilt on desktop hover for the two center slogan cards
  const handleSloganTilt = React.useCallback(
    (
      el: HTMLDivElement | null,
      e: React.MouseEvent<HTMLDivElement, MouseEvent>
    ) => {
      if (!el || !canHoverPointer()) return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotateY: relX * 8,
        rotateX: -relY * 8,
        y: -3,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    []
  );

  const resetSloganTilt = React.useCallback((el: HTMLDivElement | null) => {
    if (!el || !canHoverPointer()) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-scroll-reveal="custom"
      aria-label="Selected Works 3D Exhibition Stage"
      className="relative w-full metallic-black-surface text-[#FFFFFF] border-b border-[rgba(244,243,239,0.14)] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip rounded-none contain-paint"
    >
      <div className="w-full max-w-[1320px] mx-auto">
        {/* =====================================================================
            INTERLOCKING 6-SLOT 3D PRISM EXHIBITION + SLOGAN STAGE
            Mobile (< lg): Vertical 2 cols x 4 rows interlocking L-brackets
              - Top L-Enclave:    (c1,r1), (c2,r1), (c1,r2)
              - Open Slogans:     Upper (c2,r2) & Lower (c1,r3)
              - Bottom L-Enclave: (c2,r3), (c1,r4), (c2,r4)
            Desktop (lg+): Horizontal 5 cols (narrowed col 3) x 2 landscape rows
              - Left L-Enclave:   (c1,r1), (c1,r2), (c2,r2)
              - Right L-Enclave:  (c4,r1), (c5,r1), (c5,r2)
              - Open Slogans:     Upper (c2..3, r1) & Lower (c3..4, r2)
            ===================================================================== */}
        <div
          onMouseLeave={() => {
            if (canHoverPointer()) setHoveredSlot(null);
          }}
          className="grid grid-cols-2 grid-rows-4 lg:grid-cols-[1.15fr_1.15fr_0.4fr_1.15fr_1.15fr] lg:grid-rows-2 gap-2.5 sm:gap-3.5"
        >
          {/* UPPER OPEN SLOGAN CHAMBER (Mobile: Col 2 Row 2 | Desktop: Cols 2–3, Row 1) */}
          <div
            className="col-start-2 row-start-2 lg:col-start-2 lg:col-span-2 lg:row-start-1"
            style={{ perspective: "950px" }}
          >
            <div
              ref={sloganUpperRef}
              onMouseMove={(e) => handleSloganTilt(sloganUpperRef.current, e)}
              onMouseLeave={() => resetSloganTilt(sloganUpperRef.current)}
              className="relative h-full w-full flex flex-col justify-between p-3 sm:p-5 lg:px-6 lg:py-5 border border-[rgba(244,243,239,0.16)] bg-[#0E0F12] shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-12px_26px_rgba(0,0,0,0.7),0_14px_28px_rgba(0,0,0,0.55)] rounded-none overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Miniature Molded Dark-Zinc Scale Pattern in Vacant Bottom-Right Corner */}
              <CornerScalePattern
                corner="bottom-right"
                containerRef={sloganUpperRef}
              />

              {/* Subtle Grounded Bottom-Right Vermilion Rim Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 select-none"
                style={{
                  background:
                    "radial-gradient(ellipse 180px 100px at 100% 100%, rgba(230, 50, 22, 0.24) 0%, rgba(230, 50, 22, 0.06) 48%, transparent 78%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#E63216] truncate">
                  {activeSlogan.eyebrow}
                </span>
                <span className="hidden lg:inline font-mono tabular-nums text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] shrink-0">
                  6 LIVE · 4 ROTATING
                </span>
              </div>

              <div className="relative z-10 my-auto py-1 sm:py-2 lg:py-0">
                <div className="overflow-hidden">
                  <p
                    data-slogan-line
                    className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.05rem,4.6vw,1.75rem)] lg:text-[clamp(1.5rem,2.2vw,2.15rem)] text-[#FFFFFF]"
                  >
                    {activeSlogan.upperLine1}
                  </p>
                </div>
                <div className="overflow-hidden">
                  <p
                    data-slogan-line
                    className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.05rem,4.6vw,1.75rem)] lg:text-[clamp(1.5rem,2.2vw,2.15rem)] text-[#E63216]"
                  >
                    {activeSlogan.upperAccent}
                  </p>
                </div>
              </div>

              <div className="relative z-10 h-px w-full bg-[rgba(244,243,239,0.14)]" />
            </div>
          </div>

          {/* LOWER OPEN SLOGAN CHAMBER (Mobile: Col 1 Row 3 | Desktop: Cols 3–4, Row 2) */}
          <div
            className="col-start-1 row-start-3 lg:col-start-3 lg:col-span-2 lg:row-start-2"
            style={{ perspective: "950px" }}
          >
            <div
              ref={sloganLowerRef}
              onMouseMove={(e) => handleSloganTilt(sloganLowerRef.current, e)}
              onMouseLeave={() => resetSloganTilt(sloganLowerRef.current)}
              className="relative h-full w-full flex flex-col justify-between p-3 sm:p-5 lg:px-6 lg:py-5 border border-[rgba(244,243,239,0.16)] bg-[#0E0F12] shadow-[inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-12px_26px_rgba(0,0,0,0.7),0_14px_28px_rgba(0,0,0,0.55)] rounded-none overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Miniature Molded Dark-Zinc Scale Pattern in Vacant Top-Right Corner */}
              <CornerScalePattern
                corner="top-right"
                containerRef={sloganLowerRef}
              />

              {/* Subtle Top-Right Vermilion Rim Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 select-none"
                style={{
                  background:
                    "radial-gradient(ellipse 180px 100px at 100% 0%, rgba(230, 50, 22, 0.24) 0%, rgba(230, 50, 22, 0.06) 48%, transparent 78%)",
                }}
              />

              <div className="relative z-10 h-px w-8 sm:w-12 bg-[#E63216]" />

              <div className="relative z-10 my-auto py-1 sm:py-2 lg:py-0">
                <div className="overflow-hidden">
                  <p
                    data-slogan-line
                    className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.05rem,4.6vw,1.75rem)] lg:text-[clamp(1.45rem,2.05vw,2rem)] text-[#FFFFFF]"
                  >
                    {activeSlogan.lowerLine1}
                  </p>
                </div>
                <div className="overflow-hidden">
                  <p
                    data-slogan-line
                    className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.05rem,4.6vw,1.75rem)] lg:text-[clamp(1.45rem,2.05vw,2rem)] text-[#FFFFFF]"
                  >
                    {activeSlogan.lowerLine2}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-2 sm:gap-4 pt-2 border-t border-[rgba(244,243,239,0.14)]">
                <p className="hidden sm:block font-sans text-[12px] lg:text-[13px] leading-[1.45] text-[#FFFFFF] max-w-[30ch]">
                  {activeSlogan.caption}
                </p>
                <Link
                  href="/projects"
                  className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>ALL 10</span>
                  <DirectionalArrow direction="right" />
                </Link>
              </div>
            </div>
          </div>

          {/* 6 INTERLOCKING LANDSCAPE 3D PRISM-FLIP PROJECT SLOTS */}
          {slots.map((slot, slotIdx) => {
            const cfg = SLOT_CONFIGS[slotIdx];
            if (!cfg || !slot) return null;

            const isHovered = hoveredSlot === slotIdx;
            const frontGlobalIndex =
              CASE_STUDIES.findIndex((c) => c.slug === slot.front.slug) + 1;
            const backGlobalIndex = slot.back
              ? CASE_STUDIES.findIndex((c) => c.slug === slot.back?.slug) + 1
              : 0;

            return (
              <div
                key={cfg.id}
                ref={(el) => {
                  stageRefs.current[slotIdx] = el;
                }}
                data-velocity-frame={slotIdx % 2 === 0 ? "1" : "-1"}
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredSlot(slotIdx);
                }}
                className={`${cfg.gridClass} relative w-full aspect-[5/4] sm:aspect-[4/3]`}
                style={{ perspective: "1200px" }}
              >
                {/* 3D Rotating Prism Container */}
                <div
                  ref={(el) => {
                    prismRefs.current[slotIdx] = el;
                  }}
                  className="relative w-full h-full"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Top 2px Vermilion Scan-Rule (Pulses on 3D Flip & Hover) */}
                  <span
                    ref={(el) => {
                      seamRefs.current[slotIdx] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-30"
                  />

                  {/* FRONT FACE (Current Project) */}
                  <article
                    className={`absolute inset-0 border transition-colors duration-300 rounded-none overflow-hidden ${
                      isHovered
                        ? "border-[#E63216]"
                        : cfg.isRedFrame
                        ? "border-[rgba(230,50,22,0.5)]"
                        : "border-[rgba(244,243,239,0.18)]"
                    }`}
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <ProjectCardFace
                      project={slot.front}
                      indexLabel={String(frontGlobalIndex).padStart(2, "0")}
                      imageErrors={imageErrors}
                      onImageError={markImageError}
                    />
                  </article>

                  {/* BACK FACE (Incoming Project Pre-Mounted at 180deg for Zero-Flash 3D Flip) */}
                  {slot.back && (
                    <article
                      className={`absolute inset-0 border rounded-none overflow-hidden ${
                        cfg.isRedFrame
                          ? "border-[rgba(230,50,22,0.5)]"
                          : "border-[rgba(244,243,239,0.18)]"
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        transform:
                          cfg.axis === "y"
                            ? "rotateY(180deg)"
                            : "rotateX(180deg)",
                      }}
                    >
                      <ProjectCardFace
                        project={slot.back}
                        indexLabel={String(backGlobalIndex).padStart(2, "0")}
                        imageErrors={imageErrors}
                        onImageError={markImageError}
                      />
                    </article>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
