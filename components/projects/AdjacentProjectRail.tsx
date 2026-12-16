"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ProjectCaseStudy } from "@/lib/case-studies";
import { canHoverPointer } from "@/lib/useMediaQuery";

interface AdjacentProjectRailProps {
  previousStudy?: ProjectCaseStudy;
  nextStudy?: ProjectCaseStudy;
  currentSlug: string;
}

export function AdjacentProjectRail({
  previousStudy,
  nextStudy,
}: AdjacentProjectRailProps) {
  const [hoveredSide, setHoveredSide] = React.useState<"prev" | "next" | null>(
    null
  );

  const navRef = React.useRef<HTMLElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const labelRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      (["prev", "next"] as const).forEach((side) => {
        const cardEl = cardRefs.current[side];
        const seamEl = seamRefs.current[side];
        const fumeEl = fumeRefs.current[side];
        const labelEl = labelRefs.current[side];

        if (cardEl) gsap.set(cardEl, { y: 0 });
        if (seamEl) {
          gsap.set(seamEl, {
            scaleX: 0,
            transformOrigin: side === "prev" ? "right center" : "left center",
          });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.35,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (labelEl) gsap.set(labelEl, { x: 0 });
      });
    }, navRef);

    return () => ctx.revert();
  }, [previousStudy?.slug, nextStudy?.slug]);

  React.useEffect(() => {
    (["prev", "next"] as const).forEach((side) => {
      const isHovered = hoveredSide === side;
      const cardEl = cardRefs.current[side];
      const seamEl = seamRefs.current[side];
      const fumeEl = fumeRefs.current[side];
      const labelEl = labelRefs.current[side];

      if (cardEl) {
        gsap.to(cardEl, {
          y: isHovered ? -4 : 0,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.45,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0.35,
          scale: isHovered ? 1 : 0.94,
          duration: 0.5,
          ease: "sine.out",
          overwrite: "auto",
        });
      }
      if (labelEl) {
        gsap.to(labelEl, {
          x: isHovered ? (side === "prev" ? -5 : 5) : 0,
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSide]);

  return (
    <nav
      ref={navRef}
      aria-label="Adjacent Exhibition Traversal"
      className="mt-14 border-t border-[rgba(244,243,239,0.14)] pt-12"
    >
      {/* 2-Column GSAP Traversal Grid */}
      <div
        onMouseLeave={() => {
          if (canHoverPointer()) setHoveredSide(null);
        }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {previousStudy ? (
          <Link
            ref={(el) => {
              cardRefs.current.prev = el;
            }}
            href={`/projects/${previousStudy.slug}`}
            onMouseEnter={() => {
              if (canHoverPointer()) setHoveredSide("prev");
            }}
            className={`relative flex flex-col justify-between border bg-[#121316] p-6 transition-colors duration-300 rounded-none overflow-hidden group ${
              hoveredSide === "prev"
                ? "border-[#E63216]"
                : "border-[rgba(244,243,239,0.14)]"
            }`}
          >
            <span
              ref={(el) => {
                seamRefs.current.prev = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
            />
            <div
              ref={(el) => {
                fumeRefs.current.prev = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
              }}
            />

            <div className="relative z-10">
              <div
                ref={(el) => {
                  labelRefs.current.prev = el;
                }}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors"
              >
                ← PREVIOUS EXHIBIT
              </div>

              <div className="mt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
                  {previousStudy.category} · {previousStudy.year}
                </span>
                <h4 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.035em] text-[#FFFFFF]">
                  {previousStudy.title}
                </h4>
              </div>
            </div>
          </Link>
        ) : (
          <div className="border border-dashed border-[rgba(244,243,239,0.14)] p-6 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] rounded-none">
            OPENING EXHIBIT OF ARCHIVE
          </div>
        )}

        {nextStudy ? (
          <Link
            ref={(el) => {
              cardRefs.current.next = el;
            }}
            href={`/projects/${nextStudy.slug}`}
            onMouseEnter={() => {
              if (canHoverPointer()) setHoveredSide("next");
            }}
            className={`relative flex flex-col justify-between border bg-[#121316] p-6 text-left sm:text-right transition-colors duration-300 rounded-none overflow-hidden group ${
              hoveredSide === "next"
                ? "border-[#E63216]"
                : "border-[rgba(244,243,239,0.14)]"
            }`}
          >
            <span
              ref={(el) => {
                seamRefs.current.next = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
            />
            <div
              ref={(el) => {
                fumeRefs.current.next = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
              }}
            />

            <div className="relative z-10">
              <div
                ref={(el) => {
                  labelRefs.current.next = el;
                }}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors"
              >
                NEXT EXHIBIT →
              </div>

              <div className="mt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
                  {nextStudy.category} · {nextStudy.year}
                </span>
                <h4 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.035em] text-[#FFFFFF]">
                  {nextStudy.title}
                </h4>
              </div>
            </div>
          </Link>
        ) : (
          <div className="border border-dashed border-[rgba(244,243,239,0.14)] p-6 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] rounded-none">
            CONCLUDING EXHIBIT OF ARCHIVE
          </div>
        )}
      </div>

      {/* Direct Scope Consultation CTA with Grounded Fume & Drafting Marks */}
      <div className="relative mt-10 border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] p-6 sm:p-8 text-[#FFFFFF] rounded-none overflow-hidden">
        {/* Grounded Bottom-Right Vermilion Corner Fume */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 320px 130px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
          }}
        />

        {/* Pure-CSS Top-Right Architectural Registration Crosshair */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10 opacity-35"
        >
          <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
          <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
        </div>

        <div className="relative z-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
              >
                <span className="w-1 h-1 bg-[#E63216]" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                DIRECT ENGAGEMENT
              </span>
            </div>
            <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold uppercase tracking-[-0.035em] text-[#FFFFFF]">
              Initiate a Project Build or Audit.
            </h3>
            <p className="mt-1 max-w-[50ch] font-sans text-[15px] leading-[1.55] text-[#FFFFFF]">
              Direct access for system scoping, architectural audits, and
              full-stack production delivery.
            </p>
          </div>

          <Link
            href="/#contact"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors whitespace-nowrap text-center"
          >
            INITIATE DIRECT INQUIRY →
          </Link>
        </div>
      </div>
    </nav>
  );
}
